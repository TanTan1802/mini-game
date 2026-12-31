// Luật xì dách kiểu Việt Nam. Chỉ chạy trên máy chủ phòng. Bài úp của ai chỉ gửi cho người đó.
const XI = { bet: 15, play: 40, cai: 50, done: 9, min: 16, caiMin: 15 };
const CHIPS = [5, 10, 20, 50];
const KIND = { xiban: ['Xì bàn', 5, 3], xidach: ['Xì dách', 4, 2], ngulinh: ['Ngũ linh', 3, 2], normal: ['', 2, 1], quac: ['Quắc', 0, 1] };
const rankOf = c => c.slice(0, -1), tenth = c => ['10', 'J', 'Q', 'K'].includes(rankOf(c));
function points(h) { // A: 11/10/1 khi 2 lá, 10/1 khi 3 lá, 1 khi 4 lá trở lên
  let base = 0, sums; let aces = 0;
  for (const c of h) { const r = rankOf(c); if (r === 'A') aces++; else base += tenth(c) ? 10 : +r; }
  const o = h.length <= 2 ? [11, 10, 1] : h.length === 3 ? [10, 1] : [1]; sums = [base];
  while (aces--) sums = sums.flatMap(s => o.map(x => s + x));
  const ok = sums.filter(s => s <= 21); return ok.length ? Math.max(...ok) : Math.min(...sums);
}
function kind(h) {
  if (h.length === 2) { const a = h.filter(c => rankOf(c) === 'A').length; if (a === 2) return 'xiban'; if (a === 1 && h.some(tenth)) return 'xidach'; }
  return points(h) > 21 ? 'quac' : h.length >= 5 ? 'ngulinh' : 'normal';
}
// Số lần cược người chơi được (+) hay mất (-) khi so với nhà cái
function compare(p, d) {
  const a = kind(p), b = kind(d); let w = KIND[a][1] - KIND[b][1];
  if (!w) w = a === 'normal' ? points(p) - points(d) : a === 'ngulinh' ? points(d) - points(p) : 0;
  return w > 0 ? KIND[a][2] : w < 0 ? -KIND[b][2] : 0;
}

