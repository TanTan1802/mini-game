// Vẽ sân đấu và nhận điều khiển. Vị trí người khác được nội suy, nhân vật của mình được đoán trước cho đỡ trễ.
const COLORS = ['#e0303a', '#2b7de0', '#1f9a55', '#f08a1d', '#9a43c9', '#12a3a8', '#e2559a', '#7a5a3a', '#5661d8', '#6f9a1a'];
class Arena {
  constructor(root, send, calm) {
    this.root = root; this.send = send; this.calm = calm; this.cv = root.querySelector('canvas'); this.cx = this.cv.getContext('2d');
    this.img = {}; for (const k in PIC) { const i = this.img[k] = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(PIC[k]); }
    this.keys = new Set(); this.stick = null; this.sent = ''; this.sentAt = 0; this.off = null; this.reset(null);
    const L = this.L = [], on = (el, e, f, o) => { el.addEventListener(e, f, o); L.push(() => el.removeEventListener(e, f, o)); };
    on(root, 'pointerdown', e => {
      const b = e.target.closest('button');
      if (b && b.dataset.g !== 'y') { if (b.dataset.g) { e.preventDefault(); this.act(b.dataset.g); } return; }
      e.preventDefault(); if (!this.stick) { this.stick = { say: b, id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }; try { root.setPointerCapture(e.pointerId); } catch { /* con trỏ đã nhả */ } }
    });
    on(root, 'pointermove', e => { const s = this.stick; if (s?.id !== e.pointerId) return; const dx = e.clientX - s.x0, dy = e.clientY - s.y0, d = Math.hypot(dx, dy); if (d > 58) { s.x0 += dx * (1 - 58 / d); s.y0 += dy * (1 - 58 / d); } s.x = dx / Math.max(42, d); s.y = dy / Math.max(42, d); });
    const up = e => { const s = this.stick; if (s?.id !== e.pointerId) return; this.stick = null; if (e.type === 'pointerup' && s.say && Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 12) this.act('y', +s.say.dataset.v); }; on(root, 'pointerup', up); on(root, 'pointercancel', up); on(root, 'lostpointercapture', up);
    on(root, 'contextmenu', e => e.preventDefault());
    on(window, 'keydown', e => { if (e.target.closest?.('button') && (e.code === 'Space' || e.code === 'Enter')) e.target.blur(); if (/^(Arrow|Key[WASD]$|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; this.keys.add(e.code); if (e.code === 'Space') this.act('d'); if (e.code === 'KeyE' || e.code === 'ShiftLeft') this.act('u'); if (/^Digit[1-5]$/.test(e.code)) this.act('y', +e.code[5] - 1); });
    on(window, 'keyup', e => this.keys.delete(e.code)); on(window, 'blur', () => { this.keys.clear(); this.stick = null; });
    on(window, 'resize', () => this.size()); this.size(); this.raf = requestAnimationFrame(t => this.frame(t));
  }
  reset(f, me) {
    this.who = []; this.envs = new Map(); this.items = new Map(); this.snaps = []; this.fx = []; this.pops = []; this.says = new Map(); this.ghost = []; this.shake = 0; this.me = null; this.cd = 0; this.combo = 0; this.lastBeep = 9; this.music = 0; this.banner = null;
    if (f) { for (const [n, pid, name, av] of f.r) this.who[n] = { pid, name, av, c: COLORS[n % 10], step: Math.random() * 6 }; this.meN = f.r.find(r => r[1] === me)?.[0]; this.load(f); }
  }
  load(k) {
    const now = performance.now();
    for (const [id, x, y, a, b, v] of k.add || []) this.envs.set(id, { id, x0: x, y0: y, x: a, y: b, v, t: now, far: Math.hypot(a - x, b - y) });
    for (const [id, x, y, t] of k.iadd || []) this.items.set(id, { x, y, k: t, t: now });
  }
  tick(k) {
    const now = performance.now() / 1000, o = k.T - now; this.off = this.off == null || Math.abs(o - this.off) > .6 ? o : o > this.off ? o : this.off + (o - this.off) * .02;
    this.snaps.push(k); if (this.snaps.length > 40) this.snaps.shift(); this.load(k);
    for (const id of k.idel || []) this.items.delete(id);
    for (const [id, n] of k.del || []) {
      const e = this.envs.get(id); this.envs.delete(id); if (!e || n < 0) continue;
      this.ghost.push({ ...e, n, t: performance.now() });
      if (n === this.meN) { if (e.v < 0) { Snd.tone(300, 0, .25, 'sawtooth', .1, 150); this.pop(n, 'Dính nợ -3', '#2d3e5c'); } else { this.combo = performance.now() - (this.lastGot || 0) < 900 ? Math.min(12, this.combo + 1) : 0; this.lastGot = performance.now(); e.v > 1 ? Snd.gold() : Snd.coin(this.combo); this.pop(n, '+' + e.v, '#b3121a'); } }
    }
    for (const e of k.ev || []) this.event(e, k);
  }
  event([t, a, b, c, d], k) {
    const p = n => k.p[n], me = this.meN, at = n => p(n) || [W / 2, H / 2];
    if (t === 'hit') {
      const [x, y] = at(a); this.burst(x, y - 30, ['#fff', '#ffc928', '#ff6a3d'], 14); this.word(x, y - 70, { huc: 'BỐP!', dep: 'CHÁT!', phao: 'ĐÙNG!', lan: 'TÙNG!' }[d]); this.bubble(a, any(OUCH));
      if (a === me) { this.shake = 16; Snd.ouch(); navigator.vibrate?.(90); this.pop(a, `Rớt ${c} bao!`, '#b3121a'); } else if (b === me) { this.shake = 8; Snd.hit(); navigator.vibrate?.(30); this.pop(me, `${this.who[a]?.name} rớt ${c} bao!`, '#14622f'); } else Snd.noise(.08, .08, 700);
    } else if (t === 'clash') { const [x, y] = at(a); this.word(x, y - 60, 'CỤNG!'); this.burst(x, y - 30, ['#fff'], 8); if (a === me || b === me) Snd.hit(); }
    else if (t === 'dash') { if (a === me) Snd.dash(); }
    else if (t === 'say') { this.bubble(a, TAUNTS[b]); if (a === me) Snd.tone(700, 0, .1, 'square', .05, 900); }
    else if (t === 'co') { this.bubble('co', CO_BAY[c]); this.bubble(a, 'Dạ… cháu…'); Snd.nag(); if (a === me) { this.shake = 10; navigator.vibrate?.([60, 40, 60]); this.pop(a, b ? `Cô giữ hộ ${b} bao!` : 'Cô hỏi thăm!', '#7a1f8a'); } }
    else if (t === 'cofly') this.bubble('co', 'Ối, to thế!');
    else if (t === 'item') { if (a === me) Snd.item(); }
    else if (t === 'use') { if (b === 'ruou') { this.say2(`${this.who[a]?.name} mời rượu cả sân!`, a === me ? 'Ai cũng đi ngược hướng, trừ bạn' : 'Bạn đang say, đi ngược hướng!'); Snd.gong(); } else if (b === 'dep') { this.bubble(a, 'Ăn dép nè!'); Snd.dash(); } else if (b === 'banh') { this.bubble(a, 'Tránh ra!'); Snd.gong(); } }
    else if (t === 'boom') { this.burst(a, b, ['#ffb01f', '#dc1a22', '#fff', '#ffc928'], 34, 9); this.ring = { x: a, y: b, t: performance.now() }; this.shake = Math.max(this.shake, 9); Snd.boom(); }
    else if (t === 'big') { const m = { co: ['Cô Bảy tới chơi!', 'Bị cô tóm là mất lì xì'], lan: ['Lân tới!', 'Tránh khỏi dải vàng'], mua: ['Mưa lì xì!', 'Nhặt mau kẻo hết'], gian: ['Cô Bảy nổi giận!', 'Chạy đi!'], cuoi: ['15 giây cuối!', 'Bao vàng rơi nhiều hơn'] }[a]; if (m) this.say2(...m); Snd.gong(); }
  }
  say2(a, b) { this.banner = { a, b, t: performance.now() }; }
  pop(n, text, c) { this.pops.push({ n, text, c, t: performance.now() }); if (this.pops.length > 12) this.pops.shift(); }
  word(x, y, text) { this.pops.push({ x, y, text, big: 1, t: performance.now() }); }
  bubble(n, text) { this.says.set(n, { text, t: performance.now() }); }
  burst(x, y, cs, n, v = 6) { if (this.calm) return; for (let i = 0; i < n && this.fx.length < 260; i++) { const a = rnd(0, 6.283), s = rnd(1, v); this.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, l: 1, c: any(cs), r: rnd(4, 9) }); } }

