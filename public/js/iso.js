// Bàn cờ 3D nhìn chéo (isometric) dùng chung cho Cờ Tỷ Phú và Cá Ngựa:
//  - Mặt bàn xoay 45° rồi nghiêng, có đế dày; các vật "đứng" (quân cờ, nhà, cây…) luôn quay mặt về người xem.
//  - Phong cảnh quanh bàn đổi theo mùa: Noel (tuyết), Tết (mai đào, đèn lồng), Trung thu (đèn, trăng), ngày thường (nhiệt đới).
//  - Nút phóng to / thu nhỏ / đổi góc nhìn (chéo ↔ thẳng), nhớ theo từng game.
// Thử giao diện mùa khác: ?theme=noel | tet | trungthu | summer
(function () {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };

  function theme() {
    const q = new URLSearchParams(location.search).get('theme');
    if (['noel', 'tet', 'trungthu', 'summer'].includes(q)) return q;
    const s = window.Season && Season.current();
    if (s === 'tet' || s === 'trungthu') return s;
    const d = new Date();
    if (d.getMonth() === 11 && d.getDate() <= 27) return 'noel';
    return 'summer';
  }

  // Vật trang trí theo mùa: [emoji, cỡ (em)]
  const DECOR = {
    noel: { big: ['🎄', '⛄', '🎅', '🦌', '🎁', '🛷'], small: ['🎁', '🌲', '⛄', '🍬', '🎄', '❄️'], center: '🎄', ring: ['🎁', '🔔', '🕯️', '🎁'], label: 'Giáng sinh an lành' },
    tet: { big: ['🌸', '🏮', '🧧', '🌼', '🎋', '🐉'], small: ['🌼', '🌸', '🧧', '🍊', '🏮', '🎆'], center: '🌸', ring: ['🧧', '🍊', '🏮', '🍉'], label: 'Chúc mừng năm mới' },
    trungthu: { big: ['🏮', '🌕', '🐇', '🥮', '🏮', '🎑'], small: ['🥮', '🏮', '🌾', '🐇', '⭐', '🏮'], center: '🏮', ring: ['🥮', '🍵', '🥮', '⭐'], label: 'Trung thu đoàn viên' },
    summer: { big: ['🌴', '🏝️', '🌳', '⛱️', '🌴', '🗼'], small: ['🌳', '🌴', '🌺', '🌲', '⛵', '🌻'], center: '⛲', ring: ['🌺', '🌼', '🌷', '🌻'], label: '' },
  };

  /** Vật đứng quay mặt về người xem (billboard). */
  const bill = (ch, cls = '', style = '') => `<span class="iso-bill ${cls}" style="${style}">${ch}</span>`;

  /**
   * Phong cảnh trên viền đất quanh bàn: rải vật trang trí đều 4 cạnh.
   * Toạ độ theo % của khung bàn (gồm cả viền đất).
   */
  function rimDecor(th, rim) {
    const D = DECOR[th];
    const out = [];
    const r = rim / 2; // giữa dải viền
    const spots = [
      [r, 8, 'b'], [r, 30, 's'], [r, 52, 's'], [r, 76, 'b'], [r, 94, 's'],
      [100 - r, 12, 's'], [100 - r, 34, 'b'], [100 - r, 58, 's'], [100 - r, 82, 'b'],
      [24, r, 'b'], [46, r, 's'], [70, r, 's'], [90, r, 'b'],
      [18, 100 - r, 's'], [40, 100 - r, 'b'], [64, 100 - r, 's'], [86, 100 - r, 's'],
    ];
    spots.forEach(([x, y, k], i) => {
      const list = k === 'b' ? D.big : D.small;
      out.push(bill(list[i % list.length], `rim ${k === 'b' ? 'big' : ''}`, `left:${x}%;top:${y}%`));
    });
    return `<div class="iso-rim" aria-hidden="true">${out.join('')}</div>`;
  }

  /** Cụm trang trí giữa bàn (cây thông / cây mai / đèn lồng / đài phun nước) + vòng quà xung quanh. */
  function centerDecor(th) {
    const D = DECOR[th];
    const ring = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ring.push(bill(D.ring[k % D.ring.length], 'ring', `left:${50 + Math.cos(a) * 30}%;top:${50 + Math.sin(a) * 30}%`));
    }
    return `<div class="iso-center-decor" aria-hidden="true"><div class="iso-plaza"></div>${ring.join('')}${bill(D.center, 'hero')}</div>`;
  }

  /** Tuyết rơi / cánh hoa bay (chỉ là vài hạt CSS, không chạy ở chế độ Nhẹ). */
  function fallHTML(th) {
    const ch = { noel: '❄', tet: '🌸', trungthu: '✦', summer: '' }[th];
    if (!ch) return '';
    let s = '';
    for (let k = 0; k < 14; k++) s += `<i style="left:${(k * 7.3 + 3) % 100}%;--d:${(k * 0.83) % 7}s;--t:${7 + (k % 5)}s">${ch}</i>`;
    return `<div class="iso-fall" aria-hidden="true">${s}</div>`;
  }

  // ---------- Góc nhìn + phóng to (nhớ theo từng game) ----------
  const ZOOMS = [1, 1.25, 1.55, 1.9];
  function view(game) { return store.get(`vct-view-${game}`) === 'flat' ? 'flat' : 'iso'; }
  function zoom(game) { const z = Number(store.get(`vct-zoom-${game}`)); return ZOOMS.includes(z) ? z : 1; }
  function controlsHTML(game) {
    const v = view(game);
    const z = zoom(game);
    return `<div class="iso-ctl" data-key="iso-ctl">
      <button class="iso-btn" data-iso="in" aria-label="Phóng to" ${z >= ZOOMS[ZOOMS.length - 1] ? 'disabled' : ''}>＋</button>
      <button class="iso-btn" data-iso="out" aria-label="Thu nhỏ" ${z <= 1 ? 'disabled' : ''}>－</button>
      <button class="iso-btn" data-iso="view" aria-label="Đổi góc nhìn" title="${v === 'iso' ? 'Nhìn thẳng từ trên xuống' : 'Nhìn chéo 3D'}">${v === 'iso' ? '⬛' : '🧊'}</button>
    </div>`;
  }
  /** Gắn sự kiện cho nút; rerender() vẽ lại bàn. Phóng to thì cuộn tới giữa bàn. */
  function bind(root, game, rerender) {
    root.querySelectorAll('[data-iso]').forEach((b) => (b.onclick = () => {
      const t = b.dataset.iso;
      const i = ZOOMS.indexOf(zoom(game));
      if (t === 'in') store.set(`vct-zoom-${game}`, ZOOMS[Math.min(ZOOMS.length - 1, i + 1)]);
      if (t === 'out') store.set(`vct-zoom-${game}`, ZOOMS[Math.max(0, i - 1)]);
      if (t === 'view') store.set(`vct-view-${game}`, view(game) === 'iso' ? 'flat' : 'iso');
      rerender();
      const sc = root.querySelector('.iso-scroll');
      if (sc) requestAnimationFrame(() => { sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2; sc.scrollTop = (sc.scrollHeight - sc.clientHeight) / 2; });
    }));
  }
  /** Lớp CSS cho khung bàn: góc nhìn, mùa, mức phóng to. */
  function stageAttrs(game) {
    // Chữ to (ông bà) hoặc tự chọn hiệu ứng "Nhẹ" → nhìn thẳng cho dễ đọc; máy yếu tự chuyển Nhẹ vẫn giữ góc chéo (bàn tĩnh, không tốn mấy)
    const v = UI.big || UI.qualityPref === 'lite' ? 'flat' : view(game);
    return { cls: `iso-${v} theme-${theme()}`, style: `--zoom:${zoom(game)}` };
  }

  window.ISO = { theme, DECOR, bill, rimDecor, centerDecor, fallHTML, controlsHTML, bind, stageAttrs, view, zoom };
})();
