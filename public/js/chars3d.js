// Nhân vật 3D: bật/tắt lớp nhân vật dựng bằng Three.js (src/table3d/chars.js, nằm trong gói table3d-engine.js).
// Cùng điều kiện với Bàn 3D (menu ☰ → 🎲 Bàn 3D, chế độ Nhẹ, WebGL). Tắt hoặc trục trặc → quay về nhân vật SVG.
(function () {
  let stage = null;
  let broken = false;
  let loading = false;

  function wanted() { return !broken && !!window.Table3D && Table3D.wanted(); }

  /** Đổi mọi nhân vật đang có trên trang giữa bản phẳng và bản 3D */
  function swap(on) {
    Avatar.use3d = on;
    document.documentElement.classList.toggle('c3d-on', on);
    if (on) document.querySelectorAll('svg.avatar-svg[data-key^="av"]').forEach((el) => {
      const key = el.getAttribute('data-key').slice(2);
      const tag = Avatar.tag3d(key);
      if (!tag) return;
      const t = document.createElement('template'); t.innerHTML = tag;
      el.replaceWith(t.content.firstElementChild);
    });
    else document.querySelectorAll('.c3d').forEach((el) => { const n = Avatar.node(el.dataset.av3); if (n) el.replaceWith(n); });
  }

  function off() {
    if (!stage && !Avatar.use3d) return;
    const s = stage; stage = null;
    swap(false);
    if (s) s.stop();
  }

  function check() {
    if (!wanted()) { off(); return; }
    if (stage || loading) return;
    loading = true;
    Table3D.load().then((E) => {
      loading = false;
      if (stage || !wanted()) return;
      stage = E.createChars({ Avatar, onEmote, onLost: () => { broken = true; off(); } });
      swap(true);
    }).catch((err) => { loading = false; broken = true; console.warn('Nhân vật 3D:', err); off(); });
  }

  /** Nhân vật vừa đổi cảm xúc trong ván: thêm hạt lấp lánh quanh ghế */
  function onEmote(el, emo) {
    if (!el.closest('.seat-av, .pill-av, .cn-av') || !window.Particles || document.body.classList.contains('lite')) return;
    if (emo !== 'happy' && emo !== 'smug') return;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return;
    Particles.sparks(r.left + r.width / 2, r.top + r.height * 0.4, emo === 'happy' ? 20 : 10, { speed: 260, up: 60 });
    Particles.sparkle(r, 8);
  }

  window.Chars3D = { check, get stage() { return stage; }, get on() { return !!stage; }, debug() { return stage ? stage.debug() : null; } };
  // Chờ UI đo xong tốc độ máy (UI.detectQuality ~3 giây đầu) rồi mới nạp; đổi chế độ Nhẹ/Đẹp thì xét lại
  window.addEventListener('load', () => {
    setTimeout(check, /[?&]c3d\b/.test(location.search) ? 0 : 3000);
    new MutationObserver(() => { if (stage || Avatar.use3d || window.Table3DEngine) check(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  });
})();
