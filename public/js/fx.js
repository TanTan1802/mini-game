// Bộ hiệu ứng: xúc xắc 3D, vật bay theo đường cong (chip, xu, lá bài), pháo giấy, banner, rung
(function () {
  const reduced = () => UI.reducedMotion;

  function layer() {
    let l = document.getElementById('fx-layer');
    if (!l) {
      l = document.createElement('div');
      l.id = 'fx-layer';
      document.body.appendChild(l);
    }
    return l;
  }

  function rectOf(x) {
    if (!x) return null;
    if (x.getBoundingClientRect) return x.getBoundingClientRect();
    return x;
  }
  const centerOf = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

  /** Cho một phần tử HTML bay từ `from` tới `to` theo đường vòng cung. */
  function fly(html, from, to, o = {}) {
    const a = rectOf(from);
    const b = rectOf(to);
    if (!a || !b || reduced()) { if (o.onEnd) setTimeout(o.onEnd, o.delay || 0); return; }
    const p = centerOf(a);
    const q = centerOf(b);
    const g = document.createElement('div');
    g.className = 'fx-ghost ' + (o.cls || '');
    g.innerHTML = html;
    g.style.left = '0px';
    g.style.top = '0px';
    layer().appendChild(g);
    const arc = o.arc ?? -Math.min(120, Math.hypot(q.x - p.x, q.y - p.y) * 0.25);
    const mx = (p.x + q.x) / 2;
    const my = (p.y + q.y) / 2 + arc;
    const r0 = o.rotateFrom || 0;
    const r1 = o.rotate || 0;
    const s0 = o.scaleFrom ?? 1;
    const s1 = o.scaleTo ?? 1;
    const T = (x, y, r, s) => `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${r}deg) scale(${s})`;
    const anim = g.animate([
      { transform: T(p.x, p.y, r0, s0), opacity: o.fadeIn ? 0 : 1 },
      { transform: T(mx, my, (r0 + r1) / 2, (s0 + s1) / 2 * (o.pop || 1.08)), opacity: 1, offset: 0.5 },
      { transform: T(q.x, q.y, r1, s1), opacity: o.fadeOut ? 0 : 1 },
    ], { duration: o.duration || 600, delay: o.delay || 0, easing: o.easing || 'cubic-bezier(.35,.1,.25,1)', fill: 'both' });
    anim.onfinish = () => { g.remove(); if (o.onEnd) o.onEnd(); };
    return anim;
  }

  // ---------- Chip ----------
  const CHIP_DENOMS = [[500, 'purple'], [100, 'black'], [25, 'green'], [5, 'red'], [1, 'white']];
  function chipStack(amount, max = 7) {
    const chips = [];
    let left = amount;
    for (const [v, c] of CHIP_DENOMS) {
      while (left >= v && chips.length < max) { chips.push(c); left -= v; }
    }
    if (!chips.length && amount > 0) chips.push('white');
    return `<div class="chip-stack">${chips.reverse().map((c, i) => `<span class="chip ${c}" style="--i:${i}"></span>`).join('')}</div>`;
  }
  function chips(from, to, o = {}) {
    const n = o.count || 4;
    const colors = ['red', 'green', 'black', 'purple', 'white'];
    for (let k = 0; k < n; k++) {
      fly(`<span class="chip ${colors[(k + (o.seed || 0)) % colors.length]} solo"></span>`, from, to, {
        duration: 520 + k * 40, delay: (o.delay || 0) + k * 70, arc: -40 - k * 8, rotate: 180 + k * 30, cls: 'chip-ghost',
        onEnd: k === n - 1 ? o.onEnd : null,
      });
    }
    setTimeout(() => UI.sfx('chips'), (o.delay || 0) + 450);
  }
  function coins(from, to, o = {}) {
    const n = o.count || 5;
    for (let k = 0; k < n; k++) {
      fly('<span class="coin">₫</span>', from, to, { duration: 650, delay: (o.delay || 0) + k * 80, arc: -70, rotate: 360, cls: 'coin-ghost' });
    }
    setTimeout(() => UI.sfx('coin'), (o.delay || 0) + 500);
  }

  // ---------- Pháo giấy: vẽ trên canvas (particles.js) ----------
  function confetti(o = {}) {
    Particles.confetti(o);
    if (o.x === undefined) { Particles.fireworks(5); flash('rgba(255, 226, 140, .55)'); }
  }

  /** Loé sáng MỘT lần từ giữa màn hình (không nhấp nháy, để an toàn cho mắt) */
  let lastFlash = 0;
  function flash(color = 'rgba(255, 240, 200, .5)', ms = 420) {
    const now = Date.now();
    if (reduced() || now - lastFlash < 700) return;
    lastFlash = now;
    const f = document.createElement('div');
    f.className = 'fx-flash';
    f.style.background = `radial-gradient(circle at 50% 42%, ${color}, transparent 72%)`;
    layer().appendChild(f);
    f.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: ms, easing: 'ease-out' }).onfinish = () => f.remove();
  }

  /** Cú đập xuống bàn tại el: sóng lan + tia lửa + bụi. power 0..1 (1 = chặt / đá ngựa) */
  function impact(el, power = 0.5, o = {}) {
    const r = rectOf(el);
    if (!r || reduced()) return;
    const c = centerOf(r);
    const red = o.red;
    Particles.ring(r, { radius: (90 + 190 * power) * (window.innerWidth < 500 ? 0.8 : 1), count: power > 0.7 ? 3 : 1, width: 2 + 7 * power, flat: o.flat, color: red ? 'rgba(255, 130, 90, 1)' : undefined });
    Particles.sparks(c.x, c.y, Math.round(8 + 34 * power), { speed: 260 + 480 * power, flat: 0.6, up: 60 + 140 * power, colors: red ? ['#ffd9a0', '#ff8a4a', '#ff5a3c'] : undefined });
    Particles.dust(r, Math.round(6 + 8 * power));
    if (power > 0.7) flash(red ? 'rgba(255, 110, 70, .5)' : undefined);
  }

  // ---------- Banner lớn giữa màn hình ----------
  function banner(text, o = {}) {
    if (!text) return;
    const L = layer();
    const d = o.duration || 1700;
    const b = document.createElement('div');
    b.className = 'fx-banner ' + (o.kind || 'gold');
    b.innerHTML = `${d >= 1500 ? '<i class="fb-rays"></i>' : ''}<div class="fb-ribbon"><span class="fb-text">${text}</span>${o.sub ? `<span class="fb-sub">${o.sub}</span>` : ''}</div>`;
    L.appendChild(b);
    // Đóng dấu: lao từ ngoài màn hình vào, đập xuống, dội lại hai nhịp
    const T = (s, r = 0, y = -50) => `translate(-50%, ${y}%) scale(${s}) rotate(${r}deg)`;
    const at = (ms) => Math.min(0.6, ms / d);
    b.animate(reduced() ? [{ opacity: 0, transform: T(1) }, { opacity: 1, transform: T(1), offset: 0.1 }, { opacity: 1, transform: T(1), offset: 0.85 }, { opacity: 0, transform: T(1) }] : [
      { opacity: 0, transform: T(3.2, -10), easing: 'cubic-bezier(.6,0,.9,.4)' },
      { opacity: 1, transform: T(0.86, 2), offset: at(210), easing: 'ease-out' },
      { opacity: 1, transform: T(1.14, -1.5), offset: at(310), easing: 'ease-in-out' },
      { opacity: 1, transform: T(0.97), offset: at(400), easing: 'ease-in-out' },
      { opacity: 1, transform: T(1), offset: at(480) },
      { opacity: 1, transform: T(1.04), offset: 0.86, easing: 'ease-in' },
      { opacity: 0, transform: T(1.5, 0, -70) },
    ], { duration: d, delay: o.delay || 0, fill: 'both' }).onfinish = () => b.remove();
    if (!reduced()) setTimeout(() => {
      const rb = b.isConnected && b.querySelector('.fb-ribbon').getBoundingClientRect();
      if (!rb) return;
      const red = o.kind === 'red';
      const y = rb.top + rb.height / 2;
      const c = red ? ['#ffd9a0', '#ff8a4a', '#ff5a3c'] : undefined;
      Particles.sparks(Math.max(20, rb.left), y, 18, { speed: 560, colors: c });
      Particles.sparks(Math.min(window.innerWidth - 20, rb.right), y, 18, { speed: 560, colors: c });
    }, (o.delay || 0) + 210);
  }

  /** Rung tắt dần: biên độ tối đa 16px, tắt khi giảm chuyển động */
  function shake(el, strength = 6) {
    if (!el || reduced()) return;
    const A = Math.min(16, strength);
    const seq = [0, 1, -0.9, 0.7, -0.5, 0.32, -0.16, 0];
    el.animate(seq.map((k, i) => ({ transform: `translate(${k * A}px, ${(i % 2 ? -1 : 1) * k * A * 0.5}px) rotate(${k * A * 0.07}deg)` })),
      { duration: 300 + A * 14, easing: 'ease-out', composite: 'add' });
  }

  function sparkle(el, n = 10) { Particles.sparkle(rectOf(el), n); }
  function dust(el, n) { Particles.dust(rectOf(el), n); }
  function ring(el, o) { Particles.ring(rectOf(el), o); }

  /** Khoảnh khắc lớn: zoom 1.08 vào giữa bàn trong 800ms rồi trả về */
  function zoom(el) {
    if (!el || reduced() || document.body.classList.contains('lite')) return;
    el.animate([{ scale: '1' }, { scale: '1.08', offset: 0.28 }, { scale: '.985', offset: 0.65 }, { scale: '1' }], { duration: 800, easing: 'cubic-bezier(.3,.7,.3,1)' });
  }

  // ---------- Xúc xắc 3D ----------
  // mặt: trước=1, sau=6, phải=2, trái=5, trên=3, dưới=4
  const ORIENT = { 1: [0, 0], 6: [0, 180], 2: [0, -90], 5: [0, 90], 3: [-90, 0], 4: [90, 0] };
  function faceHTML(v, cls) {
    return `<div class="die-face ${cls}">${UI.pipsHTML(v)}</div>`;
  }
  /** Xúc xắc 3D. Phần bên trong không bị morph đụng tới; mặt hiện được điều khiển bằng data-value. */
  function diceHTML(value, key, cls = '') {
    return `<div class="die3d-wrap ${cls}" data-key="${key}" data-value="${value || 6}" data-morph-skip>
      <div class="die3d">${faceHTML(1, 'f1')}${faceHTML(6, 'f6')}${faceHTML(2, 'f2')}${faceHTML(5, 'f5')}${faceHTML(3, 'f3')}${faceHTML(4, 'f4')}</div>
      <div class="die-shadow"></div></div>`;
  }
  function setDie(wrap, v) {
    const cube = wrap.querySelector('.die3d');
    const [rx, ry] = ORIENT[v] || ORIENT[6];
    cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    wrap.dataset.shown = String(v);
  }
  function rollDie(wrap, v, o = {}) {
    if (!wrap) return;
    const cube = wrap.querySelector('.die3d');
    if (reduced()) return setDie(wrap, v);
    // cú chạm bàn đầu tiên: sóng + tia lửa (ra 6: mạnh hơn)
    const hitAt = (o.delay || 0) + (o.duration || 1100) * 0.4;
    setTimeout(() => { if (wrap.isConnected) impact(wrap, v === 6 ? 0.55 : 0.3); }, hitAt);
    // Xúc xắc 3D (WebGL) nếu bật: lăn trên canvas rồi trả lại đúng mặt cho xúc xắc DOM
    if (window.Table3D && Table3D.dice([{ el: wrap, value: v, delay: o.delay || 0, duration: o.duration || 1100 }])) {
      wrap.dataset.rolling = '1';
      setDie(wrap, v);
      setTimeout(() => { delete wrap.dataset.rolling; }, (o.duration || 1100) + (o.delay || 0));
      return;
    }
    const [rx, ry] = ORIENT[v];
    const sx = 720 + 360 * Math.floor(Math.random() * 2);
    const sy = 720 + 360 * Math.floor(Math.random() * 2);
    const end = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    wrap.dataset.rolling = '1';
    const dur = o.duration || 1100;
    cube.animate([
      { transform: `rotateX(${rx - sx}deg) rotateY(${ry - sy}deg)` },
      { transform: `rotateX(${rx - sx * 0.35}deg) rotateY(${ry - sy * 0.3}deg)`, offset: 0.55 },
      { transform: `rotateX(${rx - 25}deg) rotateY(${ry + 18}deg)`, offset: 0.85 },
      { transform: end },
    ], { duration: dur, delay: o.delay || 0, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'backwards' });
    wrap.animate([
      { transform: 'translate(-90px, -120px) scale(1.25)' },
      { transform: 'translate(-20px, 0) scale(1)', offset: 0.35 },
      { transform: 'translate(-8px, -48px) scale(1.06)', offset: 0.55 },
      { transform: 'translate(0, 0)', offset: 0.75 },
      { transform: 'translate(0, -14px)', offset: 0.87 },
      { transform: 'translate(0, 0)' },
    ], { duration: dur, delay: o.delay || 0, easing: 'ease-out', fill: 'backwards' });
    cube.style.transform = end;
    wrap.dataset.shown = String(v);
    setTimeout(() => { delete wrap.dataset.rolling; }, dur + (o.delay || 0));
  }
  /** Đồng bộ mặt xúc xắc theo data-value (khi không lăn). */
  function syncDice(root) {
    if (window.Table3D) Table3D.preload(); // tải sẵn gói 3D để lần đổ đầu tiên đã có xúc xắc 3D
    root.querySelectorAll('.die3d-wrap').forEach((w) => {
      if (!w.dataset.rolling && w.dataset.shown !== w.dataset.value) setDie(w, Number(w.dataset.value));
    });
  }

  /** Chồng bài có độ dày hiện ở `anchor` trong `ms` mili giây (lúc chia bài), mỏng dần rồi biến mất. */
  function deckStack(anchor, ms = 1600) {
    const r = rectOf(anchor);
    if (!r || reduced()) return;
    const L = layer();
    const d = document.createElement('div');
    d.className = 'fx-deck';
    d.style.left = `${r.left + r.width / 2}px`;
    d.style.top = `${r.top + r.height / 2}px`;
    d.innerHTML = Array.from({ length: 6 }, (_, k) => `<div class="fx-deck-card" style="--k:${k}">${UI.card(null, { back: true })}</div>`).join('');
    L.appendChild(d);
    d.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.8)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.12 },
      { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.8 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.9)' }],
    { duration: ms, easing: 'ease-out' }).onfinish = () => d.remove();
    // các lá trên cùng mất dần như đang được chia đi
    [...d.children].reverse().forEach((c, k) => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 250 + k * (ms * 0.6 / 6), fill: 'forwards' }));
  }

  window.FX = {
    deckStack, fly, chips, chipStack, coins, confetti, banner, shake, sparkle, dust, ring, zoom, flash, impact, diceHTML, rollDie, setDie, syncDice, centerOf, rectOf };
})();
