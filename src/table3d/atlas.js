// Texture Atlas: vẽ 52 lá + lưng bài lên MỘT canvas (13 cột × 5 hàng) bằng Canvas 2D,
// theo đúng kiểu lá bài DOM hiện có (giấy kem, chữ Playfair, chất ♠♣♦♥). Không cần file ảnh.
//   hàng 0..3: ♠ ♣ ♦ ♥ ; cột: A 2 3 … 10 J Q K
//   hàng 4: cột 0 = lưng bài · cột 1 = huy hiệu "ĂN" (Phỏm: lá đã ăn)
export const COLS = 13;
export const ROWS = 5;
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const SUITS = ['S', 'C', 'D', 'H'];
export const BACK = 52;
export const BADGE_EAT = 53;
/** Ô huy hiệu hiện trên lá: rộng / cao theo tỉ lệ thật trên lá (xem shader). */
export const BADGE_ASPECT = 1.86;
const SYM = { S: '♠', C: '♣', D: '♦', H: '♥' };
const TEXT = '\uFE0E'; // ép ký tự chất hiện dạng chữ (không thành emoji màu trên Android)

/** Vị trí trong atlas của lá "10H", "AS"… ; null/không hợp lệ → lưng bài. */
export function atlasIndex(card) {
  if (!card || typeof card !== 'string') return BACK;
  const r = RANKS.indexOf(card.slice(0, -1));
  const s = SUITS.indexOf(card.slice(-1));
  return r < 0 || s < 0 ? BACK : s * COLS + r;
}

/** Ô (cột, hàng) của một chỉ số atlas — khớp với shader (hàng 0 ở TRÊN cùng ảnh). */
export function cellOf(index) {
  return { col: index % COLS, row: Math.floor(index / COLS) };
}

/**
 * Vẽ atlas. cell = chiều rộng một lá (px); cao = 1.4 × rộng.
 * Trả về canvas (kích thước COLS*cell × ROWS*cell*1.4).
 */
export function drawAtlas(cell = 150, doc = document) {
  const W = Math.round(cell);
  const H = Math.round(cell * 1.4);
  const cv = doc.createElement('canvas');
  cv.width = W * COLS;
  cv.height = H * ROWS;
  const g = cv.getContext('2d');
  const serif = '"Playfair Display", Georgia, "Times New Roman", serif';
  for (let s = 0; s < 4; s++) {
    for (let r = 0; r < 13; r++) drawFace(g, r * W, s * H, W, H, RANKS[r], SUITS[s], serif);
  }
  drawBack(g, 0, 4 * H, W, H, serif);
  drawBadge(g, W, 4 * H, W, H);
  return cv;
}

function paper(g, x, y, w, h) {
  const grd = g.createRadialGradient(x + w * 0.28, y + h * 0.18, 0, x + w * 0.28, y + h * 0.18, Math.hypot(w, h) * 0.85);
  grd.addColorStop(0, '#fffdf7');
  grd.addColorStop(0.55, '#f6eedb');
  grd.addColorStop(1, '#e9dcbc');
  g.fillStyle = grd;
  g.fillRect(x, y, w, h);
  // viền mảnh (mép giấy) — hình lá được bo góc bằng hình học, nên chỉ cần viền chữ nhật hơi lùi vào
  g.strokeStyle = 'rgba(60, 40, 10, .32)';
  g.lineWidth = Math.max(1, w * 0.012);
  roundRect(g, x + w * 0.012, y + w * 0.012, w - w * 0.024, h - w * 0.024, w * 0.09);
  g.stroke();
}