  dir() {
    const k = this.keys, h = (...c) => c.some(x => k.has(x)); let x = (h('KeyD', 'ArrowRight') ? 1 : 0) - (h('KeyA', 'ArrowLeft') ? 1 : 0), y = (h('KeyS', 'ArrowDown') ? 1 : 0) - (h('KeyW', 'ArrowUp') ? 1 : 0);
    if (!x && !y && this.stick) ({ x, y } = this.stick); const d = Math.hypot(x, y); return d < .18 ? [0, 0] : d > 1 ? [x / d, y / d] : [x, y];
  }
  act(t, i) {
    const m = this.me, s = this.snaps.at(-1)?.p[this.meN]; if (!m || !s) return;
    if (t === 'y') return this.send({ t, i });
    if (t === 'd' && this.cd <= 0 && !(s[4] & F.stun) && this.now() > 0) { this.cd = 1.25; m.dash = .23; m.vx = Math.cos(m.a) * 880; m.vy = Math.sin(m.a) * 880; }
    this.send({ t, a: m.a });
  }
  now() { return this.off == null ? -3 : performance.now() / 1000 + this.off; }
  size() {
    const box = this.cv.parentElement.getBoundingClientRect(), VW = W + 20, VH = H + 70, k = this.k = Math.min(box.width / VW, box.height / VH), d = this.dpr = Math.min(2, devicePixelRatio || 1);
    this.cv.style.width = VW * k + 'px'; this.cv.style.height = VH * k + 'px'; this.cv.width = VW * k * d; this.cv.height = VH * k * d;
    const g = this.ground = document.createElement('canvas'); g.width = this.cv.width; g.height = this.cv.height; const c = g.getContext('2d'); c.scale(k * d, k * d); c.translate(10, 60);
    const rr = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
    rr(-10, -20, W + 20, H + 30, 34, '#8a4310'); rr(-4, -16, W + 8, H + 20, 30, '#ffcf70'); c.save(); c.beginPath(); c.roundRect(0, -12, W, H + 12, 26); c.clip();
    c.fillStyle = '#ffdf94'; c.fillRect(0, -12, W, H + 12); const q = 90;
    for (let y = -1; y < 14; y++) for (let x = 0; x < 10; x++) { if ((x + y) % 2) { c.fillStyle = '#ffd47c'; c.fillRect(x * q, y * q, q, q); } else { c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(x * q + 45, y * q + 45, 17, 0, 7); c.fill(); } }
    c.strokeStyle = '#f0b850'; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, 560, 190, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(W / 2, 560, 206, 0, 7); c.stroke(); c.restore();
  }
  spr(k, x, y, w, h, r = 0, sx = 1, sy = 1) { const i = this.img[k], c = this.cx; if (!i.complete || !i.naturalWidth) return; c.save(); c.translate(x, y); if (r) c.rotate(r); c.scale(sx, sy); c.drawImage(i, -w / 2, -h / 2, w, h); c.restore(); }