class Xi {
  constructor(g) { this.g = g; this.round = 0; this.dealt = {}; this.st = {}; this.bots = new Set(); this.last = {}; this.next(); }
  score(id) { return this.g.score[id] ??= 100; }
  stat(id, k, n = 1) { const s = this.st[id] ??= { xi: 0, quac: 0, win: 0, cai: 0 }; s[k] += n; }
  wait(s, fn) { clearTimeout(this.timer); this.until = Date.now() + s * 1000; this.timer = setTimeout(() => { fn(); this.g.onChange(); }, s * 1000); }
  later(s, fn) { const r = this.round, t = setTimeout(() => { this.bots.delete(t); if (this.round === r) { fn(); this.g.onChange(); } }, s * 1000); this.bots.add(t); }
  stop() { clearTimeout(this.timer); this.bots.forEach(clearTimeout); this.bots.clear(); }
  auto(id) { return !this.g.players[id]?.on; }
  next() {
    this.stop(); const g = this.g; this.round++; this.seats = g.table(); this.ph = 'bet'; this.bets = {}; this.hands = {}; this.stood = {}; this.open = {}; this.delta = {};
    this.cai = this.seats.slice().sort((a, b) => (this.dealt[a] || 0) - (this.dealt[b] || 0))[0]; this.dealt[this.cai] = (this.dealt[this.cai] || 0) + 1;
    for (const id of this.seats) { this.score(id); if (id !== this.cai && this.auto(id)) this.later(.6 + Math.random() * 2, () => this.bet(id, CHIPS[Math.floor(Math.random() * Math.random() * 4)])); }
    this.wait(XI.bet, () => this.deal());
  }
  bet(id, n) { if (this.ph !== 'bet' || id === this.cai || !this.seats.includes(id) || !CHIPS.includes(n)) return; this.bets[id] = n; if (this.seats.every(s => s === this.cai || this.bets[s])) this.wait(.7, () => this.deal()); }
  deal() {
    if (this.ph !== 'bet') return; this.ph = 'play';
    this.deck = shuffle(['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'].flatMap(r => ['s', 'c', 'd', 'h'].map(s => r + s)));
    for (const id of this.seats) { if (id !== this.cai) this.bets[id] ??= CHIPS[0]; this.hands[id] = [this.deck.pop(), this.deck.pop()]; }
    const nat = ['xiban', 'xidach'].includes(kind(this.hands[this.cai]));
    this.wait(nat ? 14 : XI.play, () => nat ? this.all() : this.force());
    if (nat && this.auto(this.cai)) this.later(5, () => this.all());
    for (const id of this.seats) if (id !== this.cai) {
      if (['xiban', 'xidach'].includes(kind(this.hands[id]))) { if (this.auto(id)) this.later(2.5 + Math.random() * 2, () => this.show(id)); }
      else if (this.auto(id)) this.later(2 + Math.random() * 3, () => this.robot(id));
    }
  }
  robot(id) {
    if (this.ph !== 'play' || this.stood[id] || this.open[id]) return; const h = this.hands[id], p = points(h);
    if (p < 16 || (p === 16 && Math.random() < .3) || (h.length === 4 && p < 18)) { this.draw(id); if (!this.stood[id]) this.later(1.3 + Math.random() * 2, () => this.robot(id)); }
    else this.stand(id);
    if (this.stood[id] && Math.random() < .35) this.g.fun({ e: 'say', a: id, i: Math.floor(Math.random() * XI_SAY.length) });
  }
  draw(id) {
    const h = this.hands[id], cai = id === this.cai;
    if (!h || h.length >= 5 || this.open[id] || (cai ? this.ph !== 'cai' : this.ph !== 'play' || this.stood[id]) || points(h) > 21) return false;
    if (h.length === 2 && kind(h) !== 'normal') return false;
    h.push(this.deck.pop());
    if (h.length === 5 || points(h) > 21) { if (cai) this.wait(12, () => this.all()); else { this.stood[id] = 1; this.check(); } }
    return true;
  }
  stand(id) { const h = this.hands[id]; if (this.ph !== 'play' || id === this.cai || !h || this.stood[id] || this.open[id] || (points(h) < XI.min && kind(h) === 'normal')) return; this.stood[id] = 1; this.check(); }
  show(id) { if (this.ph === 'play' && id !== this.cai && !this.open[id] && ['xiban', 'xidach'].includes(kind(this.hands[id] || []))) { this.settle(id); this.stood[id] = 1; this.check(); } }
  force() { for (const id of this.seats) if (id !== this.cai && !this.stood[id] && !this.open[id]) { while (kind(this.hands[id]) === 'normal' && points(this.hands[id]) < XI.min) this.hands[id].push(this.deck.pop()); this.stood[id] = 1; } this.check(); }
  check() {
    if (this.ph !== 'play' || !this.seats.every(id => id === this.cai || this.stood[id] || this.open[id])) return;
    if (this.seats.every(id => id === this.cai || this.open[id])) return this.finish();
    this.ph = 'cai'; const nat = kind(this.hands[this.cai]) !== 'normal'; this.wait(nat ? 12 : XI.cai, () => this.endCai());
    if (this.auto(this.cai)) this.later(2, () => this.robotCai());
  }
  robotCai() {
    if (this.ph !== 'cai') return; const h = this.hands[this.cai], p = points(h), left = this.left();
    if (kind(h) !== 'normal') return this.all();
    if (p < XI.caiMin) this.draw(this.cai);
    else { const many = left.filter(id => this.hands[id].length >= (p >= 18 ? 3 : 4))[0]; if (many) this.check1(many); else if (p <= 16 && left.length > 1 && Math.random() < .7) this.draw(this.cai); else return this.all(); }
    this.later(2, () => this.robotCai());
  }
  endCai() { const h = this.hands[this.cai]; while (kind(h) === 'normal' && points(h) < XI.caiMin) h.push(this.deck.pop()); this.all(); }
  left() { return this.seats.filter(id => id !== this.cai && !this.open[id]); }
  check1(id) { if (this.ph !== 'cai' || !this.left().includes(id) || (points(this.hands[this.cai]) < XI.caiMin && kind(this.hands[this.cai]) === 'normal')) return; this.settle(id); if (!this.left().length) this.finish(); }
  settle(id) {
    const k = kind(this.hands[id]), d = compare(this.hands[id], this.hands[this.cai]) * this.bets[id];
    this.open[id] = 1; this.delta[id] = d; this.delta[this.cai] = (this.delta[this.cai] || 0) - d; this.g.score[id] += d; this.g.score[this.cai] -= d;
    if (d > 0) this.stat(id, 'win'); if (k === 'quac') this.stat(id, 'quac'); if (['xiban', 'xidach', 'ngulinh'].includes(k)) this.stat(id, 'xi');
  }
  all() { if (!['play', 'cai'].includes(this.ph)) return; const h = this.hands[this.cai]; if (kind(h) === 'normal' && points(h) < XI.caiMin) return; this.left().forEach(id => this.settle(id)); this.finish(); }
  finish() {
    const c = this.cai, k = kind(this.hands[c]); this.ph = 'done'; this.open[c] = 1; this.delta[c] ??= 0; if (this.delta[c] > 0) this.stat(c, 'cai', this.delta[c]); if (k === 'quac') this.stat(c, 'quac'); if (['xiban', 'xidach', 'ngulinh'].includes(k)) this.stat(c, 'xi');
    this.wait(XI.done, () => this.next());
  }
  // người rớt mạng giữa ván: máy đánh hộ cho khỏi chờ
  gone(id) {
    if (!this.seats.includes(id)) return;
    if (this.ph === 'bet' && id !== this.cai && !this.bets[id]) this.bet(id, CHIPS[0]);
    if (this.ph === 'play' && id !== this.cai) this.later(4, () => this.auto(id) && this.robot(id));
    if (this.ph === 'cai' && id === this.cai) this.later(4, () => this.auto(id) && this.robotCai());
  }
  act(id, m) {
    if (m.t === 'bet') this.bet(id, m.n);
    else if (m.t === 'draw') this.draw(id);
    else if (m.t === 'stand') this.stand(id);
    else if (m.t === 'show') this.show(id);
    else if (m.t === 'all' && id === this.cai && (this.ph === 'cai' || ['xiban', 'xidach'].includes(kind(this.hands[id] || [])))) this.all();
    else if (m.t === 'xet' && id === this.cai) this.check1(m.id);
    else if (m.t === 'next' && id === this.g.host && this.ph === 'done') this.next();
    else if (['say', 'nan', 'throw'].includes(m.t)) {
      const now = Date.now(), k = id + m.t; if (now - (this.last[k] || 0) < 600) return false; this.last[k] = now;
      if (m.t === 'say' && XI_SAY[m.i]) this.g.fun({ e: 'say', a: id, i: m.i });
      if (m.t === 'nan') this.g.fun({ e: 'nan', a: id });
      if (m.t === 'throw' && THROWS.includes(m.k) && this.seats.includes(m.id)) this.g.fun({ e: 'throw', a: id, b: m.id, k: m.k });
      return false;
    } else return false;
    return true;
  }
  view(me) {
    const done = this.ph === 'done';
    return { ph: this.ph, round: this.round, cai: this.cai, left: Math.max(0, this.until - Date.now()), hand: this.hands[me] || null,
      seats: this.seats.map(id => { const w = this.g.who(id), h = this.hands[id], o = this.open[id]; return { id, name: w.name, av: w.av, off: this.g.players[id] && !this.g.players[id].on ? 1 : 0, score: this.score(id), bet: this.bets[id] || 0, n: h?.length || 0, st: this.stood[id] ? 1 : 0, cards: o ? h : null, d: o || (done && id === this.cai) ? this.delta[id] : id === this.cai ? this.delta[id] : null }; }) };
  }
}
if (typeof module !== 'undefined') module.exports = { points, kind, compare };
