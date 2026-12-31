// Luật của "Đại chiến lì xì". Chỉ chạy trên máy chủ phòng, 30 nhịp mỗi giây, không đụng tới giao diện.
const W = 900, H = 1150, R = 38, MATCH = 80, STEP = 1 / 30;
const ROCKS = [[450, 560, 92], [165, 300, 46], [735, 300, 46], [165, 850, 46], [735, 850, 46]]; // mâm ngũ quả và bốn chậu hoa
const F = { stun: 1, dash: 2, inv: 4, big: 8, drunk: 16, bot: 32 };
const rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Vận tốc di chuyển: dùng chung cho luật và cho phần đoán trước trên máy người chơi
const speedOf = (score, big) => (big ? 260 : 300) * (1 - Math.min(.26, score * .005));
function moveBody(p, ix, iy, dt, r) {
  if (p.dash > 0) p.dash -= dt;
  else if (p.stun > 0) { const f = Math.exp(-3.5 * dt); p.vx *= f; p.vy *= f; }
  else { const s = speedOf(p.score, p.big > 0), k = 1 - Math.exp(-11 * dt); p.vx += (ix * s - p.vx) * k; p.vy += (iy * s - p.vy) * k; }
  p.x += p.vx * dt; p.y += p.vy * dt;
  if (p.x < r || p.x > W - r) { p.x = Math.min(W - r, Math.max(r, p.x)); p.vx *= -.4; }
  if (p.y < r || p.y > H - r) { p.y = Math.min(H - r, Math.max(r, p.y)); p.vy *= -.4; }
  for (const [x, y, q] of ROCKS) { const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1; if (d < q + r) { p.x = x + dx / d * (q + r); p.y = y + dy / d * (q + r); } }
}
const freeSpot = (x, y, m = 40) => {
  x = Math.min(W - m, Math.max(m, x)); y = Math.min(H - m, Math.max(m, y));
  for (const [a, b, q] of ROCKS) { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || 1; if (d < q + 34) { x = a + dx / d * (q + 34); y = b + dy / d * (q + 34); } }
  return [Math.round(x), Math.round(y)];
};

class Sim {
  constructor() {
    this.t = -3.2; this.tick = 0; this.ps = []; this.envs = new Map(); this.items = new Map(); this.shots = [];
    this.id = 1; this.nextItem = 4; this.nextEnv = 0; this.lan = null; this.plan = [[18, 'lan'], [34, 'mua'], [48, 'lan'], [52, 'gian'], [65, 'cuoi'], [72, 'lan']];
    this.co = { x: W / 2, y: -80, on: false, rest: 0, mad: 0, target: null, think: 0 };
    this.out(); for (let i = 0; i < 16; i++) this.env(rnd(60, W - 60), rnd(60, H - 60));
  }
  out() { const o = this.o; this.o = { add: [], del: [], iadd: [], idel: [], ev: [] }; return o; }
  ev(...a) { this.o.ev.push(a); }
  add(pid, bot) {
    const i = this.ps.length, a = i * 2.4, [x, y] = freeSpot(W / 2 + Math.cos(a) * 330, H / 2 + Math.sin(a) * 430);
    const p = { n: i, pid, bot, x, y, vx: 0, vy: 0, a: Math.PI / 2, ix: 0, iy: 0, score: 0, dash: 0, cd: 0, stun: 0, inv: 0, big: 0, drunk: 0, item: null, said: 0,
      st: { hit: 0, got: 0, co: 0, drop: 0 }, ai: { think: 0, wait: rnd(.5, 2), skill: rnd(.55, 1) } };
    this.ps.push(p); return p;
  }
  env(x, y, v = 1, fx = x, fy = y) {
    const id = this.id++, [a, b] = freeSpot(x, y);
    this.envs.set(id, { id, x: a, y: b, v, ready: this.t + .45 }); this.o.add.push([id, Math.round(fx), Math.round(fy), a, b, v]);
  }
  spill(p, n) {
    n = Math.min(p.score, n); p.score -= n; p.st.drop += n;
    for (let left = n; left > 0;) { const v = left >= 8 ? 5 : 1, a = rnd(0, 6.283), d = rnd(90, 210); this.env(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, v, p.x, p.y); left -= v; }
    return n;
  }
  hit(b, by, dx, dy, kind) {
    if (b.inv > 0 || b.big > 0) return false;
    const d = Math.hypot(dx, dy) || 1, n = this.spill(b, Math.max(2, Math.ceil(b.score * .35)));
    b.vx = dx / d * 780; b.vy = dy / d * 780; b.dash = 0; b.stun = .85; b.inv = 2;
    b.st.got++; if (by && by !== b) by.st.hit++;
    this.ev('hit', b.n, by ? by.n : -1, n, kind); return true;
  }
  input(p, x, y) { const d = Math.hypot(x, y); if (!Number.isFinite(d)) return; if (d > 1) { x /= d; y /= d; } p.ix = x; p.iy = y; }
  dash(p) {
    if (this.t < 0 || p.cd > 0 || p.stun > 0) return;
    p.vx = Math.cos(p.a) * 880; p.vy = Math.sin(p.a) * 880; p.dash = .23; p.cd = 1.25; this.ev('dash', p.n);
  }
  use(p) {
    if (this.t < 0 || !p.item || p.stun > 0) return;
    const k = p.item; p.item = null; this.ev('use', p.n, k);
    if (k === 'banh') p.big = 6;
    else if (k === 'ruou') { for (const q of this.ps) if (q !== p) q.drunk = 4; }
    else if (k === 'phao') { const [x, y] = freeSpot(p.x + Math.cos(p.a) * 270, p.y + Math.sin(p.a) * 270); this.shots.push({ id: this.id++, k, by: p, x: p.x, y: p.y, x0: p.x, y0: p.y, x1: x, y1: y, t: 0 }); }
    else { const q = this.ps.filter(q => q !== p).sort((a, b) => b.score - a.score)[0]; if (q) this.shots.push({ id: this.id++, k, by: p, to: q, x: p.x, y: p.y, a: p.a, t: 0 }); }
  }
  say(p, i) { if (this.t - p.said < .9 && p.said) return; p.said = this.t; this.ev('say', p.n, i); }