  frame(ms) {
    this.raf = requestAnimationFrame(t => this.frame(t)); const dt = Math.min(.05, (ms - (this.last || ms)) / 1000); this.last = ms; const T = this.now(), c = this.cx, now = performance.now();
    // gửi hướng chạy
    const [ix, iy] = this.dir(), key = ix.toFixed(1) + iy.toFixed(1);
    if (this.meN != null && (key !== this.sent && now - this.sentAt > 45 || now - this.sentAt > 1000)) { this.sent = key; this.sentAt = now; this.send({ t: 'i', x: +ix.toFixed(2), y: +iy.toFixed(2) }); }
    const S = this.snaps, last = S.at(-1); if (!last) return;
    const rt = T - .1; let i = S.length - 1; while (i > 0 && S[i].T > rt) i--; const A = S[i], B = S[Math.min(S.length - 1, i + 1)], f = B.T > A.T ? Math.min(1, Math.max(0, (rt - A.T) / (B.T - A.T))) : 1, mix = (a, b) => a + (b - a) * f;
    const pos = last.p.map((q, n) => { const a = A.p[n] || q, b = B.p[n] || q; return { n, x: mix(a[0], b[0]), y: mix(a[1], b[1]), a: b[2], score: q[3], fl: q[4], item: q[5], mv: Math.hypot(b[0] - a[0], b[1] - a[1]) > 2 }; });
    const mine = pos[this.meN];
    if (mine) {
      const s = last.p[this.meN]; let m = this.me; if (!m) m = this.me = { x: s[0], y: s[1], vx: 0, vy: 0, a: s[2], dash: 0 };
      m.score = s[3]; m.big = s[4] & F.big ? 1 : 0; m.stun = 0; this.cd = Math.max(0, this.cd - dt); const k = s[4] & F.drunk ? -1 : 1, st = s[4] & F.stun;
      if (T > 0 && !st) { moveBody(m, ix * k, iy * k, dt, m.big ? R * 1.6 : R); if (m.dash <= 0 && Math.hypot(ix, iy) > .15) m.a = Math.atan2(iy * k, ix * k); } else { m.vx = m.vy = m.dash = 0; }
      const e = Math.hypot(s[0] - m.x, s[1] - m.y), g = 1 - Math.exp(-(st ? 14 : e > 170 ? 10 : 3) * dt); m.x += (s[0] - m.x) * g; m.y += (s[1] - m.y) * g;
      Object.assign(mine, { x: m.x, y: m.y, a: m.a, mv: Math.hypot(ix, iy) > .15 && T > 0 });
    }
    // vẽ
    const z = this.k * this.dpr; this.shake = this.calm ? 0 : this.shake * Math.exp(-7 * dt); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); c.drawImage(this.ground, 0, 0);
    c.setTransform(z, 0, 0, z, (10 + rnd(-1, 1) * this.shake) * z, (60 + rnd(-1, 1) * this.shake) * z);
    if (last.l && last.l[3]) { c.fillStyle = `rgba(255,150,0,${.35 + .2 * Math.sin(now / 70)})`; c.fillRect(0, last.l[1] - 95, W, 190); }
    const jobs = [], draw = (y, fn) => jobs.push([y, fn]);
    ROCKS.forEach(([x, y, r], i) => draw(i ? y + 34 : y + 40, () => i ? this.spr(i % 3 === 1 ? 'dao' : 'mai', x, y - 34, 150, 196) : this.spr('mam', x, y - 6, 214, 214)));
    for (const e of this.envs.values()) { const u = Math.min(1, (now - e.t) / 450), hop = e.far > 5 ? Math.sin(u * Math.PI) * 70 : 0, x = e.x0 + (e.x - e.x0) * u, y = e.y0 + (e.y - e.y0) * u; draw(e.y - 20, () => { c.fillStyle = 'rgba(122,61,16,.25)'; c.beginPath(); c.ellipse(e.x, e.y + 22, 17, 6, 0, 0, 7); c.fill(); const w = e.v === 5 ? 1.25 : 1; this.spr('e' + e.v, x, y - hop + Math.sin(now / 260 + e.id) * 3, 33 * w, 45 * w, u < 1 ? u * 6.283 : Math.sin(e.id) * .22); }); }
    for (const e of this.items.values()) draw(e.y, () => { const s = 1 + Math.sin(now / 170) * .07; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(e.x, e.y, 40, 0, 7); c.fill(); c.strokeStyle = '#2b6cb0'; c.lineWidth = 5; c.stroke(); this.spr(e.k, e.x, e.y, 60, 60, 0, s, s); });
    const order = pos.slice().sort((a, b) => b.score - a.score), lead = order[0]?.score > 0 ? order[0].n : -1;
    for (const p of pos) draw(p.y + 30, () => this.body(p, now, p.n === lead));
    if (last.c) { const a = A.c || last.c, b = B.c || last.c, x = mix(a[0], b[0]), y = mix(a[1], b[1]), mad = last.c[2] === 2, still = last.c[2] === 1; this.coAt = [x, y]; draw(y + 40, () => { if (mad) { c.fillStyle = 'rgba(220,26,34,.25)'; c.beginPath(); c.arc(x, y, 84 + Math.sin(now / 60) * 6, 0, 7); c.fill(); } this.spr('co', x, y - 34 - (still ? 0 : Math.abs(Math.sin(now / 110)) * 9), 128, 170, still ? 0 : Math.sin(now / 110) * .08, b[0] < a[0] ? -1 : 1, 1); }); }
    if (last.l && !last.l[3]) { const a = A.l || last.l, b = B.l || last.l, x = mix(a[0], b[0]); draw(last.l[1] + 70, () => this.spr('lan', x, last.l[1] - 20 - Math.abs(Math.sin(now / 90)) * 14, 400, 227, 0, last.l[2], 1)); }
    for (const s of last.s) draw(2e3, () => { const o = A.s.find(q => q[0] === s[0]) || s, b = B.s.find(q => q[0] === s[0]) || s, x = mix(o[2], b[2]), y = mix(o[3], b[3]); if (s[1] === 'phao') { const u = Math.min(1, s[4] / .55); if (u >= 1) { c.strokeStyle = `rgba(220,26,34,${.5 + .4 * Math.sin(now / 40)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 175, 0, 7); c.stroke(); } this.spr('phao', x, y - Math.sin(u * Math.PI) * 110, 62, 62, now / 90); } else this.spr('dep', x, y, 74, 74, now / 60); });
    jobs.sort((a, b) => a[0] - b[0]).forEach(j => j[1]());
    this.ghost = this.ghost.filter(e => { const u = (now - e.t) / 170, p = pos[e.n]; if (u >= 1 || !p) return false; this.spr('e' + e.v, e.x + (p.x - e.x) * u, e.y + (p.y - 30 - e.y) * u, 33 * (1 - u * .6), 45 * (1 - u * .6)); return true; });
    if (this.ring) { const u = (now - this.ring.t) / 350; if (u < 1) { c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 26 * (1 - u) + 1; c.beginPath(); c.arc(this.ring.x, this.ring.y, 175 * u, 0, 7); c.stroke(); } }
    this.fx = this.fx.filter(p => (p.l -= dt * 1.9) > 0); for (const p of this.fx) { p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.vy += dt * 18; c.globalAlpha = p.l; c.fillStyle = p.c; c.fillRect(p.x, p.y, p.r, p.r); } c.globalAlpha = 1;
    // chữ
    c.textAlign = 'center'; c.lineJoin = 'round';
    const txt = (t, x, y, s, col, out = '#fff', w = 8) => { c.font = `800 ${s}px "Be Vietnam Pro",sans-serif`; y = Math.max(-30, y); const half = c.measureText(t).width / 2 + 6; x = Math.max(half, Math.min(W - half, x)); c.lineWidth = w; c.strokeStyle = out; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); };
    for (const p of pos) { const y = p.y - (p.fl & F.big ? 150 : 92); txt(this.who[p.n].name, p.x, y, 26, p.n === this.meN ? '#b3121a' : '#3a0a0c', '#fff', 7); }
    const stack = {}; this.pops = this.pops.filter(q => { const u = (now - q.t) / (q.big ? 650 : 1150); if (u >= 1) return false; if (q.big) { const s = 1 + (1 - Math.min(1, u * 5)) * .9; txt(q.text, q.x, q.y - u * 30, 50 * s, '#ffc928', '#b3121a', 14); } else { const p = pos[q.n]; if (p) { stack[q.n] = (stack[q.n] || 0) + 1; txt(q.text, p.x, p.y - 120 - u * 60 - stack[q.n] * 8, 34, q.c); } } return true; });
    for (const [n, s] of this.says) {
      if (now - s.t > 1700) { this.says.delete(n); continue; } const [x0, y0] = n === 'co' ? this.coAt || [450, 0] : [pos[n]?.x ?? 0, pos[n]?.y ?? 0]; c.font = '800 28px "Be Vietnam Pro",sans-serif'; const w = c.measureText(s.text).width + 32, x = Math.max(w / 2, Math.min(W - w / 2, x0)), y = Math.max(0, y0 - (n === 'co' ? 185 : 172)), P = Math.min(1, (now - s.t) / 110);
      c.save(); c.translate(x, y + 46); c.scale(P, P); c.fillStyle = n === 'co' ? '#7a1f8a' : '#fff'; c.beginPath(); c.roundRect(-w / 2, -46, w, 44, 15); c.moveTo(-9, -4); c.lineTo(9, -4); c.lineTo(0, 11); c.fill(); c.fillStyle = n === 'co' ? '#fff' : '#3a0a0c'; c.fillText(s.text, 0, -14); c.restore();
    }
    if (this.banner) { const u = (now - this.banner.t) / 2000; if (u < 1) { const s = Math.min(1, u * 9); c.save(); c.globalAlpha = u > .85 ? (1 - u) / .15 : 1; c.translate(W / 2, 170); c.scale(1, s); c.fillStyle = '#c4161c'; c.fillRect(-W / 2, -62, W, 118); c.fillStyle = '#ffc928'; c.fillRect(-W / 2, -62, W, 7); c.fillRect(-W / 2, 49, W, 7); c.font = '400 58px Lobster,cursive'; c.fillText(this.banner.a, 0, 2); c.fillStyle = '#fff'; c.font = '600 27px "Be Vietnam Pro",sans-serif'; c.fillText(this.banner.b, 0, 37); c.restore(); } else this.banner = null; }
    if (T < .7) {
      const n = Math.ceil(-T); if (n !== this.lastBeep && n <= 3) { this.lastBeep = n; Snd.beep(n <= 0); }
      if (T < 0) { c.fillStyle = 'rgba(107,8,14,.55)'; c.fillRect(0, -12, W, H + 12); txt('Nhặt lì xì, húc cho người khác rớt!', W / 2, 360, 40, '#fff', '#8f0d14'); txt('Ôm càng nhiều chạy càng chậm', W / 2, 415, 32, '#ffc928', '#8f0d14'); if (mine) { const y = mine.y; c.strokeStyle = '#ffc928'; c.lineWidth = 9; c.beginPath(); c.arc(mine.x, y - 14, 78 + Math.sin(now / 120) * 9, 0, 7); c.stroke(); txt('Bạn đây!', mine.x, y + 108, 36, '#ffc928', '#8f0d14'); } }
      const u = 1 - ((-T % 1) + 1) % 1; txt(n > 0 ? String(n) : 'Chạy!', W / 2, 640, (n > 0 ? 210 : 150) * (1.25 - u * .3), '#ffc928', '#b3121a', 26);
    }
    if (T > 0 && this.music < 1) { this.music = 1; Snd.music(false); } if (T > 65 && this.music < 2) { this.music = 2; Snd.music(true); }
    this.hud(Math.max(0, Math.ceil(MATCH - Math.max(0, T))), mine, order, last);
  }
  body(p, now, lead) {
    const c = this.cx, w = this.who[p.n], big = p.fl & F.big ? 1.7 : 1, st = p.fl & F.stun, dash = p.n === this.meN ? this.me?.dash > 0 : p.fl & F.dash; if (p.mv) w.step += .32; const bob = p.mv && !st ? Math.abs(Math.sin(w.step)) * 9 : Math.sin(now / 300 + p.n) * 2;
    if (dash && !this.calm) this.fx.push({ x: p.x + rnd(-20, 20), y: p.y + rnd(-10, 25), vx: 0, vy: -1, l: .7, c: w.c, r: 12 });
    c.save(); c.translate(p.x, p.y); c.fillStyle = 'rgba(122,61,16,.32)'; c.beginPath(); c.ellipse(0, 36 * big, 38 * big, 13 * big, 0, 0, 7); c.fill();
    if (p.n === this.meN) { c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); c.ellipse(0, 34 * big, 48 * big, 20 * big, 0, 0, 7); c.stroke(); const ax = Math.cos(p.a) * 74 * big, ay = 10 + Math.sin(p.a) * 62 * big; c.save(); c.translate(ax, ay); c.rotate(p.a); c.fillStyle = '#c4161c'; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(18, 0); c.lineTo(-10, -15); c.lineTo(-10, 15); c.closePath(); c.stroke(); c.fill(); c.restore(); }
    if (p.fl & F.inv && !st && Math.floor(now / 90) % 2) c.globalAlpha = .45;
    c.translate(0, 36 * big); c.scale(big, big); if (st) c.rotate(Math.sin(now / 90) * .35); else if (p.fl & F.drunk) c.rotate(Math.sin(now / 160) * .28); else if (dash) c.rotate(Math.cos(p.a) * .4); c.translate(0, -36 - bob);
    // bao tải sau lưng to dần theo số lì xì: nhìn là biết ai giàu
    if (p.score > 0) { const r = 9 + Math.min(27, Math.sqrt(p.score) * 4.2), d = Math.cos(p.a) > 0 ? -1 : 1; c.fillStyle = '#b3121a'; c.beginPath(); c.arc(d * (22 + r * .55), 6 - r * .25, r, 0, 7); c.fill(); c.fillStyle = '#ffc928'; c.beginPath(); c.arc(d * (22 + r * .55), 6 - r * .25, r * .45, 0, 7); c.fill(); }
    const s = Math.sin(w.step) * 9 * (p.mv ? 1 : 0); c.fillStyle = '#2a1210'; c.beginPath(); c.ellipse(-12, 34 + bob - Math.max(0, s), 10, 7, 0, 0, 7); c.ellipse(12, 34 + bob - Math.max(0, -s), 10, 7, 0, 0, 7); c.fill();
    c.fillStyle = w.c; c.beginPath(); c.moveTo(-17, -10); c.quadraticCurveTo(-31, 20, -28, 31); c.quadraticCurveTo(0, 40, 28, 31); c.quadraticCurveTo(31, 20, 17, -10); c.fill(); c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.moveTo(4, -10); c.quadraticCurveTo(14, 18, 9, 35); c.quadraticCurveTo(22, 34, 28, 31); c.quadraticCurveTo(31, 20, 17, -10); c.fill();
    c.strokeStyle = '#ffc928'; c.lineWidth = 4; c.beginPath(); c.moveTo(-26, 25); c.quadraticCurveTo(0, 34, 26, 25); c.stroke(); c.fillStyle = '#ffc928'; c.beginPath(); c.arc(0, 8, 6, 0, 7); c.fill();
    if (!w.face) { const f = w.face = document.createElement('canvas'); f.width = f.height = 150; const x = f.getContext('2d'); x.font = '112px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(w.av, 75, 82); }
    c.drawImage(w.face, -40, -72, 80, 80);
    if (st) for (let i = 0; i < 3; i++) { const a = now / 150 + i * 2.1; c.font = '26px sans-serif'; c.fillStyle = '#ffb01f'; c.textAlign = 'center'; c.fillText('★', Math.cos(a) * 36, -62 + Math.sin(a) * 10); }
    else if (lead) { c.fillStyle = '#ffb700'; c.strokeStyle = '#8a4310'; c.lineWidth = 3; c.beginPath(); c.moveTo(-21, -64); c.lineTo(-24, -90); c.lineTo(-10, -76); c.lineTo(0, -96); c.lineTo(10, -76); c.lineTo(24, -90); c.lineTo(21, -64); c.closePath(); c.fill(); c.stroke(); }
    if (p.item && !st) this.spr(p.item, 32, 4, 34, 34);
    c.restore();
  }
  hud(left, mine, order, last) {
    const q = s => this.root.querySelector(s), set = (el, k, v) => { if (el[k] !== v) el[k] = v; };
    set(q('#time'), 'textContent', left); q('#time').classList.toggle('hot', left <= 15);
    const top = order.slice(0, innerWidth < 480 ? 2 : 3); if (mine && !top.includes(mine)) top.push(mine);
    const h = top.map(p => { const w = this.who[p.n]; return `<li class="${p.n === this.meN ? 'me' : ''}"><i>${order.indexOf(p) + 1}</i><span>${w.av}</span><b>${p.score}</b></li>`; }).join(''); if (this.hh !== h) { this.hh = h; q('#rank').innerHTML = h; }
    const d = q('#bd'), u = q('#bu'); d.style.setProperty('--cd', Math.round(this.cd / 1.25 * 100) + '%'); d.classList.toggle('wait', this.cd > 0);
    const it = mine?.item || ''; if (this.it !== it) { this.it = it; u.innerHTML = it ? pic(it) + `<b>${ITEMS[it][0]}</b>` : '<b>Chưa có đồ</b>'; u.classList.toggle('has', !!it); }
    const s = q('#knob'), k = this.stick; s.hidden = !k; if (k) { s.style.transform = `translate(${k.x0}px,${k.y0}px)`; s.firstChild.style.transform = `translate(${k.x * 40}px,${k.y * 40}px)`; }
  }
  stop() { cancelAnimationFrame(this.raf); this.L.forEach(f => f()); Snd.quiet(); }
}
