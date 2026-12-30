/* Hạt hiệu ứng trên một canvas phủ toàn màn hình (Phase 4).
 * Thay pháo giấy / lấp lánh dạng DOM (mỗi hạt một phần tử) bằng vẽ canvas:
 * một vòng requestAnimationFrame duy nhất, tự dừng và xoá canvas khi hết hạt.
 * Loại hạt: confetti (pháo giấy), sparkle (lấp lánh), dust (bụi), ring (sóng lan trên nỉ).
 */
(function () {
  const MAX = 520;
  let cv = null, g = null, raf = 0, last = 0, dpr = 1;
  const parts = [];

  const lite = () => document.body.classList.contains('lite');
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ensure() {
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'fx-canvas';
      document.body.appendChild(cv);
      g = cv.getContext('2d');
      window.addEventListener('resize', size);
    }
    size();
  }
  function size() {
    if (!cv) return;
    dpr = Math.min(lite() ? 1 : 2, window.devicePixelRatio || 1);
    const w = window.innerWidth, h = window.innerHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
  }
  function add(p) {
    if (window.Thu && Thu.noFx) return;
    if (parts.length >= MAX) parts.shift();
    parts.push(p);
    if (!raf) { ensure(); cv.style.display = ''; last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    // máy đuối (khung hình > 30ms) mà đang nhiều hạt → bỏ bớt pháo giấy cũ nhất, giữ hình mượt
    if (dt > 0.03 && parts.length > 160) parts.splice(0, 24);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cv.width / dpr, cv.height / dpr);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.delay > 0) { p.delay -= dt; continue; }
      p.t += dt;
      if (p.t >= p.life) { parts.splice(i, 1); continue; }
      DRAW[p.kind](p, dt);
    }
    g.globalAlpha = 1;
    if (parts.length) raf = requestAnimationFrame(tick);
    else {
      // Hết hạt: xoá và ẩn hẳn canvas → trình duyệt không phải ghép lớp phủ toàn màn hình mỗi khung hình
      raf = 0; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); cv.style.display = 'none';
    }
  }

  const DRAW = {
    confetti(p, dt) {
      p.vy += 900 * dt; p.vx *= 1 - 0.9 * dt; p.vy *= 1 - 0.6 * dt;
      p.x += (p.vx + Math.sin(p.t * p.wob) * 40) * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const k = p.t / p.life;
      g.globalAlpha = k > 0.8 ? (1 - k) / 0.2 : 1;
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
      g.scale(1, Math.cos(p.t * p.flip)); // lật mặt giấy
      g.fillStyle = p.color;
      if (p.round) { g.beginPath(); g.arc(0, 0, p.s * 0.45, 0, 6.283); g.fill(); } else g.fillRect(-p.s / 2, -p.s * 0.3, p.s, p.s * 0.6);
      g.restore();
    },
    sparkle(p) {
      const k = p.t / p.life;
      const sc = k < 0.4 ? k / 0.4 : 1 - (k - 0.4) / 0.6;
      g.globalAlpha = Math.min(1, sc * 1.4);
      g.save(); g.translate(p.x, p.y - k * 34); g.rotate(k * 3); g.scale(sc * 1.2, sc * 1.2);
      g.fillStyle = p.color;
      g.beginPath(); // ngôi sao 4 cánh
      for (let a = 0; a < 8; a++) { const r = a % 2 ? p.s * 0.28 : p.s; g.lineTo(Math.cos(a * 0.785) * r, Math.sin(a * 0.785) * r); }
      g.closePath(); g.fill(); g.restore();
    },
    dust(p, dt) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 3 * dt; p.vy *= 1 - 3 * dt;
      const k = p.t / p.life;
      g.globalAlpha = 0.5 * (1 - k);
      g.fillStyle = p.color;
      g.beginPath(); g.ellipse(p.x, p.y, p.s * (0.6 + k), p.s * (0.6 + k) * 0.6, 0, 0, 6.283); g.fill();
    },
    /** Tia lửa: vệt sáng kéo dài theo hướng bay, rơi dần */
    spark(p, dt) {
      p.vy += p.g * dt; p.vx *= 1 - p.drag * dt; p.vy *= 1 - p.drag * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const k = p.t / p.life;
      g.globalAlpha = k > 0.5 ? (1 - k) / 0.5 : 1;
      g.strokeStyle = p.color; g.lineWidth = p.s * (1 - k * 0.6); g.lineCap = 'round';
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05); g.stroke();
    },
    ring(p) {
      const k = p.t / p.life, e = 1 - (1 - k) * (1 - k);
      g.globalAlpha = 0.7 * (1 - k);
      g.strokeStyle = p.color; g.lineWidth = (p.w || 3) * (1 - k) + 1;
      g.beginPath(); g.ellipse(p.x, p.y, p.r * e, p.r * e * p.flat, 0, 0, 6.283); g.stroke();
    },
  };

  const GOLD = ['#f6e27a', '#d4a63a', '#fff4c7', '#c0392b', '#e8e1cf', '#2ecc71', '#b88a2a'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const center = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

  window.Particles = {
    /** Chùm tia lửa bắn ra từ (x, y). up: thiên về phía trên (va chạm trên bàn) */
    sparks(x, y, n = 24, o = {}) {
      if (reduced()) return;
      if (lite()) n = Math.ceil(n / 4);
      const colors = o.colors || ['#fff4c7', '#f6e27a', '#ffb347'];
      const sp = o.speed || 420;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd(-0.2, 0.2), v = sp * rnd(0.45, 1);
        add({ kind: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * (o.flat || 1) - (o.up || 0), g: o.gravity ?? 700, drag: o.drag ?? 1.6,
          s: rnd(2, 3.6), color: colors[i % colors.length], t: 0, life: rnd(0.45, 0.8) * (o.life || 1), delay: o.delay || 0 });
      }
    },
    /** Pháo hoa: vài chùm nổ lần lượt ở nửa trên màn hình */
    fireworks(count = 5) {
      if (reduced() || lite()) return;
      const W = window.innerWidth, H = window.innerHeight;
      const sets = [['#ffe58a', '#fff4c7'], ['#ff7a6b', '#ffd0c0'], ['#7be0a8', '#e2ffe9'], ['#8ec5ff', '#eaf4ff'], ['#ffb347', '#fff0c9']];
      for (let k = 0; k < count; k++) {
        this.sparks(W * rnd(0.15, 0.85), H * rnd(0.12, 0.42), 34, { speed: Math.min(520, W * 0.9), gravity: 260, drag: 2, life: 1.6, delay: 0.25 + k * 0.32, colors: sets[k % sets.length] });
      }
    },
    /** Pháo giấy bung từ (x, y) — tối đa 120 hạt (Nhẹ: 40). Không chỉ định chỗ → thêm 2 ụ pháo bắn chéo từ hai góc dưới */
    confetti(o = {}) {
      if (reduced()) return;
      const n = Math.min(o.count || 120, lite() ? 40 : 120);
      const x = o.x ?? window.innerWidth / 2, y = o.y ?? window.innerHeight * 0.45;
      const colors = o.colors || GOLD;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = rnd(220, 700);
        add({ kind: 'confetti', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 420, rot: rnd(0, 6), vr: rnd(-12, 12),
          flip: rnd(6, 14), wob: rnd(2, 5), s: rnd(7, 11), round: i % 5 === 0, color: colors[i % colors.length],
          t: 0, life: rnd(1.6, 3), delay: Math.random() * 0.12 });
      }
      if (o.x !== undefined || lite()) return;
      const W = window.innerWidth, H = window.innerHeight;
      for (let i = 0; i < 80; i++) {
        const left = i % 2 === 0, a = rnd(0.95, 1.4), sp = rnd(0.9, 1.7) * H;
        add({ kind: 'confetti', x: left ? -10 : W + 10, y: H * 0.95, vx: Math.cos(a) * sp * (left ? 1 : -1), vy: -Math.sin(a) * sp, rot: rnd(0, 6), vr: rnd(-14, 14),
          flip: rnd(6, 14), wob: rnd(2, 5), s: rnd(8, 13), round: i % 7 === 0, color: colors[i % colors.length], t: 0, life: rnd(2, 3.4), delay: 0.1 + Math.floor(i / 27) * 0.35 });
      }
    },
    /** Lấp lánh trong khung chữ nhật r */
    sparkle(r, n = 10, color = '#fff4c7') {
      if (reduced() || !r) return;
      if (lite()) n = Math.ceil(n / 3);
      for (let i = 0; i < n; i++) {
        add({ kind: 'sparkle', x: r.left + Math.random() * r.width, y: r.top + Math.random() * r.height, s: rnd(5, 9),
          color: i % 3 ? color : '#f6e27a', t: 0, life: rnd(0.7, 1.1), delay: Math.random() * 0.3 });
      }
    },
    /** Bụi nhỏ toả ra sát mặt bàn (lá đáp mạnh, nhà mọc lên) */
    dust(r, n = 8, color = 'rgba(240, 225, 190, 1)') {
      if (reduced() || !r || lite()) return;
      const c = center(r), y = r.top + r.height * 0.9;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        add({ kind: 'dust', x: c.x + Math.cos(a) * r.width * 0.3, y, vx: Math.cos(a) * rnd(40, 90), vy: Math.sin(a) * rnd(10, 25) - 10,
          s: rnd(4, 7), color, t: 0, life: rnd(0.45, 0.7), delay: 0 });
      }
    },
    /** Vòng sóng lan trên mặt nỉ (dẹt theo độ nghiêng bàn) */
    ring(r, o = {}) {
      if (reduced() || !r) return;
      const c = center(r);
      const rings = lite() ? 1 : (o.count || 2);
      for (let i = 0; i < rings; i++) {
        add({ kind: 'ring', x: c.x, y: c.y, r: o.radius || 160, w: o.width, flat: o.flat || 0.42, color: o.color || 'rgba(246, 226, 122, 1)',
          t: 0, life: 0.75, delay: i * 0.14 });
      }
    },
    get count() { return parts.length; },
  };
})();
