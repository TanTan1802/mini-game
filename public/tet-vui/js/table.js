// Bàn xì dách: vẽ bài, nặn bài, ném đồ. Trạng thái đến từ chủ phòng.
const SUIT = { s: ['#2a1210', 'M50 8C62 30 90 44 90 66C90 86 66 90 55 76C56 88 60 94 68 96H32C40 94 44 88 45 76C34 90 10 86 10 66C10 44 38 30 50 8Z'], c: ['#2a1210', 'M50 6C66 6 76 22 66 38C84 34 96 48 92 62C88 80 64 82 55 68C55 84 60 92 68 95H32C40 92 45 84 45 68C36 82 12 80 8 62C4 48 16 34 34 38C24 22 34 6 50 6Z'], d: ['#d3141c', 'M50 4L86 50L50 96L14 50Z'], h: ['#d3141c', 'M50 94C20 68 6 52 6 32C6 8 38 2 50 26C62 2 94 8 94 32C94 52 80 68 50 94Z'] };
const PIPS = { 2: [[50, 28], [50, 112]], 3: [[50, 28], [50, 70], [50, 112]], 4: [[32, 28], [68, 28], [32, 112], [68, 112]], 5: [[32, 28], [68, 28], [50, 70], [32, 112], [68, 112]], 6: [[32, 28], [68, 28], [32, 70], [68, 70], [32, 112], [68, 112]], 7: [[32, 28], [68, 28], [50, 49], [32, 70], [68, 70], [32, 112], [68, 112]], 8: [[32, 28], [68, 28], [50, 49], [32, 70], [68, 70], [50, 91], [32, 112], [68, 112]], 9: [[32, 26], [68, 26], [32, 55], [68, 55], [50, 70], [32, 85], [68, 85], [32, 114], [68, 114]], 10: [[32, 26], [68, 26], [50, 40], [32, 55], [68, 55], [32, 85], [68, 85], [50, 100], [32, 114], [68, 114]] };
const cardFace = (c, small) => {
  const r = rankOf(c), [col, d] = SUIT[c.at(-1)], pip = (x, y, s, f) => `<path d="${d}" fill="${col}" transform="translate(${x} ${y})${f ? ' rotate(180)' : ''} scale(${s}) translate(-50 -50)"/>`, t = (x, y, s) => `<text x="${x}" y="${y}" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${col}">${r}</text>`;
  const mid = small ? t(50, 74, 62) + pip(50, 108, .42) : r === 'A' ? pip(50, 70, .5) : PIPS[r] ? PIPS[r].map(([x, y]) => pip(x, y, .19, y > 70)).join('') : `<rect x="21" y="16" width="58" height="108" rx="6" fill="${col === '#d3141c' ? '#ffe3a0' : '#ffd0d8'}" stroke="${col}" stroke-width="2"/>${flower(50, 38, 1, '#ffc928')}${flower(50, 104, 1, '#ff9db0', 30)}${t(50, 86, 42)}`;
  return `<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="1" y="1" width="98" height="138" rx="10" fill="#fff" stroke="#d9b9b5" stroke-width="2"/>${small ? '' : t(12, 21, r === '10' ? 14 : 18) + pip(12, 31, .12)}${mid}</svg>`;
};
const CARD_BACK = `<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="1" y="1" width="98" height="138" rx="10" fill="#c4161c" stroke="#8f0d14" stroke-width="2"/><rect x="8" y="8" width="84" height="124" rx="6" fill="none" stroke="#ffc928" stroke-width="2.5"/>${[[28, 32], [72, 32], [50, 70], [28, 108], [72, 108]].map(([x, y], i) => flower(x, y, i === 2 ? 1.35 : .75, '#ffc928', i * 20)).join('')}</svg>`;
const cardName = c => ({ A: 'Át', J: 'Bồi', Q: 'Đầm', K: 'Già' }[rankOf(c)] || rankOf(c)) + ' ' + { s: 'bích', c: 'chuồn', d: 'rô', h: 'cơ' }[c.at(-1)];
const label = h => { const k = kind(h); return k === 'normal' ? points(h) + ' điểm' : k === 'quac' ? `Quắc ${points(h)}` : KIND[k][0]; };

