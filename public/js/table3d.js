// Bàn 3D cho Tiến Lên / Sâm Lốc: lá bài vẽ bằng Three.js (InstancedMesh, 1 draw call) + GSAP,
// phần còn lại (mặt bàn, ghế, nút, chữ) vẫn là DOM. File này nhỏ, luôn được tải: nó quyết định
// có bật 3D không, tải gói js/table3d-engine.js khi cần, và quay về bản DOM nếu có trục trặc.
//   Cài đặt (menu ☰ → 🎲 Bàn 3D): Tự động · Bật · Tắt   (localStorage 'vct-3d')
//   Tự động = bật khi máy có WebGL, không ở chế độ Nhẹ / giảm chuyển động, máy không quá yếu.
(function () {
  const KEY = 'vct-3d';
  const GAMES = { tienlen: 1, samloc: 1, phom: 1, poker: 1, xidach: 1 };
  const ENGINE_SRC = 'js/table3d-engine.js';
  const LABEL = { auto: 'Tự động', on: 'Bật', off: 'Tắt' };
  let pref = (() => { try { return localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; } })();
  let engine = null;
  let loading = null;
  let broken = false;   // không tải được / mất WebGL → dùng DOM tới khi tải lại trang
  let tooSlow = false;  // đã hạ hết mức chất lượng mà vẫn giật → tắt (chỉ khi đang Tự động)
  let host = null;
  let curRoot = null;
  let pendingHints = null;
  let ro = null;
  let glOk = null;
  let soft = false;     // WebGL giả lập bằng CPU (không có GPU): quá chậm cho 3D

  function webgl() {
    if (glOk !== null) return glOk;
    try {
      const c = document.createElement('canvas');
      const gl = window.WebGL2RenderingContext && c.getContext('webgl2');
      glOk = !!gl;
      const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      soft = !!ext && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      const lose = gl && gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); // trả ngữ cảnh thử lại cho máy
    } catch (e) { glOk = false; }
    return glOk;
  }

  /** Máy có nên chạy 3D không (theo cài đặt + khả năng máy). */
  function wanted() {
    if (broken || pref === 'off' || (window.Thu && Thu.flat) || !webgl()) return false;
    if (pref === 'on') return true;
    if (tooSlow) return false;
    const weak = soft || (navigator.deviceMemory && navigator.deviceMemory < 3) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
    // Chữ to tự dùng hiệu ứng Nhẹ nhưng vẫn giữ 3D; chỉ tắt khi người chơi chọn Nhẹ, máy đo được là chậm, hoặc giảm chuyển động
    return !weak && !(window.UI && (UI.qualityPref === 'lite' || UI.reducedMotion || (UI.qualityPref === 'auto' && UI.autoLite)));
  }

  function load() {
    if (window.Table3DEngine) return Promise.resolve(window.Table3DEngine);
    if (!loading) {
      loading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = ENGINE_SRC;
        s.async = true;
        s.onload = () => (window.Table3DEngine ? resolve(window.Table3DEngine) : reject(new Error('engine')));
        s.onerror = () => reject(new Error('Không tải được ' + ENGINE_SRC));
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  /** Lớp chứa canvas: con của #screen-game, đặt khít lên #game-root (cuộn theo trang). */
  function ensureHost(root) {
    if (!host) {
      host = document.createElement('div');
      host.className = 'g3d-host';
      host.setAttribute('aria-hidden', 'true');
    }
    const parent = root.parentElement;
    if (host.parentElement !== parent) parent.appendChild(host);
    place(root);
    if (!ro && window.ResizeObserver) {
      ro = new ResizeObserver(() => { if (curRoot && engine && curRoot.classList.contains('g3d')) { place(curRoot); engine.sync(curRoot, {}); } });
    }
    if (ro) { ro.disconnect(); ro.observe(root); }
    return host;
  }

  function place(root) {
    host.style.left = root.offsetLeft + 'px';
    host.style.top = root.offsetTop + 'px';
    host.style.width = root.offsetWidth + 'px';
    host.style.height = root.offsetHeight + 'px';
  }

  function slowFactor() { return window.UI && UI.big ? 1.18 : 1; }

  function onSlow(reason) {
    if (reason === 'lost') broken = true; else tooSlow = true;
    if (pref === 'on' && reason !== 'lost') return; // người dùng bật hẳn: giữ nguyên ở mức thấp nhất
    off();
    if (window.UI) UI.toast(reason === 'lost' ? 'Bàn 3D gặp lỗi đồ hoạ — đã chuyển về bàn thường.' : 'Máy hơi chậm — đã chuyển về bàn thường cho mượt (bật lại ở menu ☰).');
  }

  function bindHover(root) {
    if (root.__g3dHover) return;
    root.__g3dHover = true;
    root.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse' || !engine || !root.classList.contains('g3d')) return;
      const el = e.target.closest && e.target.closest('.my-panel .hand-fan [data-card]');
      engine.hover(el ? el.dataset.card : null);
    });
    root.addEventListener('pointerleave', () => { if (engine) engine.hover(null); });
  }

  function merge(a, b) {
    if (!a) return Object.assign({}, b);
    return { deal: a.deal || b.deal, clearTo: b.clearTo || a.clearTo, chop: a.chop || b.chop, flights: (a.flights || []).concat(b.flights || []) };
  }

  /**
   * Giao diện game gọi sau mỗi lần vẽ DOM. Trả về true nếu bàn 3D đang vẽ lá bài
   * (khi đó giao diện bỏ qua hiệu ứng lá bay bằng DOM).
   */
  function sync(root, hints) {
    const game = document.body.dataset.game;
    if (!GAMES[game] || !wanted() || (window.Thu && Thu.noCards)) { off(); return false; }
    curRoot = root;
    if (!engine) {
      pendingHints = merge(pendingHints, hints || {});
      load().then((E) => {
        if (engine || broken) return;
        try {
          engine = E.create(ensureHost(root), { onSlow, slow: slowFactor() });
        } catch (err) {
          broken = true;
          console.warn('Bàn 3D:', err);
          return;
        }
        const h = pendingHints; pendingHints = null;
        if (curRoot && wanted() && !(window.Thu && Thu.noCards) && GAMES[document.body.dataset.game]) apply(curRoot, h);
      }).catch((err) => { broken = true; console.warn('Bàn 3D:', err); });
      return false;
    }
    return apply(root, hints || {});
  }

  function apply(root, hints) {
    ensureHost(root);
    bindHover(root);
    engine.setSlow(slowFactor());
    let ok = false;
    try { ok = engine.sync(root, hints); } catch (err) { console.warn('Bàn 3D:', err); broken = true; }
    if (!ok) { off(); return false; }
    root.classList.add('g3d');
    host.classList.remove('hidden');
    return true;
  }

  /** Tắt lớp 3D (đổi game, rời bàn, đổi cài đặt): hiện lại lá bài DOM. */
  function off() {
    if (curRoot) curRoot.classList.remove('g3d');
    document.querySelectorAll('.game-root.g3d').forEach((r) => r.classList.remove('g3d'));
    if (host) host.classList.add('hidden');
    if (engine) engine.clear();
    curRoot = null;
  }

  function fx(name, arg) {
    if (engine && curRoot && curRoot.classList.contains('g3d')) engine.fx(name, arg);
  }

  function setPref(p) {
    pref = LABEL[p] ? p : 'auto';
    try { localStorage.setItem(KEY, pref); } catch (e) { /* */ }
    if (pref !== 'off') tooSlow = false;
    if (window.Chars3D) Chars3D.check();
  }

  // ---------- Xúc xắc 3D (Cá Ngựa, Cờ Tỷ Phú, Bầu Cua) ----------
  let dicer = null;
  let diceQueue = null;
  function preload() { if (wanted()) load().catch(() => {}); }
  /**
   * Lăn xúc xắc bằng WebGL. list: [{ el, value, faces?, mode, delay, duration }].
   * Trả về false (giao diện tự lăn bằng DOM) nếu 3D tắt hoặc gói 3D chưa tải xong.
   * Các lần gọi trong cùng một nhịp được gộp thành một lần lăn (2 viên Cờ Tỷ Phú).
   */
  function dice(list) {
    if (!wanted() || (window.Thu && Thu.noCards) || !list || !list.length) return false;
    if (!window.Table3DEngine) { preload(); return false; }
    try {
      if (!dicer) dicer = window.Table3DEngine.createDice({ lite: tooSlow, onLost: () => { broken = true; } });
    } catch (err) { broken = true; console.warn('Xúc xắc 3D:', err); return false; }
    if (!diceQueue) {
      diceQueue = [];
      Promise.resolve().then(() => { const q = diceQueue; diceQueue = null; try { dicer.roll(q); } catch (err) { console.warn('Xúc xắc 3D:', err); q.forEach((d) => { d.el.style.opacity = ''; }); } });
    }
    list.forEach((d) => { d.el.style.opacity = '0'; diceQueue.push(d); });
    return true;
  }

  window.Table3D = {
    sync, off, fx, setPref, wanted, supported: webgl, dice, preload, load,
    get pref() { return pref; },
    label() { return `🎲 Bàn 3D: ${LABEL[pref]}${pref === 'auto' ? ` (đang ${wanted() ? 'Bật' : 'Tắt'})` : ''}${!webgl() ? ' — máy không hỗ trợ' : ''}`; },
    active(root) { return !!(engine && root && root.classList.contains('g3d')); },
    debug() { return engine ? Object.assign({ tier: engine.tier() }, engine.debug()) : null; },
  };

  // ---------- Đồng hồ FPS để thử trên điện thoại thật: mở trang với ?fps ----------
  // Hiện FPS trung bình, FPS thấp nhất trong 5 giây gần nhất (lúc có animation là lúc đáng xem),
  // trạng thái Bàn 3D và bậc chất lượng. Chạm vào đồng hồ để xoá số thấp nhất.
  if (/[?&]fps\b/.test(location.search)) {
    const box = document.createElement('div');
    box.className = 'fps-meter';
    document.addEventListener('DOMContentLoaded', () => document.body.appendChild(box));
    let frames = 0; let last = performance.now(); let prev = last; let worst = []; let fps = 0;
    box.onclick = () => { worst = []; };
    let n0 = 0; // nhân vật: số lần vẽ mỗi giây, mức vẽ (-1 = phát lại khung quay sẵn), độ trễ của chip (ms), số khung hỏng đã bỏ, số chương trình đổ màu
    const nv = () => { const d = window.Chars3D && Chars3D.debug(); if (!d) return ''; const v = d.shots - n0; n0 = d.shots; return ` · NV ${v * 2}/s mức ${d.live} trễ ${d.lag} bỏ ${d.bad} ct ${d.programs}`; };
    const loop = (now) => {
      frames++;
      worst.push([now, 1000 / Math.max(1, now - prev)]);
      prev = now;
      if (now - last >= 500) {
        fps = Math.round((frames * 1000) / (now - last));
        frames = 0; last = now;
        worst = worst.filter((w) => now - w[0] < 5000);
        // FPS thấp nhất = trung bình 10% khung chậm nhất (bỏ qua một khung lẻ do tab chuyển)
        const sorted = worst.map((w) => w[1]).sort((x, y) => x - y);
        const low = sorted.length ? Math.round(sorted.slice(0, Math.max(1, Math.floor(sorted.length / 10))).reduce((a, b) => a + b, 0) / Math.max(1, Math.floor(sorted.length / 10))) : 0;
        const on = document.querySelector('.game-root.g3d') ? 'bài 3D' : dicer ? 'xúc xắc 3D' : wanted() ? '3D sẵn sàng' : '3D tắt';
        box.textContent = `${fps} FPS · thấp ${low} · ${on}${engine ? ' · ' + engine.tier() : ''}${nv()}`;
        box.classList.toggle('bad', low < 24);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
})();