  step() {
    const dt = STEP, t = this.t += dt; this.tick++;
    if (t < 0) return;
    for (const p of this.ps) {
      for (const k of ['cd', 'stun', 'inv', 'big', 'drunk']) p[k] = Math.max(0, p[k] - dt);
      if (p.bot) this.think(p, dt);
      const s = p.drunk > 0 ? -1 : 1, ix = p.ix * s, iy = p.iy * s;
      if (p.stun <= 0 && p.dash <= 0 && Math.hypot(ix, iy) > .15) p.a = Math.atan2(iy, ix);
      moveBody(p, ix, iy, dt, p.big > 0 ? R * 1.6 : R);
    }
    // người đụng người
    for (let i = 0; i < this.ps.length; i++) for (let j = i + 1; j < this.ps.length; j++) {
      const a = this.ps[i], b = this.ps[j], min = (a.big > 0 ? R * 1.6 : R) + (b.big > 0 ? R * 1.6 : R), d = dist(a, b) || 1;
      if (d >= min + 6) continue;
      const nx = (b.x - a.x) / d, ny = (b.y - a.y) / d, A = a.dash > 0 || a.big > 0, B = b.dash > 0 || b.big > 0;
      if (A && B && a.big <= 0 && b.big <= 0) { a.dash = b.dash = 0; a.vx = -nx * 520; a.vy = -ny * 520; b.vx = nx * 520; b.vy = ny * 520; a.stun = b.stun = .25; this.ev('clash', a.n, b.n); }
      else { if (A && this.hit(b, a, nx, ny, 'huc') && a.big <= 0) { a.dash = 0; a.vx *= .2; a.vy *= .2; } if (B && this.hit(a, b, -nx, -ny, 'huc') && b.big <= 0) { b.dash = 0; b.vx *= .2; b.vy *= .2; } }
      const push = (min - d) / 2; if (push > 0) { a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push; }
    }
    // nhặt đồ
    for (const p of this.ps) {
      if (p.stun > 0) continue;
      const r = p.big > 0 ? 92 : 62;
      for (const e of this.envs.values()) if (t > e.ready && dist(p, e) < r) {
        this.envs.delete(e.id); this.o.del.push([e.id, p.n]); p.score = Math.max(0, p.score + e.v);
      }
      if (!p.item) for (const e of this.items.values()) if (dist(p, e) < r) { p.item = e.k; this.items.delete(e.id); this.o.idel.push(e.id); this.ev('item', p.n, e.k); if (p.bot) p.ai.wait = rnd(.6, 3); break; }
    }
    for (const e of this.envs.values()) if (e.v < 0 && t > e.ready + 9) { this.envs.delete(e.id); this.o.del.push([e.id, -1]); } // giấy nợ tự bay mất
    // rơi thêm lì xì và đồ
    const n = this.ps.length;
    if ((this.nextEnv -= dt) <= 0 && this.envs.size < 14 + n * 2) {
      this.nextEnv = (t > 65 ? .22 : .5) * 6 / (n + 2); const g = Math.random();
      const x = rnd(50, W - 50), y = rnd(50, H - 50); this.env(x, y, g < (t > 65 ? .3 : .09) ? 5 : g > .9 ? -3 : 1, x, y - 500);
    }
    if ((this.nextItem -= dt) <= 0) { this.nextItem = rnd(2.6, 4.2); if (this.items.size < 4) { const [x, y] = freeSpot(rnd(80, W - 80), rnd(80, H - 80), 80), e = { id: this.id++, k: any(['dep', 'dep', 'phao', 'phao', 'banh', 'ruou']), x, y }; this.items.set(e.id, e); this.o.iadd.push([e.id, x, y, e.k]); } }
    // sự kiện
    while (this.plan.length && t >= this.plan[0][0]) {
      const k = this.plan.shift()[1]; this.ev('big', k);
      if (k === 'lan') { const d = Math.random() < .5 ? 1 : -1; this.lan = { d, x: d > 0 ? -260 : W + 260, y: any([200, 430, 700, 950]), wait: 1.4, hit: new Set() }; }
      if (k === 'mua') for (let i = 0; i < 30; i++) { const x = rnd(50, W - 50), y = rnd(50, H - 50); this.env(x, y, Math.random() < .12 ? 5 : 1, x, y - 700); }
      if (k === 'gian') this.co.mad = 11;
    }
    const l = this.lan;
    if (l) {
      if (l.wait > 0) l.wait -= dt; else l.x += l.d * 620 * dt;
      for (const p of this.ps) if (!l.hit.has(p) && l.wait <= 0 && Math.abs(p.y - l.y) < 105 && Math.abs(p.x - l.x) < 120) { l.hit.add(p); this.hit(p, null, l.d * .5, p.y < l.y ? -1 : 1, 'lan'); }
      if (l.x < -400 || l.x > W + 400) this.lan = null;
    }
    this.auntie(dt); this.fly(dt);
  }
  auntie(dt) {
    const c = this.co;
    if (!c.on) { if (this.t > 7) { c.on = true; c.y = 40; this.ev('big', 'co'); } return; }
    c.mad = Math.max(0, c.mad - dt);
    if (c.rest > 0) { c.rest -= dt; return; }
    if ((c.think -= dt) <= 0 || !c.target) { c.think = 2.5; const w = p => dist(p, c) - p.score * 9 + (p.safe > this.t ? 2000 : 0); c.target = this.ps.slice().sort((a, b) => w(a) - w(b))[0]; }
    const p = c.target; if (!p) return;
    const d = dist(p, c) || 1, s = c.mad > 0 ? 330 : 215;
    c.x += (p.x - c.x) / d * s * dt; c.y += (p.y - c.y) / d * s * dt;
    for (const [x, y, q] of ROCKS) { const dx = c.x - x, dy = c.y - y, e = Math.hypot(dx, dy) || 1; if (e < q + 42) { c.x = x + dx / e * (q + 42) - dy / e * 4; c.y = y + dy / e * (q + 42) + dx / e * 4; } }
    for (const q of this.ps) if (q.inv <= 0 && !(q.safe > this.t) && dist(q, c) < 80) {
      if (q.big > 0) { c.rest = 2.5; this.ev('cofly', q.n); return; } // bánh chưng khổng lồ thì cô cũng sợ
      const n = Math.min(q.score, Math.max(2, Math.ceil(q.score * .2))); q.score -= n; q.stun = 1.5; q.inv = 3; q.dash = 0; q.vx = q.vy = 0; q.st.co++; q.safe = this.t + 9; c.rest = 1.9; c.think = 0;
      this.ev('co', q.n, n, Math.floor(Math.random() * 8)); return;
    }
  }
  fly(dt) {
    this.shots = this.shots.filter(s => {
      s.t += dt;
      if (s.k === 'phao') {
        const k = Math.min(1, s.t / .55); s.x = s.x0 + (s.x1 - s.x0) * k; s.y = s.y0 + (s.y1 - s.y0) * k;
        if (s.t < 1.05) return true;
        this.ev('boom', Math.round(s.x), Math.round(s.y));
        for (const p of this.ps) if (dist(p, s) < 175) this.hit(p, s.by, p.x - s.x, p.y - s.y, 'phao');
        return false;
      }
      const want = Math.atan2(s.to.y - s.y, s.to.x - s.x); let da = want - s.a; da = Math.atan2(Math.sin(da), Math.cos(da));
      s.a += Math.max(-4.5 * dt, Math.min(4.5 * dt, da)); s.x += Math.cos(s.a) * 560 * dt; s.y += Math.sin(s.a) * 560 * dt;
      for (const p of this.ps) if (p !== s.by && dist(p, s) < 56 && (p.inv <= 0 || p === s.to)) { this.hit(p, s.by, Math.cos(s.a), Math.sin(s.a), 'dep') || this.ev('miss', Math.round(s.x), Math.round(s.y)); return false; }
      return s.t < 4;
    });
  }
  // máy chơi: tham lam, nhát cô Bảy, thích húc người giàu
  think(p, dt) {
    const m = p.ai; m.wait -= dt;
    if ((m.think -= dt) > 0) return; m.think = rnd(.12, .3);
    if (p.stun > 0) return;
    let gx = 0, gy = 0, best = -1e9;
    for (const e of this.envs.values()) { if (e.v < 0) continue; const d = dist(p, e), v = e.v * 130 - d; if (v > best) { best = v; gx = e.x - p.x; gy = e.y - p.y; } }
    if (!p.item) for (const e of this.items.values()) { const v = 240 - dist(p, e); if (v > best) { best = v; gx = e.x - p.x; gy = e.y - p.y; } }
    for (const q of this.ps) if (q !== p && q.inv <= 0 && q.big <= 0 && q.score >= 4) {
      const d = dist(p, q), v = q.score * 14 * m.skill - d * .8 + (p.cd <= 0 ? 60 : -200); if (v > best) { best = v; gx = q.x + q.vx * .15 - p.x; gy = q.y + q.vy * .15 - p.y; }
      if (d < 190 && p.cd <= 0 && Math.random() < .13 * m.skill) { p.a = Math.atan2(q.y - p.y, q.x - p.x); this.dash(p); return; }
    }
    const c = this.co, l = this.lan;
    if (c.on && c.rest <= 0 && p.inv <= 0 && dist(p, c) < 210) { gx = p.x - c.x + rnd(-60, 60); gy = p.y - c.y + rnd(-60, 60); if (p.cd <= 0 && dist(p, c) < 120 && Math.random() < .4) { p.a = Math.atan2(gy, gx); this.dash(p); } }
    if (l && Math.abs(p.y - l.y) < 150 && Math.random() < m.skill) { gx = 0; gy = p.y < l.y ? -1 : 1; }
    const d = Math.hypot(gx, gy) || 1; let s = p.drunk > 0 && Math.random() < .5 ? -1 : 1; s *= .8 + m.skill * .12; p.ix = gx / d * s; p.iy = gy / d * s;
    if (p.item && m.wait <= 0) this.use(p);
    if (Math.random() < .006) this.say(p, Math.floor(Math.random() * 5));
  }