class Table {
  constructor(root, send, o) {
    Object.assign(this, o); this.root = root; this.send = send; this.round = -1; this.open = new Set(); this.nan = {}; this.memo = {}; this.menu = null;
    root.innerHTML = `<div id="xtop"></div><div id="seats"></div><p id="stat" role="status"></p><div id="mine"><div id="info"></div><div id="hand"></div></div><div id="acts"></div><div id="xsays">${XI_SAY.map((t, i) => `<button data-x="say" data-v="${i}">${t}</button>`).join('')}</div><div id="fly"></div>`;
    this.q = s => root.querySelector(s); this.L = [];
    const on = (el, e, f) => { el.addEventListener(e, f); this.L.push(() => el.removeEventListener(e, f)); };
    on(root, 'click', e => { const b = e.target.closest('[data-x]'); if (b && !b.disabled) this.tap(b); else if (this.menu) { this.menu = null; this.draw(); } });
    // nặn bài: kéo lá úp ra để hé từ từ
    let g = null;
    on(root, 'pointerdown', e => { const c = e.target.closest('.cover'); if (!c || c.classList.contains('off')) return; e.preventDefault(); g = { c, id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; this.send({ t: 'nan' }); });
    on(root, 'pointermove', e => { if (g?.id !== e.pointerId) return; const x = e.clientX - g.x, y = e.clientY - g.y; g.d = Math.hypot(x, y) / g.c.offsetHeight; g.c.style.transform = `translate(${x}px,${y}px) rotate(${x / 14}deg)`; });
    const up = e => { if (g?.id !== e.pointerId) return; const { c, d } = g; g = null; c.style.transition = ''; if (d > .55) this.peel(+c.dataset.i); else c.style.transform = ''; };
    on(root, 'pointerup', up); on(root, 'pointercancel', up);
    this.clock = setInterval(() => this.tick(), 250);
  }
  stop() { clearInterval(this.clock); this.L.forEach(f => f()); }
  put(s, h) { if (this.memo[s] === h) return; this.memo[s] = h; const el = this.q(s), k = el.contains(document.activeElement) && document.activeElement.dataset.k; el.innerHTML = h; if (k) el.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); }
  peel(i) { if (this.open.has(i)) return; this.open.add(i); const c = this.q(`.cover[data-i="${i}"]`); if (c) { c.style.transform = 'translate(40px,-130%) rotate(24deg)'; c.classList.add('off'); } Snd.tone(500, 0, .09, 'triangle', .1, 900); const h = this.x.hand; if (this.all() && h) { const k = kind(h); if (k === 'quac') Snd.tone(300, .1, .4, 'sawtooth', .1, 90); else if (k !== 'normal') { Snd.win(); this.boom(); } else Snd.item(); } this.draw(); }
  all() { return !!this.x.hand && this.x.hand.every((_, i) => this.open.has(i)); }
  tap(b) {
    const t = b.dataset.x, v = b.dataset.v, x = this.x; Snd.tone(620, 0, .06);
    if (t === 'peel') return x.hand.forEach((_, i) => setTimeout(() => this.x.hand && this.peel(i), i * 160));
    if (t === 'seat') { if (this.canCheck() && !x.seats.find(s => s.id === v)?.cards) return this.send({ t: 'xet', id: v }); this.menu = this.menu === v ? null : v; return this.draw(); }
    if (t === 'throw') { this.send({ t, id: this.menu, k: v }); this.menu = null; return this.draw(); }
    this.send(t === 'bet' ? { t, n: +v } : t === 'say' ? { t, i: +v } : { t });
  }
  canCheck() { const x = this.x; return x.ph === 'cai' && x.cai === this.me && this.all() && (points(x.hand) >= XI.caiMin || kind(x.hand) !== 'normal'); }
  update(x, S, me, status) {
    const old = this.x; this.x = x; this.S = S; this.me = me; this.status = status; this.ends = Date.now() + x.left;
    if (x.round !== this.round) { this.round = x.round; this.open.clear(); this.menu = null; this.q('#hand').innerHTML = ''; this.n = 0; }
    const h = x.hand || [];
    for (; this.n < h.length; this.n++) { const i = this.n, d = document.createElement('div'); d.className = 'card'; d.style.animationDelay = (i < 2 ? i * .15 : 0) + 's'; d.innerHTML = cardFace(h[i]) + `<button class="cover" data-i="${i}" aria-label="Lá úp thứ ${i + 1}, kéo để nặn">${CARD_BACK}</button>`; this.q('#hand').append(d); Snd.noise(.07, .15, 3000); }
    this.q('#hand').style.setProperty('--n', Math.max(2, h.length));
    if (old) for (const s of x.seats) { const o = old.round === x.round && old.seats.find(q => q.id === s.id); if (!o) continue; if (s.cards && !o.cards) { this.pop(s.id, s.id === x.cai ? '' : s.d > 0 ? '+' + s.d : s.d || 'Hoà', s.d > 0); if (s.id === me || (s.id === x.cai && x.cai === me)) { if (s.d > 0) { Snd.win(); if (kind(s.cards) !== 'normal') this.boom(); } else if (s.d < 0) Snd.ouch(); } else Snd.noise(.06, .1, 1800); } }
    if (old && old.ph !== x.ph && x.ph === 'cai' && x.cai === me) Snd.gong();
    if (x.ph === 'done') h.forEach((_, i) => this.open.has(i) || this.peel(i));
    this.draw();
  }
  draw() {
    const { x, me, S } = this; if (!x) return; const host = S.host === me, cai = x.cai === me, my = x.seats.find(s => s.id === me), who = id => esc2(x.seats.find(s => s.id === id)?.name), all = this.all(), h = x.hand, k = h && kind(h), can = this.canCheck();
    this.put('#xtop', `<button class="ghost" data-a="leave">Thoát</button><div class="rc">${this.solo ? 'Chơi với máy' : `Phòng ${esc2(S.code)}`}<b>Ván ${x.round}</b></div>${this.solo ? '' : '<button class="ghost" data-a="invite">Mời</button>'}<button class="ghost" data-a="sound" aria-label="${Snd.on ? 'Tắt tiếng' : 'Bật tiếng'}">${Snd.on ? 'Tắt tiếng' : 'Bật tiếng'}</button>${host ? '<button class="ghost" data-a="chot">Chốt sổ</button>' : ''}${this.status ? `<p class="st">${esc2(this.status)}</p>` : ''}`);
    this.put('#seats', x.seats.filter(s => s.id !== me).map(s => {
      const n = s.cards ? s.cards.map(c => `<span class="mini">${cardFace(c, 1)}</span>`).join('') : Array(s.n).fill(`<span class="mini">${CARD_BACK}</span>`).join('');
      const note = s.cards ? label(s.cards) : s.id === x.cai ? (x.ph === 'cai' ? 'Đang xét bài' : 'Nhà cái') : x.ph === 'bet' ? (s.bet ? 'Đã đặt' : 'Đang đặt…') : s.st ? `Dằn, ${s.n} lá` : this.nan[s.id] > Date.now() ? 'Đang nặn…' : `${s.n} lá`;
      return `<button class="seat${s.id === x.cai ? ' cai' : ''}${s.off ? ' off' : ''}${can && !s.cards ? ' xet' : ''}" data-x="seat" data-v="${s.id}" data-k="${s.id}" data-id="${s.id}"><span class="who"><i>${s.av}</i><b>${esc2(s.name)}</b></span><span class="minis">${n}</span><span class="nt${s.cards && s.d > 0 ? ' up' : s.cards && s.d < 0 ? ' down' : ''}">${note}</span><span class="pt">${s.score}đ${s.bet ? ` · cược ${s.bet}` : ''}</span>${can && !s.cards ? '<em>Xét</em>' : s.id === x.cai ? '<em class="c">Cái</em>' : ''}</button>`; }).join('') + (this.menu ? `<div class="menu"><b>Ném ${who(this.menu)}</b>${THROWS.map(t => `<button data-x="throw" data-v="${t}" aria-label="${ITEMS[t][0]}">${pic(t)}</button>`).join('')}</div>` : ''));
    const T = '<b data-t></b>', d = my?.d;
    const res = d > 0 ? `Bạn ăn ${d} điểm!` : d < 0 ? `Bạn mất ${-d} điểm.` : 'Hoà.';
    this.put('#stat', !my ? `Bạn vào bàn từ ván sau. ${T}` : x.ph === 'bet' ? (cai ? `Bạn làm cái. Chờ mọi người đặt… ${T}` : my.bet ? `Đã đặt ${my.bet}. Chờ người khác… ${T}` : `${who(x.cai)} làm cái. Bạn đặt mấy điểm? ${T}`)
      : x.ph === 'done' ? `${res} Ván mới sau ${T}` : !all ? `Kéo lá bài để nặn ${T}` : my.cards ? res + ' ' + T
      : x.ph === 'cai' ? (cai ? (k === 'quac' ? `Bạn quắc rồi, lật bài thôi ${T}` : can ? `Chạm vào người bạn muốn xét ${T}` : `Chưa đủ ${XI.caiMin} điểm, phải rút thêm ${T}`) : `${who(x.cai)} đang xét bài… ${T}`)
      : cai ? (k === 'normal' ? `Chờ mọi người rút bài… ${T}` : `${KIND[k][0]}! Lật ăn cả làng thôi ${T}`) : k === 'quac' ? `Quắc rồi! Giữ mặt tỉnh, cái chưa biết đâu ${T}` : my.st ? `Đã dằn. Chờ cái xét… ${T}` : k !== 'normal' ? `${KIND[k][0]}! Lật ăn ngay ${T}` : points(h) < XI.min ? `Còn non, phải rút thêm ${T}` : `Rút nữa hay dằn? ${T}`);
    const av = my ? S.players[me].av : '';
    this.put('#info', my ? `<span class="who"><i>${av}</i><b>${esc2(my.name)}</b>${cai ? '<em class="c">Cái</em>' : ''}</span><span class="pts">${h && all ? label(h) : ''}</span><span class="pt"><b>${my.score}</b> điểm${my.bet ? ` · cược ${my.bet}` : ''}</span>` : '');
    const B = (t, s, c = '', dis = '') => `<button class="btn ${c}" data-x="${t}" data-k="${t}" ${dis ? 'disabled' : ''}>${s}</button>`; let a = '';
    if (my) {
      if (x.ph === 'bet' && !cai && !my.bet) a = CHIPS.map(n => `<button class="chip" data-x="bet" data-v="${n}" data-k="c${n}">${n}</button>`).join('');
      else if (h && !all) a = B('peel', 'Mở nhanh', 'alt');
      else if (x.ph === 'done') a = host ? B('next', 'Ván tiếp luôn') : '';
      else if (cai && h && (x.ph === 'cai' || k === 'xiban' || k === 'xidach')) a = (x.ph === 'cai' && k === 'normal' && h.length < 5 ? B('draw', 'Rút thêm', 'alt') : '') + B('all', 'Lật hết', '', k === 'normal' && points(h) < XI.caiMin);
      else if (x.ph === 'play' && h && !cai && !my.st && !my.cards) a = k !== 'normal' ? B('show', 'Lật ăn ngay') : B('draw', 'Rút', 'alt') + B('stand', 'Dằn', '', points(h) < XI.min);
    }
    this.put('#acts', a); this.tick();
  }
  tick() { const t = this.q('[data-t]'); if (t && this.ends) t.textContent = Math.max(0, Math.ceil((this.ends - Date.now()) / 1000)) + 's'; if (Object.keys(this.nan).some(k => this.nan[k] && this.nan[k] < Date.now())) { this.nan = {}; this.draw(); } }
  at(id) { const e = id === this.me ? this.q('#info') : this.q(`.seat[data-id="${id}"]`); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, e]; }
  add(cls, html, x, y, ms) { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; d.style.left = x + 'px'; d.style.top = y + 'px'; this.q('#fly').append(d); setTimeout(() => d.remove(), ms); return d; }
  pop(id, t, good) { const p = this.at(id); if (p && t) this.add('gain ' + (good ? 'g' : 'b'), t, p[0], p[1], 1500); }
  fun(k) {
    if (!this.x) return; const p = this.at(k.a);
    if (k.e === 'nan') { if (k.a !== this.me) { this.nan[k.a] = Date.now() + 2500; this.draw(); } return; }
    if (!p) return;
    if (k.e === 'say') { this.add('bub', esc2(XI_SAY[k.i]), Math.min(innerWidth - 90, Math.max(90, p[0])), p[1] - 24, 2100); Snd.tone(700, 0, .08, 'square', .04, 900); }
    if (k.e === 'throw') { const q = this.at(k.b); if (!q) return; const d = this.add('shot', pic(k.k), p[0], p[1], 900); d.animate([{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: `translate(calc(-50% + ${(q[0] - p[0]) / 2}px),calc(-50% + ${(q[1] - p[1]) / 2 - 90}px)) rotate(400deg)`, offset: .5 }, { transform: `translate(calc(-50% + ${q[0] - p[0]}px),calc(-50% + ${q[1] - p[1]}px)) rotate(800deg)` }], { duration: this.calm ? 1 : 600, fill: 'forwards' }); Snd.dash();
      setTimeout(() => { const z = this.at(k.b); if (!z) return; this.add('gain b', { dep: 'CHÁT!', phao: 'ĐÙNG!', banh: 'BỤP!' }[k.k], q[0], q[1], 900); if (!this.calm) z[2].animate([{ transform: 'translateX(-9px) rotate(-3deg)' }, { transform: 'translateX(9px) rotate(3deg)' }, { transform: 'none' }], { duration: 110, iterations: 3 }); k.k === 'phao' ? Snd.boom() : Snd.hit(); if (k.b === this.me) navigator.vibrate?.(70); }, 600); }
  }
}
const esc2 = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
