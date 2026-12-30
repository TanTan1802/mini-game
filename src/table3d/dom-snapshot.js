// Đọc "ảnh chụp" bàn chơi từ DOM: lá nào đang ở đâu, xoay bao nhiêu, đang chọn / mờ / sáng…
// DOM vẫn là nguồn sự thật (bố cục, chạm chọn bài, đọc màn hình, hướng dẫn chơi đều giữ nguyên);
// lớp 3D chỉ vẽ lá bài theo đúng vị trí đó và tạo chuyển động giữa hai ảnh chụp.

/** Góc xoay 2D (độ) của một phần tử theo transform đã tính (matrix / matrix3d). */
function angleOf(el, cache) {
  if (cache.has(el)) return cache.get(el);
  let a = 0;
  const t = getComputedStyle(el).transform;
  if (t && t !== 'none') {
    const m = t.match(/matrix(3d)?\(([^)]+)\)/);
    if (m) {
      const v = m[2].split(',').map(Number);
      a = (Math.atan2(v[1], v[0]) * 180) / Math.PI;
    }
  }
  cache.set(el, a);
  return a;
}

/** Tổng góc xoay của phần tử và các phần tử cha (tới `stop`). */
function totalAngle(el, stop, cache) {
  let a = 0;
  for (let n = el; n && n !== stop; n = n.parentElement) a += angleOf(n, cache);
  return a;
}

const center = (r, o) => ({ x: r.left + r.width / 2 - o.left, y: r.top + r.height / 2 - o.top });

/** Vùng của lá theo phần tử cha gần nhất (thứ tự quan trọng: vùng hẹp trước). */
const ZONES = [
  ['.my-panel, .xd-me', 'hand'],       // bài trên tay mình (.hand-fan, 2 lá tẩy Poker .hole, Xì Dách .xd-me)
  // Xì Dách: bài người khác / nhà cái — úp là 'seat', ngửa là 'reveal' (tách bên dưới)
  ['.xd-seat, .xd-dcards', 'xd'],
  // Poker
  ['.pk-board', 'board'],
  // Tiến Lên / Sâm Lốc
  ['.pile-cur', 'pile'],
  ['.pile-old', 'old'],
  ['.seat-cards.reveal', 'reveal'],
  // Phỏm
  ['.ph-stock', 'stock'],
  ['.ph-row.disc', 'pond'],
  ['.ph-melds', 'meld'],
  ['.ph-eaten', 'eaten'],
  // chung
  ['.seat-cards', 'seat'],
];

/** "#f2c94c" / "rgb(…)" → [r, g, b] 0..1 (tuyến tính, cho shader). */
function rgbOf(str) {
  if (!str) return null;
  str = str.trim();
  let r, g, b;
  const hex = str.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    r = n >> 16; g = (n >> 8) & 255; b = n & 255;
  } else {
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    [r, g, b] = m[1].split(',').map(Number);
  }
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return [lin(r), lin(g), lin(b)];
}

/**
 * @param root  #game-root (bàn bài có .ct-wrap + .ct-felt: Tiến Lên, Sâm Lốc, Phỏm)
 * @returns {null | {W, H, table, hand, anchors, items, myTurn, hasPlay}}
 */
export function readSnapshot(root) {
  const wrap = root.querySelector('.ct-wrap, .xd-layout');
  const felt = root.querySelector('.ct-felt, .xd-felt');
  if (!wrap || !felt) return null;
  const flat = felt.hasAttribute('data-g3d-flat'); // bàn phẳng (không nghiêng như bàn oval)
  const o = root.getBoundingClientRect();
  const cache = new Map();
  const tints = new Map();
  const fr = felt.getBoundingClientRect();
  const tiltDeg = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--table-tilt')) || 0;
  const lite = document.body.classList.contains('lite');
  const snap = {
    W: o.width,
    H: o.height,
    table: { ...center(fr, o), w: fr.width, h: fr.height, tiltDeg: lite || flat ? 0 : tiltDeg, flat },
    hand: null,
    anchors: {},
    items: [],
    myTurn: !!root.querySelector('.my-panel.active'),
    hasPlay: (!!root.querySelector('.pile-cur')) && !root.querySelector('.hand-fan.no-play'),
  };
  const handEl = root.querySelector('.my-panel .hand-fan, .my-panel .hole, .xd-me .xd-hand');
  if (handEl) {
    const hr = handEl.getBoundingClientRect();
    snap.hand = { ...center(hr, o), w: hr.width, h: hr.height };
  }
  for (const a of root.querySelectorAll('[data-anchor]')) {
    const id = a.dataset.anchor;
    const target = id.startsWith('seat-') ? a.querySelector('.seat-av') || a : a;
    snap.anchors[id] = center(target.getBoundingClientRect(), o);
  }
  const stockCan = !!root.querySelector('.ph-stock.can');
  const zoneCount = {};
  const cards = root.querySelectorAll('.ct-table .playing-card, .my-panel .hand-fan .playing-card, .my-panel .hole .playing-card, .xd-hand .playing-card');
  for (const el of cards) {
    if (el.closest('.deck')) continue;
    let zone = 'table';
    let zoneEl = null;
    for (const [sel, z] of ZONES) { zoneEl = el.closest(sel); if (zoneEl) { zone = z; break; } }
    // chủ của lá: ghế chứa lá, hoặc chồng bài đánh / phỏm của người đó (data-key="pond-<id>")
    const seatEl = el.closest('[data-anchor^="seat-"]');
    const pondEl = !seatEl && el.closest('[data-key^="pond-"]');
    const seat = seatEl ? seatEl.dataset.anchor : pondEl ? 'seat-' + pondEl.dataset.key.slice(5) : null;
    const card = el.classList.contains('back') ? null : el.dataset.card || null;
    if (zone === 'xd') zone = card ? 'reveal' : 'seat';
    const zk = zone + '|' + (seat || '');
    const order = (zoneCount[zk] = (zoneCount[zk] || 0) + 1) - 1;
    const key = card || `B:${seat || zone}:${el.dataset.key || order}`;
    // màu viền nhóm phỏm (biến CSS --mc trên lá hoặc hàng chứa lá)
    const gEl = el.matches('.g0,.g1,.g2,.g3') ? el : el.closest('.ph-row.meld');
    let tint = null;
    if (gEl) {
      if (!tints.has(gEl)) tints.set(gEl, rgbOf(getComputedStyle(gEl).getPropertyValue('--mc')));
      tint = tints.get(gEl);
    }
    const r = el.getBoundingClientRect();
    snap.items.push({
      key, card, zone, seat, order,
      ...center(r, o),
      w: el.offsetWidth,
      h: el.offsetHeight,
      rot: totalAngle(el, wrap, cache),
      selected: el.classList.contains('selected'),
      highlight: el.classList.contains('highlight') || (zone === 'stock' && stockCan && !el.nextElementSibling?.classList.contains('playing-card')),
      unplayable: el.classList.contains('unplayable') || !!el.closest('.seat.folded'),
      eaten: el.classList.contains('ph-ate') || zone === 'eaten',
      tint,
      from: el.dataset.flipFrom || null,
      delay: Number(el.dataset.flipDelay || 0),
    });
  }
  return snap;
}
