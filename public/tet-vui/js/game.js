// Luật chơi. Chỉ máy của chủ phòng chạy class này; máy khách gửi thao tác lên và nhận trạng thái về.
const BET_MS = 25000, ROLL_MS = 3200, ASK_MS = 15000, REVEAL_MS = 5000, QUIZ_LEN = 8, START_SEEDS = 100;

const shuffle = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const cleanText = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

class Game {
  constructor(code, onChange, onEvent, saved) {
    this.onChange = onChange; this.onEvent = onEvent; this.timer = null; this.deadline = 0;
    Object.assign(this, saved || {
      code, tokens: {}, nextId: 1, players: {}, host: null, game: 'bau', feed: [],
      bau: { phase: 'idle', round: 0, bets: {}, dice: null, delta: {} },
      quiz: { phase: 'idle' }, loc: this.newLoc(1),
    });
    if (saved) { // chủ phòng tải lại trang: ván dở được huỷ, hạt dưa hoàn lại
      this.stopRunning();
      for (const p of Object.values(this.players)) p.on = false;
    }
  }
  toJSON() {
    const { code, tokens, nextId, players, host, game, feed, bau, quiz, loc } = this;
    return { code, tokens, nextId, players, host, game, feed, bau, quiz, loc };
  }
  newLoc(season) {
    const gifts = shuffle(LOC.map((_, i) => i)).map(i => ({ i, seeds: 10 * (1 + Math.floor(Math.random() * 6)) }));
    return { season, gifts, taken: Array(LOC.length).fill(null) };
  }
  wait(ms, fn) {
    clearTimeout(this.timer); this.deadline = Date.now() + ms;
    this.timer = setTimeout(() => { this.deadline = 0; fn(); this.onChange(); }, ms);
  }
  halt() { clearTimeout(this.timer); this.deadline = 0; }
  online() { return Object.keys(this.players).filter(id => this.players[id].on); }
  say(pid, text, kind = 'info') {
    this.feed.push({ pid, text, kind, n: (this.feed.at(-1)?.n || 0) + 1 });
    if (this.feed.length > 30) this.feed.shift();
  }

  // token là mã bí mật của từng máy, không gửi cho người khác
  join(token, name, av) {
    token = String(token ?? ''); name = cleanText(name, 16) || 'Khách';
    if (token.length < 8) return null;
    if (!AVATARS.includes(av)) av = AVATARS[0];
    let pid = Object.hasOwn(this.tokens, token) ? this.tokens[token] : null;
    const used = Object.keys(this.players).filter(id => id !== pid).map(id => this.players[id].av);
    if (used.includes(av)) av = AVATARS.find(a => !used.includes(a)); // mỗi người một con giáp để dễ nhận ra nhau
    if (!pid) {
      if (Object.keys(this.players).length >= MAX_PLAYERS) {
        const gone = Object.keys(this.players).find(id => !this.players[id].on && id !== this.host);
        if (!gone) return null;
        this.remove(gone);
      }
      pid = 'p' + this.nextId++;
      this.tokens[token] = pid;
      this.players[pid] = { name, av, seeds: START_SEEDS, on: true };
      this.host ??= pid;
      this.say(pid, 'vừa vào phòng');
    } else Object.assign(this.players[pid], { name, av, on: true });
    this.onChange();
    return pid;
  }
  remove(pid) {
    delete this.players[pid]; delete this.bau.bets[pid];
    for (const t in this.tokens) if (this.tokens[t] === pid) delete this.tokens[t];
    this.feed = this.feed.filter(f => f.pid !== pid);
  }
  setOnline(pid, on) {
    const p = this.players[pid];
    if (!p || p.on === on) return;
    p.on = on;
    if (!on) this.checkQuizDone();
    this.onChange();
  }
  stopRunning() {
    this.halt?.();
    if (this.bau.phase === 'bet') {
      for (const pid in this.bau.bets) if (this.players[pid]) this.players[pid].seeds += this.stake(pid);
      Object.assign(this.bau, { phase: 'idle', bets: {}, dice: null, delta: {} });
    } else if (this.bau.phase === 'roll') this.settle();
    if (this.quiz.phase !== 'end') this.quiz = { phase: 'idle' };
  }
  stake(pid) { return Object.values(this.bau.bets[pid] || {}).reduce((a, b) => a + b, 0); }

