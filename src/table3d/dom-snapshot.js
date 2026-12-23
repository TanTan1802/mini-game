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

/**
 * @param root  #game-root (có .ct-wrap của Tiến Lên / Sâm Lốc)
 * @returns {null | {W, H, table, hand, anchors, items, myTurn, hasPlay}}
 */
export function readSnapshot(root) {
  const wrap = root.querySelector('.ct-wrap');
  const felt = root.querySelector('.ct-felt');
  if (!wrap || !felt) return null;
  const o = root.getBoundingClientRect();
  const cache = new Map();
  const fr = felt.getBoundingClientRect();
  const tiltDeg = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--table-tilt')) || 0;
  const lite = document.body.classList.contains('lite');
  const snap = {
    W: o.width,
    H: o.height,
    table: { ...center(fr, o), w: fr.width, h: fr.height, tiltDeg: lite ? 0 : tiltDeg },
    hand: null,
    anchors: {},
    items: [],
    myTurn: !!root.querySelector('.my-panel.active'),
    hasPlay: !!root.querySelector('.pile-cur'),
  };
  const handEl = root.querySelector('#tl-hand');
  if (handEl) {
    const hr = handEl.getBoundingClientRect();
    snap.hand = { ...center(hr, o), w: hr.width, h: hr.height };
  }
  for (const a of root.querySelectorAll('[data-anchor]')) {
    const id = a.dataset.anchor;
    const target = id.startsWith('seat-') ? a.querySelector('.seat-av') || a : a;
    snap.anchors[id] = center(target.getBoundingClientRect(), o);
  }
  const zoneCount = {};
  const cards = root.querySelectorAll('.ct-table .playing-card, #tl-hand .playing-card');
  for (const el of cards) {
    if (el.closest('.deck')) continue;
    const zone = el.closest('#tl-hand') ? 'hand'
      : el.closest('.pile-cur') ? 'pile'
      : el.closest('.pile-old') ? 'old'
      : el.closest('.seat-cards.reveal') ? 'reveal'
      : el.closest('.seat-cards') ? 'seat' : 'table';
    const seatEl = el.closest('[data-anchor^="seat-"]');
    const seat = seatEl ? seatEl.dataset.anchor : null;
    const card = el.classList.contains('back') ? null : el.dataset.card || null;
    const zk = zone + '|' + (seat || '');
    const order = (zoneCount[zk] = (zoneCount[zk] || 0) + 1) - 1;
    const key = card || `B:${seat || zone}:${el.dataset.key || order}`;
    const r = el.getBoundingClientRect();
    snap.items.push({
      key, card, zone, seat, order,
      ...center(r, o),
      w: el.offsetWidth,
      h: el.offsetHeight,
      rot: totalAngle(el, wrap, cache),
      selected: el.classList.contains('selected'),
      highlight: el.classList.contains('highlight'),
      unplayable: el.classList.contains('unplayable'),
      from: el.dataset.flipFrom || null,
      delay: Number(el.dataset.flipDelay || 0),
    });
  }
  return snap;
}
