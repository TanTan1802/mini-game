// Bộ lập kế hoạch animation (thuần logic — không đụng DOM/WebGL, test được trong Node).
// So sánh các lá đang vẽ (prev: Map key → {zone}) với ảnh chụp DOM mới (items) và gợi ý của
// giao diện game (hints) → danh sách thao tác cho CardAnimationController.
//
// Vùng (zone): 'hand' tay mình · 'seat' lưng bài trước ghế · 'table' khác
//   Tiến Lên / Sâm Lốc: 'pile' bộ vừa đánh · 'old' bộ bị chặn · 'reveal' bài đối thủ lật ngửa khi hết ván
//   Phỏm: 'stock' nọc · 'pond' bài đánh trước mặt · 'meld' phỏm đã hạ · 'eaten' lá đối thủ đã ăn
//   Poker: 'board' bài chung (lật từng lá từ bộ bài)
// Thao tác (type):
//   gather  — ván mới: lá cũ thu về giữa bàn rồi biến mất
//   deal    — chia bài: từ bộ bài giữa bàn bay tới tay / ghế (delay theo vòng chia)
//   play    — đánh bài: từ tay mình (from = null) hoặc từ ghế đối thủ (from = 'seat-…', lá úp lật lên)
//   draw    — bốc bài: lá mới trên tay bay úp từ nọc rồi lật lên
//   toss    — lá đổi vùng ngoài tay (ăn bài: bài đánh → tay / ghế người ăn; gửi bài sang phỏm khác…)
//   reveal  — bài đối thủ lật ngửa tại ghế (hết ván, hạ phỏm, lá đã ăn)
//   appear  — lá mới không rõ nguồn (vd. vừa bật chế độ 3D): hiện lên tại chỗ
//   move    — lá đổi chỗ / đổi vùng (xếp lại tay, bộ cũ bị đẩy sang bên…)
//   clear   — dọn bàn: lá giữa bàn thu về phía người thắng vòng (to = 'seat-…')
//   remove  — lá biến mất (thu nhỏ tại chỗ)

/** Thời gian (ms) giữa hai lá liên tiếp khi chia. */
export const DEAL_STEP = 62;
/** Khoảng trễ lớn nhất khi chia (không bắt người chơi chờ quá lâu với bài nhiều lá). */
export const DEAL_MAX = 1500;

/** Lá mới xuất hiện ở các vùng này = bài của đối thủ được lật ngửa tại chỗ. */
const REVEAL = { reveal: 1, meld: 1, eaten: 1 };
/** Đổi giữa các vùng này chỉ là trượt nhẹ (bộ vừa đánh bị đẩy sang "bộ cũ"). */
const SLIDE = { pile: 1, old: 1 };
/** Bài chung Poker: các lá mới của cùng một lượt (flop 3 lá) lật cách nhau. */
export const BOARD_STEP = 220;

export function plan(prev, items, hints = {}) {
  const ops = [];
  let known = prev;
  if (hints.deal) {
    for (const key of prev.keys()) ops.push({ type: 'gather', key });
    known = new Map();
  }
  // Thứ tự chia: chia vòng — vòng r, mỗi người một lá (mình trước, rồi các ghế theo thứ tự xuất hiện)
  const seats = [];
  for (const it of items) if (it.zone === 'seat' && it.seat && !seats.includes(it.seat)) seats.push(it.seat);
  const nSeats = seats.length + 1;
  const seen = new Set();
  let boardK = 0;
  for (const it of items) {
    seen.add(it.key);
    const p = known.get(it.key);
    if (!p) {
      if (hints.deal && (it.zone === 'hand' || it.zone === 'seat')) {
        const k = it.zone === 'hand' ? 0 : seats.indexOf(it.seat) + 1;
        ops.push({ type: 'deal', key: it.key, delay: Math.min(DEAL_MAX, (it.order * nSeats + k) * DEAL_STEP) });
      } else if ((it.zone === 'pile' || it.zone === 'pond') && it.from) {
        ops.push({ type: 'play', key: it.key, from: it.from, delay: it.delay || 0 });
      } else if (it.zone === 'hand') {
        ops.push({ type: 'draw', key: it.key, from: 'stock', delay: 0 });
      } else if (it.zone === 'seat') {
        // lưng bài mới trước ghế (rút bài — Xì Dách): bay từ bộ bài
        ops.push({ type: 'draw', key: it.key, from: 'deck', delay: 0 });
      } else if (it.zone === 'board') {
        ops.push({ type: 'draw', key: it.key, from: 'deck', delay: boardK++ * BOARD_STEP });
      } else if (REVEAL[it.zone]) {
        ops.push({ type: 'reveal', key: it.key, from: it.seat || null, delay: (it.order || 0) * 55 });
      } else {
        ops.push({ type: 'appear', key: it.key });
      }
    } else if (p.zone === 'hand' && it.zone !== 'hand') {
      ops.push({ type: 'play', key: it.key, from: null, delay: it.delay || 0 });
    } else if (p.zone !== it.zone && !(SLIDE[p.zone] && SLIDE[it.zone])) {
      ops.push({ type: 'toss', key: it.key, toHand: it.zone === 'hand', delay: (it.order || 0) * 40 });
    } else {
      ops.push({ type: 'move', key: it.key, zoneChanged: p.zone !== it.zone });
    }
  }
  if (!hints.deal) {
    let k = 0;
    for (const [key, p] of prev) {
      if (seen.has(key)) continue;
      if (hints.clearTo && (p.zone === 'pile' || p.zone === 'old')) ops.push({ type: 'clear', key, to: hints.clearTo, delay: k++ * 35 });
      else ops.push({ type: 'remove', key });
    }
  }
  return ops;
}
