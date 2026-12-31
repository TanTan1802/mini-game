// Phòng chơi: ai trong phòng, đang chờ / đang chơi / kết quả. Chỉ chạy trên máy chủ phòng.
const cleanText = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

class Game {
  constructor(code, onChange, onTick, saved) {
    this.onChange = onChange; this.onTick = onTick; this.timer = null; this.sim = null; this.by = {};
    Object.assign(this, saved || { code, tokens: {}, nextId: 1, players: {}, host: null, bots: 4, phase: 'lobby', res: null, mode: 'xi', score: {} });
    this.names = {}; this.xi = null;
    if (saved) { this.phase = this.res ? 'end' : 'lobby'; for (const p of Object.values(this.players)) p.on = false; }
  }
  toJSON() { const { code, tokens, nextId, players, host, bots, phase, res, mode, score } = this; return { code, tokens, nextId, players, host, bots, phase, res, mode, score }; }
  // token là mã bí mật của từng máy, không gửi cho người khác
  join(token, name, av) {
    token = String(token ?? ''); name = cleanText(name, 14) || 'Khách';
    if (token.length < 8) return null;
    if (!AVATARS.includes(av)) av = AVATARS[0];
    let pid = Object.hasOwn(this.tokens, token) ? this.tokens[token] : null;
    const ids = Object.keys(this.players), used = ids.filter(id => id !== pid).map(id => this.players[id].av);
    if (!pid) {
      if (ids.length >= MAX_PLAYERS) {
        const gone = ids.find(id => !this.players[id].on && id !== this.host);
        if (!gone) return null;
        delete this.players[gone]; delete this.by[gone];
        for (const t in this.tokens) if (this.tokens[t] === gone) delete this.tokens[t];
      }
      pid = 'p' + this.nextId++; this.tokens[token] = pid; this.players[pid] = { wins: 0 }; this.host ??= pid;
    }
    if (used.includes(av)) av = AVATARS.find(a => !used.includes(a)); // mỗi người một con giáp để dễ nhận ra nhau
    Object.assign(this.players[pid], { name, av, on: true });
    if (this.phase === 'play') { // vào giữa trận: nhập cuộc ngay, thế chỗ một máy nếu có
      if (this.by[pid]) this.by[pid].bot = false;
      else {
        const b = this.sim.ps.find(p => p.bot && p.pid[0] === 'b');
        if (b) { b.pid = pid; b.bot = false; b.ix = b.iy = 0; this.by[pid] = b; } else this.by[pid] = this.sim.add(pid, false);
      }
      this.onTick(this.full());
    }
    this.onChange(); return pid;
  }
  setOnline(pid, on) {
    const p = this.players[pid]; if (!p || p.on === on) return;
    p.on = on; const b = this.by[pid];
    if (this.xi && !on) this.xi.gone(pid);
    if (b && this.phase === 'play') { b.bot = !on; b.ix = b.iy = 0; } // rớt mạng thì máy chơi hộ
    this.onChange();
  }
  halt() { clearInterval(this.timer); this.timer = null; this.xi?.stop(); }
  fun(k) { this.onTick({ xi: 1, ...k }); }
  // người đang có mặt, cộng thêm máy cho đủ bàn
  table() {
    const on = Object.keys(this.players).filter(id => this.players[id].on); if (!on.length) on.push(this.host);
    const n = Math.min(MAX_PLAYERS - on.length, Math.max(this.bots, on.length < 2 ? 3 : 0)); this.makeBots(n);
    return on.concat(Object.keys(this.names).slice(0, n));
  }
  makeBots(n) {
    const used = Object.values({ ...this.names, ...this.players }), names = shuffle(BOT_NAMES.filter(x => !used.some(p => p.name === x))), av = shuffle(AVATARS.filter(a => !used.some(p => p.av === a)));
    for (let i = Object.keys(this.names).length; i < n; i++) this.names['b' + i] = { name: names.pop() || 'Máy ' + (i + 1), av: av.pop() || AVATARS[i] };
  }
  act(pid, m) {
    const host = pid === this.host, me = this.by[pid];
    if (!this.players[pid] || !m || typeof m !== 'object') return;
    if (this.phase === 'play' && me) {
      if (m.t === 'i') return this.sim.input(me, +m.x, +m.y);
      if (m.t === 'd') { if (Number.isFinite(m.a)) me.a = m.a; return this.sim.dash(me); }
      if (m.t === 'u') { if (Number.isFinite(m.a)) me.a = m.a; return this.sim.use(me); }
      if (m.t === 'y' && TAUNTS[m.i]) return this.sim.say(me, m.i);
    }
    if (this.phase === 'xi' && m.t !== 'chot' && m.t !== 'bots') { if (this.xi.act(pid, m)) this.onChange(); return; }
    if (m.t === 'go' && host && ['lobby', 'end'].includes(this.phase)) this.start();
    else if (m.t === 'mode' && host && ['lobby', 'end'].includes(this.phase) && ['xi', 'lixi'].includes(m.m)) { this.mode = m.m; this.phase = 'lobby'; }
    else if (m.t === 'chot' && host && this.phase === 'xi') return this.finishXi();
    else if (m.t === 'bots' && host && this.phase !== 'play') this.bots = Math.min(9, Math.max(0, this.bots + (m.d > 0 ? 1 : -1)));
    else if (m.t === 'pick' && this.phase === 'end' && this.res?.cards && this.res.done == null && pid === this.res.win && this.res.cards[m.i] != null) this.res.done = m.i;
    else return;
    this.onChange();
  }
  botCount() { return Math.max(0, Math.min(this.bots, MAX_PLAYERS - Object.values(this.players).filter(p => p.on).length)); }
  start() {
    this.halt(); if (this.phase === 'end') this.score = {}; this.names = {}; this.res = null;
    if (this.mode === 'xi') { this.phase = 'xi'; this.xi = new Xi(this); return; }
    this.sim = new Sim(); this.by = {}; this.phase = 'play';
    for (const pid in this.players) if (this.players[pid].on) this.by[pid] = this.sim.add(pid, false);
    let n = Math.max(this.botCount(), Object.keys(this.by).length < 2 ? 3 : 0); // một mình thì ít nhất ba máy
    this.makeBots(n); for (let i = 0; i < n; i++) this.sim.add('b' + i, true);
    this.onTick(this.full());
    let last = performance.now(), debt = 0, k = 0;
    this.timer = setInterval(() => {
      const now = performance.now(); debt = Math.min(.25, debt + (now - last) / 1000); last = now;
      while (debt >= STEP) { debt -= STEP; this.sim.step(); k++; if (this.sim.t >= MATCH) return this.finish(); if (k % 2 === 0) this.onTick(this.sim.snap()); }
    }, 1000 / 60);
  }
  who(pid) { return this.players[pid] || this.names[pid] || { name: 'Khách', av: '🐐' }; }
  full() { const f = this.sim.full(); f.r = f.r.map(([n, pid, bot]) => { const w = this.who(pid); return [n, pid, w.name, w.av, bot]; }); return f; }
  finish() {
    this.halt(); this.onTick(this.sim.snap());
    const row = this.sim.ps.map(p => ({ pid: p.pid, name: this.who(p.pid).name, av: this.who(p.pid).av, human: !!this.players[p.pid], score: p.score, st: p.st })).sort((a, b) => b.score - a.score);
    this.sim = null; this.by = {};
    this.close(row, [['hit', 'Trùm húc', 3, 'cú'], ['got', 'Bao cát của năm', 3, 'lần dính đòn'], ['co', 'Cháu cưng cô Bảy', 2, 'lần bị tóm'], ['drop', 'Tay thủng lỗ', 8, 'bao rớt']]);
  }
  finishXi() {
    this.halt(); const x = this.xi; this.xi = null;
    const ids = [...new Set([...x.seats, ...Object.keys(this.score)])].filter(id => this.players[id] || x.seats.includes(id));
    this.close(ids.map(id => ({ pid: id, name: this.who(id).name, av: this.who(id).av, human: !!this.players[id], score: x.score(id), st: x.st[id] || { xi: 0, quac: 0, win: 0, cai: 0 } })).sort((a, b) => b.score - a.score),
      [['xi', 'Tay thơm', 1, 'lần bài đặc biệt'], ['quac', 'Vua quắc', 1, 'lần quắc'], ['win', 'Khắc tinh nhà cái', 2, 'ván thắng'], ['cai', 'Nhà cái mát tay', 10, 'điểm ăn được khi làm cái']]);
  }
  close(row, tags) {
    const top = (k, text, min, unit) => { const r = row.slice().sort((a, b) => b.st[k] - a.st[k])[0]; return r && r.st[k] >= min ? [text, r.name, r.av, r.st[k], unit] : null; };
    const hum = row.filter(r => r.human), res = this.res = { row: row.map(({ st, human, ...r }) => r), win: hum[0]?.pid, cards: null, done: null,
      tags: tags.map(t => top(...t)).filter(Boolean) };
    if (row[0].human) this.players[row[0].pid].wins++;
    if (hum.length > 1) { res.lose = hum.at(-1).pid; res.loseName = hum.at(-1).name; res.winName = hum[0].name; res.cards = shuffle(FORFEITS.map((_, i) => i)).slice(0, 3); }
    this.phase = 'end'; this.onChange();
  }
  view(me) { const { code, players, host, phase, res, mode } = this; return { code, players, host, phase, res, mode, bots: this.botCount(), xi: this.xi && phase === 'xi' ? this.xi.view(me) : null }; }
}