  roster() { return this.ps.map(p => [p.n, p.pid, p.bot ? 1 : 0]); }
  full() { return { full: 1, r: this.roster(), add: [...this.envs.values()].map(e => [e.id, e.x, e.y, e.x, e.y, e.v]), iadd: [...this.items.values()].map(e => [e.id, e.x, e.y, e.k]) }; }
  snap() {
    const q = Math.round, c = this.co, l = this.lan, o = this.out(), s = { T: +this.t.toFixed(2),
      p: this.ps.map(p => [q(p.x), q(p.y), +p.a.toFixed(2), p.score, (p.stun > 0 && F.stun) | (p.dash > 0 && F.dash) | (p.inv > 0 && F.inv) | (p.big > 0 && F.big) | (p.drunk > 0 && F.drunk) | (p.bot && F.bot), p.item || 0, +p.cd.toFixed(2)]),
      c: c.on ? [q(c.x), q(c.y), c.rest > 0 ? 1 : c.mad > 0 ? 2 : 0] : 0, l: l ? [q(l.x), l.y, l.d, l.wait > 0 ? 1 : 0] : 0, s: this.shots.map(s => [s.id, s.k, q(s.x), q(s.y), +s.t.toFixed(2)]) };
    for (const k in o) if (o[k].length) s[k] = o[k];
    return s;
  }
}
if (typeof module !== 'undefined') module.exports = { Sim, MATCH, STEP, W, H };