  act(pid, m) {
    const p = this.players[pid], isHost = pid === this.host;
    if (!p || !m || typeof m !== 'object') return;
    const b = this.bau;
    if (m.t === 'game' && isHost && ['bau', 'quiz', 'loc'].includes(m.g) && m.g !== this.game) {
      this.stopRunning(); this.game = m.g;
    } else if (m.t === 'bet' && this.game === 'bau' && b.phase === 'bet') {
      const n = [5, 10, 20].includes(m.n) ? m.n : 5;
      if (!SYMBOLS.some(s => s[0] === m.s) || p.seeds < n) return;
      p.seeds -= n; (b.bets[pid] ??= {})[m.s] = (b.bets[pid][m.s] || 0) + n;
    } else if (m.t === 'unbet' && b.phase === 'bet') {
      p.seeds += this.stake(pid); delete b.bets[pid];
    } else if (m.t === 'bau' && isHost && this.game === 'bau' && ['idle', 'done'].includes(b.phase)) {
      for (const [id, q] of Object.entries(this.players)) if (q.seeds < 5) { q.seeds += 30; this.say(id, 'hết hạt dưa, được mừng tuổi 30 hạt'); }
      Object.assign(b, { phase: 'bet', round: b.round + 1, bets: {}, dice: null, delta: {} });
      this.wait(BET_MS, () => this.roll());
    } else if (m.t === 'roll' && isHost && b.phase === 'bet') this.roll();
    else if (m.t === 'quiz' && isHost && this.game === 'quiz' && ['idle', 'end'].includes(this.quiz.phase)) {
      this.quiz = { phase: 'ask', n: -1, list: shuffle(QUIZ.map((_, i) => i)).slice(0, QUIZ_LEN), score: {} };
      this.ask();
    } else if (m.t === 'ans' && this.quiz.phase === 'ask') {
      const q = this.quiz;
      if (![0, 1, 2, 3].includes(m.i) || q.answers[pid] || m.n !== q.n) return;
      q.answers[pid] = { i: m.i, left: Math.max(0, this.deadline - Date.now()) };
      this.checkQuizDone();
    } else if (m.t === 'pick' && this.game === 'loc') {
      const l = this.loc;
      if (!Number.isInteger(m.i) || m.i < 0 || m.i >= l.gifts.length || l.taken[m.i] || l.taken.includes(pid)) return;
      l.taken[m.i] = pid; p.seeds += l.gifts[m.i].seeds;
      this.say(pid, `hái được lộc ${l.gifts[m.i].seeds} hạt dưa`, 'win');
    } else if (m.t === 'loc' && isHost && this.game === 'loc') this.loc = this.newLoc(this.loc.season + 1);
    else if (m.t === 'wish') {
      const text = cleanText(m.x, 100), now = Date.now();
      if (!text || now - (this.last?.[pid] || 0) < 700) return;
      (this.last ??= {})[pid] = now; this.say(pid, text, 'wish');
    } else if (m.t === 'fire') {
      const now = Date.now();
      if (now - (this.lastFire?.[pid] || 0) < 500) return;
      (this.lastFire ??= {})[pid] = now;
      this.onEvent({ e: 'fire', x: .15 + Math.random() * .7, y: .12 + Math.random() * .35 });
      return;
    } else return;
    this.onChange();
  }

  roll() {
    this.bau.phase = 'roll';
    this.bau.dice = [0, 0, 0].map(() => SYMBOLS[Math.floor(Math.random() * 6)][0]);
    this.wait(ROLL_MS, () => this.settle());
  }
  settle() {
    const b = this.bau; b.phase = 'done';
    for (const pid in b.bets) {
      let back = 0;
      for (const [s, n] of Object.entries(b.bets[pid])) {
        const hits = b.dice.filter(d => d === s).length;
        if (hits) back += n * (hits + 1); // trả lại tiền cược + mỗi mặt trúng một lần cược
      }
      if (this.players[pid]) this.players[pid].seeds += back;
      b.delta[pid] = back - this.stake(pid);
    }
  }
  ask() {
    const q = this.quiz; q.n++;
    if (q.n >= q.list.length) {
      q.phase = 'end'; this.halt();
      for (const pid in q.score) if (this.players[pid]) this.players[pid].seeds += q.score[pid];
      return;
    }
    const [text, opts] = QUIZ[q.list[q.n]];
    q.opts = shuffle(opts); q.right = q.opts.indexOf(opts[0]); q.text = text;
    q.answers = {}; q.phase = 'ask'; q.gain = {};
    this.wait(ASK_MS, () => this.reveal());
  }
  checkQuizDone() {
    const q = this.quiz, on = this.online();
    if (q.phase === 'ask' && on.length && on.every(id => q.answers[id])) this.reveal();
  }
  reveal() {
    const q = this.quiz; q.phase = 'reveal';
    for (const [pid, a] of Object.entries(q.answers)) if (a.i === q.right) {
      q.gain[pid] = 10 + Math.round(10 * a.left / ASK_MS);
      q.score[pid] = (q.score[pid] || 0) + q.gain[pid];
    }
    this.wait(REVEAL_MS, () => this.ask());
  }

  // Trạng thái gửi cho người chơi: không để lộ đáp án, mặt xí ngầu sẽ ra hay lộc chưa hái
  view() {
    const { code, players, host, game, feed, bau, quiz: q, loc } = this;
    const quiz = { phase: q.phase };
    if (q.phase === 'ask' || q.phase === 'reveal') {
      Object.assign(quiz, { n: q.n, total: q.list.length, text: q.text, opts: q.opts, answered: Object.keys(q.answers), score: q.score });
      if (q.phase === 'reveal') Object.assign(quiz, { right: q.right, gain: q.gain, picks: Object.fromEntries(Object.entries(q.answers).map(([k, a]) => [k, a.i])) });
    } else if (q.phase === 'end') quiz.score = q.score;
    return {
      code, players, host, game, feed, bau, quiz,
      loc: { season: loc.season, slots: loc.taken.map((pid, i) => pid && { pid, ...loc.gifts[i] }) },
      left: this.deadline ? Math.max(0, this.deadline - Date.now()) : 0,
    };
  }
}