function drawFace(g, x, y, w, h, rank, suit, serif) {
  paper(g, x, y, w, h);
  const red = suit === 'H' || suit === 'D';
  const col = red ? '#b3172f' : '#15171c';
  const sym = SYM[suit] + TEXT;
  g.save();
  g.fillStyle = col;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  // Góc trên-trái và dưới-phải (xoay 180°)
  const corner = () => {
    const cx = x + w * 0.17;
    g.font = `800 ${Math.round(w * 0.3)}px ${serif}`;
    g.fillText(rank, cx, y + h * 0.04 + w * 0.29);
    g.font = `${Math.round(w * 0.22)}px ${serif}`;
    g.fillText(sym, cx, y + h * 0.04 + w * 0.29 + w * 0.22);
  };
  corner();
  g.save();
  g.translate(x + w / 2, y + h / 2);
  g.rotate(Math.PI);
  g.translate(-(x + w / 2), -(y + h / 2));
  corner();
  g.restore();
  // Giữa lá
  g.textBaseline = 'middle';
  if (['J', 'Q', 'K'].includes(rank)) {
    // khung hình mặt người (đơn giản: viền màu + chữ lớn) giống lá DOM
    g.strokeStyle = red ? 'rgba(179, 23, 47, .45)' : 'rgba(21, 23, 28, .4)';
    g.lineWidth = Math.max(1, w * 0.02);
    roundRect(g, x + w * 0.26, y + h * 0.2, w * 0.48, h * 0.6, w * 0.06);
    g.stroke();
    g.font = `800 ${Math.round(w * 0.42)}px ${serif}`;
    g.fillText(rank, x + w / 2, y + h * 0.45);
    g.font = `${Math.round(w * 0.24)}px ${serif}`;
    g.fillText(sym, x + w / 2, y + h * 0.66);
  } else if (rank === 'A') {
    // bóng chữ tự vẽ (lớp mờ lệch xuống) — không dùng shadowColor: chép canvas có bóng lên texture
    // WebGL bị lỗi trên một số trình vẽ (ô lá Át bị lẫn)
    g.font = `${Math.round(w * 0.82)}px ${serif}`;
    g.fillStyle = 'rgba(0,0,0,.12)';
    g.fillText(sym, x + w / 2 + w * 0.008, y + h * 0.54 + w * 0.016);
    g.fillStyle = col;
    g.fillText(sym, x + w / 2, y + h * 0.54);
  } else {
    g.font = `${Math.round(w * 0.58)}px ${serif}`;
    g.fillText(sym, x + w / 2, y + h * 0.54);
  }
  g.restore();
  gloss(g, x, y, w, h);
}

/** Dải bóng chéo theo hướng đèn (giống .pc-front::after) */
function gloss(g, x, y, w, h) {
  const lg = g.createLinearGradient(x, y, x + w, y + h);
  lg.addColorStop(0, 'rgba(255,255,255,.42)');
  lg.addColorStop(0.3, 'rgba(255,255,255,0)');
  lg.addColorStop(0.75, 'rgba(255,255,255,0)');
  lg.addColorStop(1, 'rgba(255,255,255,.1)');
  g.fillStyle = lg;
  g.fillRect(x, y, w, h);
}

function drawBack(g, x, y, w, h, serif) {
  g.save();
  const grd = g.createRadialGradient(x + w * 0.4, y + h * 0.35, 0, x + w * 0.4, y + h * 0.35, Math.hypot(w, h) * 0.7);
  grd.addColorStop(0, '#b8243b');
  grd.addColorStop(1, '#5e0f1b');
  g.fillStyle = grd;
  g.fillRect(x, y, w, h);
  // vân đan chéo vàng
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.strokeStyle = 'rgba(246, 226, 122, .22)';
  g.lineWidth = Math.max(1, w * 0.03);
  const step = w * 0.14;
  for (let k = -h; k < w + h; k += step) {
    g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + k + h, y + h); g.stroke();
    g.beginPath(); g.moveTo(x + k, y + h); g.lineTo(x + k + h, y); g.stroke();
  }
  // viền ngà + chỉ vàng
  const b = w * 0.05;
  g.strokeStyle = '#f4ecd8';
  g.lineWidth = b;
  roundRect(g, x + b / 2, y + b / 2, w - b, h - b, w * 0.08);
  g.stroke();
  g.strokeStyle = '#d4af37';
  g.lineWidth = Math.max(1, w * 0.016);
  roundRect(g, x + b * 1.05, y + b * 1.05, w - b * 2.1, h - b * 2.1, w * 0.06);
  g.stroke();
  // ♠ vàng ở giữa
  g.fillStyle = '#f6e27a';
  g.shadowColor = 'rgba(0,0,0,.6)';
  g.shadowBlur = w * 0.05;
  g.globalAlpha = 0.88;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `${Math.round(w * 0.38)}px ${serif}`;
  g.fillText('♠' + TEXT, x + w / 2, y + h / 2);
  g.restore();
}

/** Huy hiệu "ĂN": vẽ ở tỉ lệ BADGE_ASPECT rồi kéo giãn phủ kín ô (shader co lại đúng tỉ lệ). */
function drawBadge(g, x, y, w, h) {
  const bw = w;
  const bh = w / BADGE_ASPECT;
  g.save();
  g.translate(x, y);
  g.scale(1, h / bh);
  const grd = g.createLinearGradient(0, 0, 0, bh);
  grd.addColorStop(0, '#ffe27a');
  grd.addColorStop(1, '#d4a017');
  g.fillStyle = grd;
  roundRect(g, bw * 0.03, bh * 0.06, bw * 0.94, bh * 0.88, bh * 0.4);
  g.fill();
  g.fillStyle = '#5a3d00';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 ${Math.round(bh * 0.66)}px "Be Vietnam Pro", system-ui, sans-serif`;
  g.fillText('ĂN', bw / 2, bh * 0.54);
  g.restore();
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
