// Nhân vật: vẽ bằng SVG từ một cấu hình nhỏ gọn (gửi qua mạng chỉ vài con số)
(function () {
  const SKIN = ['#ffe3cc', '#f6c9a2', '#e2a679', '#c4865a', '#8a5a3c'];
  const HAIR_COLORS = ['#2b1d14', '#5a3825', '#a0522d', '#e2b950', '#d94f3d', '#7a52d1', '#3a7bd5', '#ece6dc'];
  const OUTFIT_COLORS = ['#e85d3a', '#2f9d6b', '#3d7be2', '#f2b134', '#8e4fd1', '#1aa6b0', '#e06bb0', '#2f3742'];
  const BG = ['#ffd9c2', '#cfeedd', '#cfe0ff', '#fff1b8', '#e7d7ff', '#c9f1f3', '#ffd6ea', '#e3e3e3'];

  const OPTIONS = {
    skin: { label: 'Màu da', count: SKIN.length, colors: SKIN },
    hair: { label: 'Kiểu tóc', count: 8, names: ['Ngắn', 'Dựng', 'Dài', 'Búi', 'Xoăn', 'Bob', 'Rẽ ngôi', 'Trọc'] },
    hairColor: { label: 'Màu tóc', count: HAIR_COLORS.length, colors: HAIR_COLORS },
    eyes: { label: 'Mắt', count: 5, names: ['Tròn', 'Cười', 'Nháy mắt', 'Long lanh', 'Lim dim'] },
    mouth: { label: 'Miệng', count: 5, names: ['Mỉm cười', 'Cười tươi', 'Ngạc nhiên', 'Lè lưỡi', 'Nghiêm túc'] },
    outfit: { label: 'Trang phục', count: 8, names: ['Áo thun', 'Áo hoodie', 'Sơ mi cà vạt', 'Áo sọc', 'Áo dài', 'Váy dạ hội', 'Đầu bếp', 'Áo gấm Tết'] },
    outfitColor: { label: 'Màu áo', count: OUTFIT_COLORS.length, colors: OUTFIT_COLORS },
    acc: { label: 'Phụ kiện', count: 13, names: ['Không', 'Kính cận', 'Kính râm', 'Mũ lưỡi trai', 'Mũ tai bèo', 'Tai nghe', 'Vương miện', 'Nón lá', 'Nơ', 'Mũ đầu bếp', 'Khăn đóng', 'Hoa mai cài tóc', 'Tai Thỏ Ngọc'] },
    bg: { label: 'Màu nền', count: BG.length, colors: BG },
    pose: { label: 'Tư thế', count: 5, names: ['Đứng', 'Chống hông', 'Vẫy tay', 'Khoanh tay', 'Like'] },
    figure: { label: 'Dáng 3D', count: 3, names: ['Tự động', 'Nam', 'Nữ'] }, // chỉ đổi bản 3D; tự động = suy từ tóc, váy, nơ
    face: { label: 'Khuôn mặt 3D', count: 8, names: ['Cân đối', 'Thanh tú', 'Tròn', 'Góc cạnh', 'Dài', 'Sắc sảo', 'Phúc hậu', 'Lớn tuổi'] }, // chỉ đổi bản 3D
    beard: { label: 'Râu 3D', count: 4, names: ['Không', 'Ria mép', 'Râu dê', 'Quai nón'] }, // chỉ dáng nam, bản 3D
    prop: { label: 'Đạo cụ', count: 9, names: ['Không', 'Micro', 'Trà sữa', 'Bao lì xì', 'Quạt giấy', 'Cành mai', 'Đèn ông sao', 'Lồng đèn cá chép', 'Bánh trung thu'] },
  };
  const HATS = [3, 4, 7, 9, 10]; // phụ kiện che tóc
  const KEYS = Object.keys(OPTIONS);

  function normalize(cfg) {
    const out = {};
    KEYS.forEach((k) => {
      const v = Math.floor(Number(cfg && cfg[k]));
      out[k] = Number.isFinite(v) && v >= 0 && v < OPTIONS[k].count ? v : 0;
    });
    return out;
  }

  /** Chỉnh cho hợp dáng nam / nữ: kiểu tóc, váy, hoa cài; màu tóc phần lớn là màu tự nhiên. */
  function match(c, rnd = Math.random) {
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    if (c.figure === 2) { if (c.hair === 1 || c.hair === 7) c.hair = pick([2, 3, 5]); if (c.acc === 10) c.acc = 11; } else {
      if ([2, 3, 5].includes(c.hair)) c.hair = pick([0, 1, 4, 6]); if (c.outfit === 5) c.outfit = pick([0, 1, 2]); if (c.acc === 8 || c.acc === 11 || c.acc === 12) c.acc = 0;
    }
    if (rnd() < 0.7) c.hairColor = pick([0, 0, 1, 2]);
    c.beard = c.figure === 1 && rnd() < 0.35 ? 1 + Math.floor(rnd() * 3) : 0;
    if (c.face === 7) c.hairColor = 7; // lớn tuổi: tóc bạc
    return c;
  }

  function random() {
    const c = {};
    KEYS.forEach((k) => { c[k] = Math.floor(Math.random() * OPTIONS[k].count); });
    if (Math.random() < 0.45) c.acc = 0;
    if (Math.random() < 0.5) c.prop = 0;
    c.figure = 1 + Math.floor(Math.random() * 2);
    return match(c);
  }

  // Tạo màu đậm hơn để làm viền/bóng
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)));
    const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)));
    const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }

  const lighten = (hex, f) => shade(hex, f);
  const INK = '#2b1d14';

  // ---------- Tóc (kiểu anime: lọn nhọn, dải bóng sáng) ----------
  const EYE_COLORS = ['#7a4a2a', '#9a6230', '#c0702a', '#c9962a', '#d0463c', '#8b5ad8', '#3c82e0', '#4f98b0'];
  const f1 = (n) => Math.round(n * 10) / 10;
  /** Nối các đỉnh lọn tóc bằng đường cong nhẹ (mỗi lọn hơi cong như nét vẽ tay) */
  function locks(pts, bend = 0.16) {
    let d = '';
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      d += ` Q${f1((x0 + x1) / 2 + (y1 - y0) * bend)} ${f1((y0 + y1) / 2 - (x1 - x0) * bend)} ${x1} ${y1}`;
    }
    return d;
  }
  const CAP = 'M31 64 C26 34 42 18 60 18 C78 18 94 34 89 64';
  /** Hình khối chính của mái tóc trước (dùng lại để đổ bóng mái lên trán) */
  function hairShape(style) {
    switch (style) {
      case 0: return CAP + locks([[89, 64], [87, 50], [83, 55], [79, 40], [73, 48], [67, 35], [61, 47], [55, 35], [49, 47], [44, 37], [39, 51], [35, 44], [31, 64]]) + 'Z';
      case 1: return 'M32 60 L27 40 L36 41 L32 25 L44 30 L44 14 L55 24 L61 9 L67 23 L78 13 L78 29 L90 25 L85 41 L93 41 L88 60'
        + locks([[88, 60], [85, 48], [80, 51], [76, 37], [70, 45], [64, 34], [58, 44], [52, 34], [46, 45], [42, 37], [38, 51], [34, 45], [32, 60]]) + 'Z';
      case 2: return 'M29 72 C23 34 42 18 60 18 C78 18 97 34 91 72'
        + locks([[91, 72], [91, 94], [86, 82], [85, 57], [81, 44], [76, 49], [71, 35], [64, 45], [60, 33], [56, 45], [49, 35], [44, 49], [39, 44], [35, 57], [34, 82], [29, 94], [29, 72]]) + 'Z';
      case 3: return 'M31 62 C28 36 42 22 60 22 C78 22 92 36 89 62'
        + locks([[89, 62], [86, 46], [81, 49], [75, 33], [69, 42], [62, 31], [57, 41], [50, 32], [45, 43], [40, 37], [36, 50], [33, 45], [31, 62]]) + 'Z';
      case 5: return 'M28 90 C21 34 42 18 60 18 C78 18 99 34 92 90'
        + locks([[92, 90], [86, 93], [84, 70], [85, 51], [80, 46], [75, 43], [70, 47], [65, 43], [60, 46], [55, 43], [50, 47], [45, 43], [40, 46], [35, 51], [36, 70], [34, 93], [28, 90]], 0.1) + 'Z';
      case 6: return CAP + locks([[89, 64], [87, 48], [83, 53], [80, 39], [75, 45], [70, 33], [66, 39], [60, 35], [52, 44], [45, 49], [38, 56], [35, 50], [31, 64]], 0.12) + 'Z';
      default: return '';
    }
  }
  function hairBack(style, col) {
    const o = shade(col, 0.62);
    const d = shade(col, 0.8);
    switch (style) {
      case 0: case 6: return `<path d="M31 58 C29 74 33 84 40 88 L80 88 C87 84 91 74 89 58Z" fill="${d}" stroke="${o}" stroke-width="1.2"/>`;
      case 2: return `<path d="M28 56 C23 80 27 100 21 115 L33 108 L39 117 L50 110 L60 118 L70 110 L81 117 L87 108 L99 115 C93 100 97 80 92 56Z" fill="${d}" stroke="${o}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M35 72 C34 88 36 100 33 108 M85 72 C86 88 84 100 87 108 M46 96 L48 110 M74 96 L72 110" stroke="${o}" stroke-width="1" fill="none" opacity=".55"/>`;
      case 3: return `<circle cx="60" cy="17" r="11.5" fill="${col}" stroke="${o}" stroke-width="1.2"/>
        <path d="M53 13 Q60 8.5 67 13" stroke="${shade(col, 1.45)}" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>
        <path d="M50 25 Q60 29 70 25" stroke="#e85d6f" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      case 5: return `<path d="M30 52 C27 72 29 86 33 93 Q46 89 50 93 L70 93 Q74 89 87 93 C91 86 93 72 90 52Z" fill="${d}" stroke="${o}" stroke-width="1.2"/>`;
      default: return '';
    }
  }
  function hairFront(style, col, lo) {
    const o = shade(col, 0.62);
    const hi = shade(col, 1.6);
    if (style === 7) return `<path d="M40 38 Q48 31 58 31" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`;
    // Dải bóng "vầng hào quang" kiểu anime trên đỉnh tóc
    const ring = (y) => `<path d="M40 ${y + 6} Q50 ${y} 64 ${y + 0.6} L61 ${y + 3.2} L58 ${y + 2} L54 ${y + 4.6} L51 ${y + 3} L46 ${y + 6.2} Z" fill="${hi}" opacity=".5"/>`;
    if (style === 4) {
      const pts = [[37, 42], [45, 32], [55, 27], [65, 27], [75, 32], [83, 42], [32, 52], [88, 52], [50, 37], [70, 37]];
      return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${o}"/>`).join('')
        + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.9" fill="${col}"/>`).join('')
        + `<path d="M36 47 Q41 55 46 46 Q51 53 56 45 Q61 53 66 45 Q71 53 76 46 Q80 55 85 47" fill="${col}" stroke="${o}" stroke-width="1.2" stroke-linejoin="round"/>`
        + pts.slice(0, 6).map(([x, y]) => `<path d="M${x - 4} ${y - 3} q3 -3 6 -1" stroke="${hi}" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>`).join('');
    }
    const extra = style === 2 ? `<path d="M37 60 Q35 74 33 86 M83 60 Q85 74 87 86" stroke="${o}" stroke-width="1" fill="none" opacity=".6"/>`
      : style === 3 ? `<path d="M35 48 Q31 64 36 77 M85 48 Q89 64 84 77" stroke="${col}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
        : style === 6 ? `<path d="M68 21 Q65 29 61 35" stroke="${o}" stroke-width="1.1" fill="none"/>`
          : style === 5 ? `<path d="M37 62 Q36 78 35 90 M83 62 Q84 78 85 90" stroke="${o}" stroke-width="1" fill="none" opacity=".55"/>` : '';
    // Vài nét lọn tóc bên trong cho có chiều sâu
    const strands = `<path d="M50 24 Q47 32 46 41 M62 22 Q62 30 61 40 M72 25 Q75 32 76 41" stroke="${o}" stroke-width="1" fill="none" opacity=".5" stroke-linecap="round"/>`;
    return `<path d="${hairShape(style)}" fill="${col}" stroke="${o}" stroke-width="1.3" stroke-linejoin="round"/>${style === 1 || lo ? '' : strands}${lo ? '' : extra}${ring(style === 1 ? 24 : style === 3 ? 27 : 24)}`;
  }

  // ---------- Mắt (to, long lanh, nhiều lớp phản chiếu) ----------
  const EYE_Y = 66;
  let LO = false; // hình nhỏ: bỏ các nét li ti không nhìn thấy
  function aEye(x, iris, skin, o = {}) {
    if (LO) o = Object.assign({ lo: true }, o);
    const s = (o.s || 1) * 1.32; // mắt chibi: to, nằm thấp giữa mặt
    const dx = o.dx || 0;
    const dy = o.dy || 0;
    const cy = EYE_Y;
    const w = 6 * s;
    const h = 7 * s;
    const ix = x + dx;
    const iy = cy + 0.6 + dy;
    const ir = 4.7 * s;
    const irh = 6.1 * s;
    let g = `<ellipse cx="${x}" cy="${cy}" rx="${w}" ry="${h}" fill="#fff" stroke="${shade(skin, 0.7)}" stroke-width=".6"/>`;
    if (o.small) {
      g += `<ellipse cx="${ix}" cy="${iy}" rx="2.3" ry="2.9" fill="${iris}"/><circle cx="${ix}" cy="${iy}" r="1.2" fill="#150d0a"/><circle cx="${ix - 0.8}" cy="${iy - 1.1}" r=".7" fill="#fff"/>`;
    } else {
      g += `<ellipse cx="${ix}" cy="${iy}" rx="${ir}" ry="${irh}" fill="${iris}"/>`
        + `<path d="M${f1(ix - ir)} ${f1(iy)} A${ir} ${irh} 0 0 1 ${f1(ix + ir)} ${f1(iy)}Z" fill="${shade(iris, 0.45)}" opacity=".8"/>`
        + `<ellipse cx="${ix}" cy="${f1(iy + 0.4)}" rx="${f1(ir * 0.46)}" ry="${f1(irh * 0.5)}" fill="#150d0a"/>`
        + `<ellipse cx="${f1(ix - 1.7 * s)}" cy="${f1(iy - 2.6 * s)}" rx="${f1(1.9 * s)}" ry="${f1(2.3 * s)}" fill="#fff"/>`;
      if (!o.lo) {
        g += `<ellipse cx="${ix}" cy="${f1(iy + irh * 0.58)}" rx="${f1(ir * 0.62)}" ry="${f1(irh * 0.24)}" fill="${shade(iris, 1.8)}" opacity=".75"/>`
          + `<circle cx="${f1(ix + 2 * s)}" cy="${f1(iy + 2.6 * s)}" r="${f1(0.95 * s)}" fill="#fff" opacity=".9"/>`;
      }
      if (o.sparkle) g += `<path d="M${f1(ix + 2.2)} ${f1(iy - 3.6)} l.6 1.5 1.5 .6 -1.5 .6 -.6 1.5 -.6 -1.5 -1.5 -.6 1.5 -.6Z" fill="#fff"/>`;
    }
    // Mí mắt trên (che bớt mắt khi lim dim / buồn / tự mãn)
    const out = x < 60 ? -1 : 1;
    if (o.lid) {
      const ly = cy - h + 2 * h * o.lid;
      const t = (o.tilt || 0) * out; // >0: góc trong nhướn lên (buồn)
      g += `<path d="M${f1(x - w - 1.5)} ${cy - h - 2} H${f1(x + w + 1.5)} V${f1(ly + t)} L${f1(x - w - 1.5)} ${f1(ly - t)}Z" fill="${skin}"/>`;
      g += `<path d="M${f1(x - w - 0.8)} ${f1(ly - t)} L${f1(x + w + 0.8)} ${f1(ly + t)}" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>`;
    } else {
      g += `<path d="M${f1(x - w - 0.8)} ${f1(cy - h * 0.45)} Q${x} ${f1(cy - h - 1.6)} ${f1(x + w + 0.8)} ${f1(cy - h * 0.45)}" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
        + `<path d="M${f1(x + out * (w + 0.6))} ${f1(cy - h * 0.48)} l${f1(out * 2.2)} -1.6" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`;
      if (o.sparkle) g += `<path d="M${f1(x + out * (w - 0.6))} ${f1(cy - h * 0.8)} l${f1(out * 1.8)} -2.4 M${f1(x + out * (w - 3))} ${f1(cy - h - 0.6)} l${f1(out * 1)} -2.6" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`;
    }
    if (!o.lo) g += `<path d="M${f1(x - w * 0.55)} ${f1(cy + h - 0.3)} Q${x} ${f1(cy + h + 0.8)} ${f1(x + w * 0.55)} ${f1(cy + h - 0.3)}" stroke="${INK}" stroke-width=".9" fill="none" opacity=".5"/>`;
    return g;
  }
  const closedEye = (x) => `<path d="M${x - 8} ${EYE_Y + 2} Q${x} ${EYE_Y - 7.5} ${x + 8} ${EYE_Y + 2}" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;

  function brows(style, hair, mood) {
    const c = shade(hair, 0.7);
    const L = (d) => `<path d="${d}" stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
    switch (mood) {
      case 'sad': case 'nervous': return L('M42 52.5 Q48 51.5 53 48.5') + L('M67 48.5 Q72 51.5 78 52.5');
      case 'smug': return L('M42 52 Q47 51 53 52') + L('M67 49 Q73 46.5 78 49.5');
      case 'thinking': return L('M42 50.5 Q47 49 53 51.5') + L('M67 52 Q73 51 78 51.5');
      case 'happy': return L('M42 51 Q47 47.5 53 49.5') + L('M67 49.5 Q73 47.5 78 51');
      default: {
        const u = style === 1 || style === 3 ? -1.2 : style === 4 ? 0.8 : 0;
        return L(`M42 ${52.5 + u} Q47 ${49.5 + u} 53 ${51 + u}`) + L(`M67 ${51 + u} Q73 ${49.5 + u} 78 ${52.5 + u}`);
      }
    }
  }
  function eyes(style, iris, skin) {
    switch (style) {
      case 1: return closedEye(46.5) + closedEye(73.5);
      case 2: return aEye(46.5, iris, skin) + closedEye(73.5);
      case 3: return aEye(46.5, iris, skin, { s: 1.1, sparkle: true }) + aEye(73.5, iris, skin, { s: 1.1, sparkle: true });
      case 4: return aEye(46.5, iris, skin, { lid: 0.42 }) + aEye(73.5, iris, skin, { lid: 0.42 });
      default: return aEye(46.5, iris, skin) + aEye(73.5, iris, skin);
    }
  }
  /** Mắt theo cảm xúc (ghi đè kiểu mắt người chơi chọn trong lúc có cảm xúc). */
  function moodEyes(mood, iris, skin) {
    switch (mood) {
      case 'happy': return closedEye(46.5) + closedEye(73.5);
      case 'sad': return aEye(46.5, iris, skin, { lid: 0.3, tilt: 1.8, dy: 1 }) + aEye(73.5, iris, skin, { lid: 0.3, tilt: 1.8, dy: 1 })
        + '<path d="M80 76 q2.4 4.6 0 6.6 q-2.4 -2 0 -6.6Z" fill="#8fd3ff" stroke="#4a9fe0" stroke-width=".7"/>';
      case 'smug': return aEye(46.5, iris, skin, { lid: 0.5, dx: 1.5 }) + aEye(73.5, iris, skin, { lid: 0.5, dx: 1.5 });
      case 'nervous': return aEye(46.5, iris, skin, { small: true }) + aEye(73.5, iris, skin, { small: true });
      case 'thinking': return aEye(46.5, iris, skin, { dx: -1.6, dy: -1.8 }) + aEye(73.5, iris, skin, { dx: -1.6, dy: -1.8 });
      default: return '';
    }
  }

  // ---------- Miệng (nhỏ, nét mảnh) ----------
  const MK = '#7a3328';
  function mouth(style) {
    switch (style) {
      case 1: return `<path d="M54.5 75.6 Q60 76.8 65.5 75.6 Q64 82.6 60 82.8 Q56 82.6 54.5 75.6Z" fill="#7a2a24" stroke="${MK}" stroke-width="1" stroke-linejoin="round"/><ellipse cx="60" cy="80.8" rx="3" ry="1.5" fill="#ef6b7f"/>`;
      case 2: return `<ellipse cx="60" cy="78" rx="2.4" ry="3" fill="#7a2a24" stroke="${MK}" stroke-width=".9"/><ellipse cx="60" cy="79.6" rx="1.4" ry=".9" fill="#ef6b7f"/>`;
      case 3: return `<path d="M55.5 76 Q60 79 64.5 76" stroke="${MK}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M58 77.6 Q60.4 83.4 62.6 77.4Z" fill="#ef6b7f" stroke="#c94a5e" stroke-width=".8"/>`;
      case 4: return `<path d="M57 77.4 Q60 77.1 63 77.4" stroke="${MK}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
      default: return `<path d="M56 76.4 Q60 79.8 64 76.4" stroke="${MK}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    }
  }
  function moodMouth(mood) {
    switch (mood) {
      case 'happy': return mouth(1);
      case 'sad': return `<path d="M56.2 79 Q60 75.8 63.8 79" stroke="${MK}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
      case 'smug': return `<path d="M55.6 77.4 Q61 79.2 64.8 75.4" stroke="${MK}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
      case 'nervous': return `<path d="M55 78 q1.25 -1.5 2.5 0 t2.5 0 t2.5 0 t2.5 0" stroke="${MK}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
      case 'thinking': return `<ellipse cx="62" cy="78" rx="1.5" ry="1.3" fill="#7a2a24"/>`;
      default: return '';
    }
  }
  const SWEAT = '<path d="M83 41 q3.2 5 0 7.8 q-3.2 -2.8 0 -7.8Z" fill="#9fd8ff" stroke="#4a9fe0" stroke-width=".7"/>';

  // ---------- Áo ----------
  function outfit(style, col, skin) {
    const o = shade(col, 0.66);
    const d = shade(col, 0.82);
    const hi = lighten(col, 1.25);
    const body = `<path d="M15 121 C15 102 29 93 47 90 Q60 97 73 90 C91 93 105 102 105 121 Z" fill="${col}" stroke="${o}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M31 121 C31 110 34 102 40 97 M89 121 C89 110 86 102 80 97" stroke="${d}" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>
      <path d="M24 104 C27 98 33 95 40 93" stroke="${hi}" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>`;
    const neckline = `<path d="M47 90 Q60 101 73 90" fill="${skin}" stroke="${o}" stroke-width="1.6"/>`;
    switch (style) {
      case 1: return `<path d="M33 96 C40 84 80 84 87 96 C78 92 42 92 33 96Z" fill="${d}" stroke="${o}" stroke-width="1.4"/>${body}
        <path d="M45 91 Q60 104 75 91" fill="${d}" stroke="${o}" stroke-width="1.4"/>
        <path d="M44 111 H76 L72 120 H48 Z" fill="${d}" stroke="${o}" stroke-width="1.2"/>
        <path d="M54 97 L53 108 M66 97 L67 108" stroke="#f4ecd8" stroke-width="1.8" stroke-linecap="round"/><circle cx="53" cy="109" r="1.6" fill="#d4af37"/><circle cx="67" cy="109" r="1.6" fill="#d4af37"/>`;
      case 2: return `${body}
        <path d="M47 90 L60 104 L73 90 L69 88 L60 98 L51 88Z" fill="#fff" stroke="#b9b2a2" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M44 92 L56 112 L50 121 L38 121 C38 106 40 97 44 92Z M76 92 L64 112 L70 121 L82 121 C82 106 80 97 76 92Z" fill="${d}" stroke="${o}" stroke-width="1.2"/>
        <path d="M57.4 97 L62.6 97 L61.6 100.5 L58.4 100.5Z" fill="#a8222f"/><path d="M58.4 100.5 L61.6 100.5 L64 117 L60 121 L56 117Z" fill="#c62f3c" stroke="#8e1b26" stroke-width="1"/>
        <path d="M57.2 106 L62.8 104 M56.6 112 L63.4 110" stroke="#f2c94c" stroke-width="1.4" opacity=".8"/>
        <circle cx="60" cy="116" r="0" /><circle cx="52" cy="117" r="1.2" fill="${o}"/>`;
      case 7: return `${body}
        <g fill="none" stroke="#f2c94c" stroke-width="1.2" opacity=".9"><circle cx="27" cy="110" r="4"/><circle cx="27" cy="110" r="1.6"/><circle cx="93" cy="113" r="4"/><circle cx="93" cy="113" r="1.6"/><circle cx="40" cy="117" r="3"/><circle cx="82" cy="102" r="3"/></g>
        <path d="M64 95 Q74 98 84 104" stroke="#f2c94c" stroke-width="2.6" fill="none"/><circle cx="70" cy="96.6" r="1.4" fill="#fff3c4"/><circle cx="77" cy="99.6" r="1.4" fill="#fff3c4"/>
        <path d="M51 86 H69 L69.5 94 Q60 97.5 50.5 94Z" fill="${o}" stroke="#f2c94c" stroke-width="1.5" stroke-linejoin="round"/>`;
      case 4: return `${body}
        <path d="M24 108 a3 3 0 1 0 .1 0 M92 112 a3 3 0 1 0 .1 0 M35 116 a2.4 2.4 0 1 0 .1 0 M84 101 a2.2 2.2 0 1 0 .1 0" fill="${hi}" opacity=".7"/>
        <path d="M64 95 Q74 98 84 104" stroke="${o}" stroke-width="1.6" fill="none"/><circle cx="70" cy="96.6" r="1.4" fill="#f2c94c"/><circle cx="77" cy="99.6" r="1.4" fill="#f2c94c"/>
        <path d="M51 86 H69 L69.5 94 Q60 97.5 50.5 94Z" fill="${col}" stroke="${o}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M60 87 V96" stroke="${o}" stroke-width="1.1"/>`;
      case 5: return `<path d="M15 121 C15 102 29 93 47 90 Q60 97 73 90 C91 93 105 102 105 121 Z" fill="${skin}" stroke="${shade(skin, 0.72)}" stroke-width="1.4"/>
        <path d="M22 121 C24 110 32 104 40 103 Q50 109 60 104 Q70 109 80 103 C88 104 96 110 98 121Z" fill="${col}" stroke="${o}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M30 113 Q36 107 42 106" stroke="${hi}" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>
        <path d="M48 93 Q60 101 72 93" stroke="#fff" stroke-width="2.4" fill="none" stroke-dasharray=".1 3.4" stroke-linecap="round"/>
        <circle cx="60" cy="99.5" r="2.2" fill="#9fd8ff" stroke="#fff" stroke-width=".8"/>`;
      case 6: { const w = '#f7f5ef', wo = '#b9b2a2';
        return `<path d="M15 121 C15 102 29 93 47 90 Q60 97 73 90 C91 93 105 102 105 121 Z" fill="${w}" stroke="${wo}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M40 97 L60 121 M80 97 L66 113" stroke="${wo}" stroke-width="1.4" fill="none"/>
        <circle cx="52" cy="106" r="1.8" fill="${wo}"/><circle cx="58" cy="114" r="1.8" fill="${wo}"/><circle cx="68" cy="106" r="1.8" fill="${wo}"/><circle cx="74" cy="114" r="1.8" fill="${wo}"/>
        <path d="M48 89 Q60 99 72 89 L66 101 L60 97 L54 101Z" fill="${col}" stroke="${o}" stroke-width="1.2" stroke-linejoin="round"/>`; }
      case 3: return `${body}<path d="M21 104 Q60 100 99 104 M17 112 Q60 108 103 112 M16 120 Q60 116 104 120" stroke="#f4ecd8" stroke-width="3.6" fill="none" opacity=".8"/>${neckline}`;
      default: return `${body}${neckline}<path d="M30 102 L36 98 M90 102 L84 98" stroke="${o}" stroke-width="1.2" opacity=".6"/>`;
    }
  }

  // ---------- Phụ kiện ----------
  function accessory(style) {
    switch (style) {
      case 1: return `<g stroke="#2b1d14" stroke-width="1.8" fill="rgba(200,230,255,.18)"><rect x="36.5" y="56.5" width="20" height="19" rx="7.5"/><rect x="63.5" y="56.5" width="20" height="19" rx="7.5"/></g>
        <path d="M56.5 64 Q60 62.5 63.5 64 M36.5 63 L33 61 M83.5 63 L87 61" stroke="#2b1d14" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        <path d="M39.5 62 l4.5 -2.8 M66.5 62 l4.5 -2.8" stroke="#fff" stroke-width="1.4" opacity=".8" stroke-linecap="round"/>`;
      case 2: return `<g fill="#15171c" stroke="#000" stroke-width="1"><path d="M35.5 57.5 H56.5 V65 C56.5 73 51.5 76.5 46 76.5 C39.5 76.5 35.5 72.5 35.5 65Z"/><path d="M63.5 57.5 H84.5 V65 C84.5 72.5 80.5 76.5 74 76.5 C68.5 76.5 63.5 73 63.5 65Z"/></g>
        <path d="M56.5 60 Q60 59 63.5 60 M35.5 60 L32 58 M84.5 60 L88 58" stroke="#15171c" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M39 62 L49 62 M67 62 L77 62" stroke="#8fd3ff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/>`;
      case 3: return `<path d="M31 47 C31 28 43 20 60 20 C77 20 89 28 89 47 Z" fill="#e85d3a" stroke="#9e3520" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M60 20 L60 47 M45 23 C42 31 41 39 42 47 M75 23 C78 31 79 39 78 47" stroke="#b8432a" stroke-width="1.2" fill="none" opacity=".7"/>
        <path d="M58 46 C74 43 96 44 106 50 C96 55 74 53 58 51Z" fill="#c4472a" stroke="#9e3520" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="60" cy="20.5" r="3" fill="#9e3520"/><path d="M38 33 Q46 25 56 24" stroke="#ffb199" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>`;
      case 4: return `<path d="M35 43 C35 26 45 19 60 19 C75 19 85 26 85 43 Z" fill="#4a5034" stroke="#272b19" stroke-width="1.6"/>
        <path d="M35 40 H85 V44 H35Z" fill="#2f3322"/>
        <path d="M22 47 C35 38 85 38 98 47 C85 53 35 53 22 47Z" fill="#3a3f2b" stroke="#272b19" stroke-width="1.6"/>
        <path d="M42 28 Q50 22 60 22" stroke="#7d8560" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
      case 5: return `<path d="M29 60 C29 30 41 20 60 20 C79 20 91 30 91 60" stroke="#24272e" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M33 54 C34 32 45 24 60 24" stroke="#5d6370" stroke-width="1.6" fill="none" opacity=".7"/>
        <rect x="22" y="51" width="13" height="20" rx="6" fill="#e85d3a" stroke="#9e3520" stroke-width="1.4"/><rect x="85" y="51" width="13" height="20" rx="6" fill="#e85d3a" stroke="#9e3520" stroke-width="1.4"/>
        <path d="M25 55 L25 66 M95 55 L95 66" stroke="#ffb199" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>`;
      case 6: return `<path d="M39 36 L43 15 L52 27 L60 10 L68 27 L77 15 L81 36 Z" fill="#f2c94c" stroke="#9a7420" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M39 32 H81 V37 H39Z" fill="#d4a63a" stroke="#9a7420" stroke-width="1.4"/>
        <circle cx="60" cy="26" r="3.2" fill="#e2483d" stroke="#8e1b26" stroke-width="1"/><circle cx="47" cy="30" r="2" fill="#3d7be2"/><circle cx="73" cy="30" r="2" fill="#2fa36b"/>
        <path d="M45 18 l2 6" stroke="#fff6cf" stroke-width="1.6" opacity=".8" stroke-linecap="round"/>`;
      case 7: return `<path d="M12 45 L60 5 L108 45 C92 51 28 51 12 45Z" fill="#ead39a" stroke="#a8843c" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M32 29 C50 32 70 32 88 29 M22 38 C47 42 73 42 98 38 M44 19 C54 21 66 21 76 19" stroke="#b8954a" stroke-width="1.2" fill="none" opacity=".75"/>
        <path d="M60 5 L60 47" stroke="#c8a35a" stroke-width="1" opacity=".5"/>
        <path d="M30 46 C34 60 38 72 46 82 M90 46 C86 60 82 72 74 82" stroke="#a8843c" stroke-width="1.2" fill="none" opacity=".8"/>`;
      case 8: return `<path d="M73 30 L86 21 C89 25 89 35 86 39 Z M71 30 L58 21 C55 25 55 35 58 39 Z" fill="#ff5c8a" stroke="#b8264f" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M80 25 L84 30 M64 25 L60 30" stroke="#ffc2d4" stroke-width="1.4" opacity=".8" stroke-linecap="round"/>
        <ellipse cx="72" cy="30" rx="4" ry="4.6" fill="#e0436f" stroke="#b8264f" stroke-width="1.2"/>`;
      case 9: return `<path d="M40 44 C28 42 26 27 37 24 C38 13 52 10 58 17 C63 9 79 11 80 22 C93 22 94 40 80 44 Z" fill="#fbfaf6" stroke="#b9b2a2" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M38 39 H82 L81 48 C68 50 52 50 39 48Z" fill="#f1eee6" stroke="#b9b2a2" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M50 22 Q53 30 52 39 M66 19 Q67 29 66 39" stroke="#d8d3c6" stroke-width="1.3" fill="none"/>
        <path d="M37 27 Q42 20 50 19" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      case 10: return `<path d="M33 47 C31 36 34 27 41 24 C52 20 68 20 79 24 C86 27 89 36 87 47 C78 44 42 44 33 47Z" fill="#1d3a6b" stroke="#0e1d38" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M34 41 C46 37 74 37 86 41 M35 34 C47 30 73 30 85 34 M38 28 C50 25 70 25 82 28" stroke="#3a62a8" stroke-width="2.4" fill="none"/>
        <path d="M40 46 L52 26 M52 45 L63 24 M64 45 L74 25 M76 46 L83 30" stroke="#0e1d38" stroke-width="1" opacity=".55"/>
        <path d="M38 30 Q46 24 56 23" stroke="#7d9bd6" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>`;
      case 11: return `<g transform="translate(78 33)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5.2" rx="3.6" ry="5" fill="#ffd23f" stroke="#c99a0e" stroke-width=".9" transform="rotate(${a})"/>`).join('')}
        <circle r="2.6" fill="#e8742a"/><path d="M-1 -1 l-1.4 -1.6 M1 -1 l1.4 -1.6 M0 1.4 v1.8" stroke="#a8401a" stroke-width=".7"/></g>
        <g transform="translate(88 42) scale(.62)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5.2" rx="3.6" ry="5" fill="#ffd23f" stroke="#c99a0e" stroke-width="1.2" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="#e8742a"/></g>
        <path d="M69 37 q3 -3 4 -1 M83 25 q2 -3 4 -1" stroke="#5a8a2e" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      case 12: return `<path d="M33 46 C35 30 46 25 60 25 C74 25 85 30 87 46" stroke="#f3eee6" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M44 33 C36 18 37 2 44 0 C51 1 53 16 51 31Z" fill="#fbf8f2" stroke="#bdb3a6" stroke-width="1.4"/><path d="M45 29 C41 18 42 7 45 5 C48 7 49 18 48.5 29Z" fill="#ffc3d0"/>
        <path d="M69 31 C67 16 69 1 76 0 C83 2 84 18 76 33Z" fill="#fbf8f2" stroke="#bdb3a6" stroke-width="1.4"/><path d="M71.5 29 C71 18 72 7 75 5 C78 7 79 18 75 29Z" fill="#ffc3d0"/>`;
      default: return '';
    }
  }

  // ---------- Đạo cụ cầm tay (chỉ nhân vật toàn thân) ----------
  function prop(kind, x, y) {
    switch (kind) {
      case 1: return `<g transform="translate(${x} ${y}) rotate(-18)"><path d="M-2.6 0 L-1.8 15 H1.8 L2.6 0Z" fill="#2b2f38" stroke="#111" stroke-width=".8"/>
        <circle cx="0" cy="-4.5" r="5.4" fill="#c8ccd4" stroke="#5d6370" stroke-width="1"/>
        <path d="M-3.6 -6.5 H3.6 M-4.2 -4 H4.2 M-3.6 -1.6 H3.6" stroke="#7d8290" stroke-width=".8"/><circle cx="-2" cy="-7" r="1.3" fill="#fff" opacity=".8"/></g>`;
      case 2: return `<g transform="translate(${x} ${y - 4})"><path d="M-5.5 -8 H5.5 L4.2 10 Q0 12 -4.2 10Z" fill="#f3e0c2" stroke="#a5835a" stroke-width="1" opacity=".95"/>
        <path d="M-4.9 0 H4.9 L4.2 10 Q0 12 -4.2 10Z" fill="#c8996a"/><circle cx="-2" cy="7" r="1.3" fill="#3a2418"/><circle cx="1.6" cy="8.2" r="1.3" fill="#3a2418"/><circle cx="0" cy="5" r="1.3" fill="#3a2418"/>
        <path d="M-6 -8 H6" stroke="#a5835a" stroke-width="1.6" stroke-linecap="round"/><path d="M1 -8 L3 -16" stroke="#e85d3a" stroke-width="1.8" stroke-linecap="round"/></g>`;
      case 3: return `<g transform="translate(${x} ${y - 2}) rotate(10)"><rect x="-6" y="-9" width="12" height="17" rx="1.6" fill="#d62f3a" stroke="#8e1b26" stroke-width="1"/>
        <path d="M-6 -4 Q0 1 6 -4" fill="none" stroke="#f2c94c" stroke-width="1"/><circle cx="0" cy="2.6" r="2.8" fill="#f2c94c" stroke="#9a7420" stroke-width=".7"/>
        <path d="M-1.4 2.6 H1.4 M0 1.2 V4" stroke="#8e1b26" stroke-width=".8"/></g>`;
      case 4: return `<g transform="translate(${x} ${y})"><path d="M0 0 L-15 -12 A19 19 0 0 1 9 -18 Z" fill="#e85d3a" stroke="#9e3520" stroke-width="1"/>
        <path d="M0 0 L-11 -15 M0 0 L-6 -17.6 M0 0 L0 -18.6 M0 0 L5 -18.4" stroke="#ffd2a0" stroke-width=".8"/>
        <path d="M-12 -12 Q-4 -16 4 -15" stroke="#fff3c4" stroke-width="1.4" fill="none" opacity=".8"/><circle cx="0" cy="0" r="1.6" fill="#9e3520"/></g>`;
      case 5: return `<g transform="translate(${x} ${y})"><path d="M0 4 L-3 -26 M-2 -14 L-11 -22 M-2.6 -20 L5 -30" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${[[-3, -27], [5, -31], [-11, -23], [-6, -18], [2, -22], [-2, -13]].map(([px, py], k) => `<g transform="translate(${px} ${py}) scale(${k % 2 ? 0.75 : 0.95})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-2.6" rx="1.9" ry="2.6" fill="#ffd23f" stroke="#c99a0e" stroke-width=".5" transform="rotate(${a})"/>`).join('')}<circle r="1.2" fill="#e8742a"/></g>`).join('')}</g>`;
      case 6: return `<g transform="translate(${x} ${y})"><path d="M0 2 L6 -22" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>
        <g transform="translate(8 -31) rotate(12)"><path d="M0 -12 L3.5 -3.8 L12 -3.6 L5.4 1.8 L7.6 10 L0 5.2 L-7.6 10 L-5.4 1.8 L-12 -3.6 L-3.5 -3.8Z" fill="#e8343f" stroke="#a51d33" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M0 -12 L0 5.2 M-12 -3.6 L5.4 1.8 M12 -3.6 L-5.4 1.8" stroke="#ffd23f" stroke-width=".8" opacity=".85"/><circle r="2.6" fill="#ffe27a" opacity=".9"/>
        <path d="M-6 10 l-1.5 5 M6 10 l1.5 5" stroke="#ffd23f" stroke-width="1.2" stroke-linecap="round"/></g></g>`;
      case 7: return `<g transform="translate(${x} ${y})"><path d="M0 2 L4 -20" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/><path d="M4 -20 L6 -24" stroke="#555" stroke-width="1"/>
        <g transform="translate(7 -31)"><path d="M-11 0 C-8 -7 4 -8 9 -2 L14 -6 L13 2 L14 9 L9 4 C4 9 -8 8 -11 0Z" fill="#ff8a2a" stroke="#b8501a" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M-5 -4 q2 3 0 7 M0 -5 q2 4 0 9 M5 -4 q2 3 0 7" stroke="#ffd23f" stroke-width=".9" fill="none"/><circle cx="-7.4" cy="-1" r="1.3" fill="#2b1d14"/>
        <path d="M-2 6 l-1 5 M3 6 l1 5" stroke="#e8343f" stroke-width="1.2" stroke-linecap="round"/></g></g>`;
      case 8: return `<g transform="translate(${x} ${y - 3})"><ellipse cx="0" cy="3" rx="8.6" ry="3" fill="#7a4a1c"/><rect x="-8.6" y="-4" width="17.2" height="7" fill="#c98a3a"/>
        <ellipse cx="0" cy="-4" rx="8.6" ry="3.4" fill="#e3a752" stroke="#9a5f1f" stroke-width=".9"/><ellipse cx="0" cy="-4" rx="5" ry="1.9" fill="none" stroke="#9a5f1f" stroke-width=".8"/>
        <path d="M-2 -4 h4 M0 -5.4 v2.8" stroke="#9a5f1f" stroke-width=".8"/><path d="M-8.6 -3 V3 M8.6 -3 V3" stroke="#9a5f1f" stroke-width=".9"/></g>`;
      default: return '';
    }
  }

  const memo = new Map();
  const infos = new Map(); // mã → cấu hình (cho nhân vật 3D và để dựng lại SVG)
  /** Trả về chuỗi SVG nhân vật (có ghi nhớ). opts: { size, ring (màu viền), noBg } */
  function svg(cfg, opts = {}) {
    const c = normalize(cfg);
    const key = KEYS.map((k) => c[k].toString(36)).join('') + '-' + (opts.size || 48) + (opts.ring || '') + (opts.noBg ? 'n' : '') + (opts.emotion || '') + (opts.full ? 'F' : '');
    if (!infos.has(key)) infos.set(key, { c, opts: { ...opts, lazy: false }, id: KEYS.map((k) => c[k].toString(36)).join(''),
      full: !!opts.full, emotion: opts.emotion || '', ring: opts.ring || '', noBg: !!opts.noBg });
    if (window.Avatar && window.Avatar.use3d) { const t = tag3d(key); if (t) return t; }
    let out = memo.get(key);
    if (!out) {
      out = (opts.full ? figure : draw)(c, opts).replace(/<svg class="avatar-svg( fig)?"/, (m, f) => `<svg class="avatar-svg${f || ''}" data-key="av${key}" data-morph-skip`);
      if (memo.size > 300) { memo.clear(); nodes.clear(); }
      memo.set(key, out);
    }
    if (!opts.lazy) return out;
    // Bản "lười": chỉ thẻ <svg> rỗng mang mã nhân vật. Trình duyệt không phải phân tích lại
    // vài KB đường vẽ mỗi lần bàn chơi vẽ lại; hydrate() gắn bản sao SVG đã dựng sẵn vào chỗ trống.
    const open = out.slice(0, out.indexOf('>'));
    return `${open} data-av="${key}"></svg>`;
  }

  /** Ô trống cho nhân vật 3D (chars.js vẽ canvas vào trong). Hình quá nhỏ thì giữ bản phẳng. */
  function tag3d(key) {
    const f = infos.get(key);
    const size = f && (f.opts.size || 48);
    if (!f || size < 28) return '';
    // khoá không kèm cảm xúc: đổi cảm xúc thì giữ nguyên ô và canvas, chỉ đổi mã (thay ô mới làm Safari chớp đen)
    return `<span class="avatar-svg c3d${f.full ? ' fig' : ''}" data-key="c3${f.id}-${size}${f.full ? 'F' : ''}" data-av3="${key}" data-morph-skip${f.emotion ? ` data-emo="${f.emotion}"` : ''} style="--as:${size}px" aria-hidden="true"></span>`;
  }
  // Bản dựng sẵn (DOM) của từng nhân vật, nhân bản thay vì phân tích chuỗi
  const nodes = new Map();
  function node(key) {
    let n = nodes.get(key);
    if (!n) {
      const t = document.createElement('template');
      const f = infos.get(key);
      if (!memo.has(key) && f) { const u = window.Avatar.use3d; window.Avatar.use3d = false; svg(f.c, f.opts); window.Avatar.use3d = u; }
      t.innerHTML = memo.get(key) || '';
      n = t.content.firstElementChild;
      if (!n) return null;
      n.setAttribute('data-av', key);
      nodes.set(key, n);
    }
    return n.cloneNode(true);
  }
  /** Gắn hình vào các thẻ nhân vật "lười" còn trống trong root */
  function hydrate(root) {
    const list = root.querySelectorAll('svg[data-av]');
    for (let i = 0; i < list.length; i++) {
      const el = list[i];
      if (el.firstChild) continue;
      const full = node(el.getAttribute('data-av'));
      if (full) el.replaceWith(full);
    }
  }

  // ---------- Phần đầu dùng chung (avatar tròn và nhân vật toàn thân) ----------
  function headParts(c, opts, lo) {
    const skin = SKIN[c.skin];
    const so = shade(skin, 0.72); // viền da
    const sd = shade(skin, 0.88); // bóng da
    const hair = HAIR_COLORS[c.hairColor];
    const iris = EYE_COLORS[c.hairColor];
    const emo = opts.emotion || '';
    LO = lo;
    const hat = HATS.includes(c.acc);
    const back = hat ? (c.hair === 2 || c.hair === 5 ? hairBack(c.hair, hair) : '') : hairBack(c.hair, hair);
    const shape = hat || c.hair === 4 || c.hair === 7 ? '' : hairShape(c.hair);
    const hatFringe = `<path d="M33 54 C34 46 38 42 44 41 L76 41 C82 42 86 46 87 54${locks([[87, 54], [82, 47], [77, 52], [71, 44], [65, 50], [59, 43], [53, 50], [47, 44], [42, 51], [37, 46], [33, 54]])}Z" fill="${hair}" stroke="${shade(hair, 0.62)}" stroke-width="1.2" stroke-linejoin="round"/>`;
    const head = `<g class="av-react"><g class="av-head">
        <ellipse cx="34" cy="64" rx="3.6" ry="5.4" fill="${skin}" stroke="${so}" stroke-width="1.1"/><ellipse cx="86" cy="64" rx="3.6" ry="5.4" fill="${skin}" stroke="${so}" stroke-width="1.1"/>
        <path d="M34 55 C34 37 46 29 60 29 C74 29 86 37 86 55 C86 67 82 75 74 82 C69 86 64 88.5 60 88.5 C56 88.5 51 86 46 82 C38 75 34 67 34 55 Z" fill="${skin}" stroke="${so}" stroke-width="1.2"/>
        <path d="M86 55 C86 67 82 75 74 82 C69 86 64 88.5 60 88.5 C70 84 80 74 82 56 Z" fill="${sd}" opacity=".7"/>
        ${shape ? `<path d="${shape}" transform="translate(0 2.6)" fill="${shade(skin, 0.82)}" opacity=".55"/>` : ''}
        <g class="av-face">
          <ellipse cx="41" cy="78.5" rx="5" ry="2.6" fill="#ff7f8a" opacity=".32"/><ellipse cx="79" cy="78.5" rx="5" ry="2.6" fill="#ff7f8a" opacity=".32"/>
          ${lo ? '' : '<path d="M38.5 77.5 l-1 2 M41 77.5 l-1 2 M43.5 77.5 l-1 2 M76.5 77.5 l-1 2 M79 77.5 l-1 2 M81.5 77.5 l-1 2" stroke="#e8606e" stroke-width=".7" opacity=".45" stroke-linecap="round"/>'}
          ${brows(c.eyes, c.hair === 7 ? '#7a5a40' : hair, emo)}
          <g class="av-eyes">${emo ? moodEyes(emo, iris, skin) : eyes(c.eyes, iris, skin)}</g>
          <path d="M60.4 75.6 L59.8 76.8" stroke="${so}" stroke-width="1" stroke-linecap="round" opacity=".8"/>
          <g transform="translate(0 3.6)">${emo ? moodMouth(emo) : mouth(c.mouth)}</g>
          ${emo === 'nervous' ? SWEAT : ''}
        </g>
        <g class="av-bangs">${hat ? (c.hair === 7 ? '' : hatFringe) : hairFront(c.hair, hair, lo)}</g>
        ${accessory(c.acc)}
      </g></g>`;
    return { back, head, skin, so, sd, emo };
  }

  // viewBox đã phóng 1.1 quanh (60,74) để nhân vật to hơn khung tròn, không cần nhóm transform
  // (nhờ vậy CSS xoay các lớp đầu/tóc theo đúng toạ độ hình vẽ).
  const VB = '5.45 3.73 109.1 109.1';
  const BIG_HEAD = 'translate(60 88) scale(1.1) translate(-60 -88)';
  function draw(c, opts) {
    const size = opts.size || 48;
    const bg = BG[c.bg];
    const P = headParts(c, opts, size < 46);
    return `<svg class="avatar-svg"${P.emo ? ` data-emo="${P.emo}"` : ''} width="${size}" height="${size}" viewBox="${VB}" aria-hidden="true">
      ${opts.noBg ? '' : `<rect width="120" height="120" fill="${shade(bg, 0.9)}"/><circle cx="60" cy="51" r="51" fill="${bg}"/><circle cx="45.5" cy="36.5" r="27" fill="#fff" opacity=".22"/>`}
      <g transform="${BIG_HEAD}"><g class="av-hb">${P.back}</g></g>
      <g transform="translate(60 118) scale(.9) translate(-60 -118)"><g class="av-body">${outfit(c.outfit, OUTFIT_COLORS[c.outfitColor], P.skin)}
        <path d="M54.5 82 L54.5 93 Q60 97 65.5 93 L65.5 82 Z" fill="${P.skin}" stroke="${P.so}" stroke-width="1.1"/>
        <path d="M54.5 84 Q60 91 65.5 84 L65.5 88.5 Q60 94 54.5 88.5 Z" fill="${P.sd}"/></g></g>
      <g transform="${BIG_HEAD}">${P.head}</g>
      ${opts.ring ? `<circle cx="60" cy="58.27" r="50.9" fill="none" stroke="${opts.ring}" stroke-width="6.4"/>` : ''}
    </svg>`;
  }

  // ---------- Nhân vật toàn thân: đầu to, thân nhỏ (kiểu tượng hoạt hình) ----------
  const PANTS = ['#3b5a8a', '#3a3f4a', null, '#4a5a7a', '#f4f1ea', null, '#2f3742', '#f4f1ea'];
  /** Một cánh tay: tay áo (dài/ngắn), cẳng tay, bàn tay. pts: vai → khuỷu → cổ tay */
  function arm(pts, sleeve, so, skin, longSleeve, cuff) {
    const [a, b, w] = pts;
    const P = (p) => `${p[0]} ${p[1]}`;
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let g = `<path d="M${P(a)} L${P(b)} L${P(w)}" stroke="${so}" stroke-width="8.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M${P(a)} L${P(b)} L${P(w)}" stroke="${skin}" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const end = longSleeve ? `L${P(w)}` : '';
    const tip = longSleeve ? w : mid;
    if (!sleeve) return g;
    const sl = shade(sleeve, 0.66);
    g += `<path d="M${P(a)} ${longSleeve ? `L${P(b)} ${end}` : `L${P(mid)}`}" stroke="${sl}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M${P(a)} ${longSleeve ? `L${P(b)} ${end}` : `L${P(mid)}`}" stroke="${sleeve}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (cuff) g += `<circle cx="${tip[0]}" cy="${tip[1]}" r="4.6" fill="${cuff}"/>`;
    return g;
  }
  const hand = (x, y, skin, so, thumb) => `<circle cx="${x}" cy="${y}" r="4.4" fill="${skin}" stroke="${so}" stroke-width="1"/>`
    + (thumb ? `<path d="M${x - 1} ${y - 3} q-.6 -4.8 2.2 -5.2 q1.6 .2 .8 5.2" fill="${skin}" stroke="${so}" stroke-width="1"/>` : '');

  function figureBody(c, P) {
    const fabric = OUTFIT_COLORS[c.outfitColor];
    const chef = c.outfit === 6;
    const gown = c.outfit === 5;
    const gam = c.outfit === 7; // áo gấm Tết: dáng áo dài, hoa văn vàng
    const aodai = c.outfit === 4 || gam;
    const col = chef ? '#f7f5ef' : fabric; // áo đầu bếp luôn trắng, màu áo thành khăn quàng
    const o = shade(col, 0.62);
    const d = shade(col, 0.8);
    const { skin, so } = P;
    const suit = c.outfit === 2;
    const pants = PANTS[c.outfit] || shade(col, 0.45);
    const po = shade(pants, 0.6);
    const longSleeve = c.outfit === 1 || suit || aodai || chef;
    const sleeve = gown ? null : col; // váy dạ hội: tay trần
    const cuff = suit ? '#f4f1ea' : c.outfit === 1 ? d : '';
    // Chân + giày
    const shoe = suit || chef ? '#1d1a18' : aodai ? '#c9a45c' : gown ? shade(fabric, 0.7) : '#f4f1ea';
    const sole = suit || chef ? '#0c0b0a' : shade(shoe === '#f4f1ea' ? col : shoe, 0.7);
    let g = `<ellipse class="av-shadow" cx="60" cy="187" rx="27" ry="5" fill="#000" opacity=".28"/>
      <path d="M45 140 H75 L74.5 181 H62.5 L60.5 152 L58 181 H45.5 Z" fill="${pants}" stroke="${po}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M67 146 L68.5 180 M53 146 L52 180" stroke="${po}" stroke-width=".9" opacity=".5"/>
      <path d="M62.5 144 L74.5 144 L74.5 181 L66 181Z" fill="#000" opacity=".12"/>
      <path d="M44 179 Q44 175 51.5 175 Q59 175 59.5 181 L59.5 185 H41.5 Q40.5 181 44 179Z" fill="${shoe}" stroke="${sole}" stroke-width="1.2"/>
      <path d="M60.5 181 Q61 175 68.5 175 Q76 175 76 179 Q79.5 181 78.5 185 H60.5Z" fill="${shoe}" stroke="${sole}" stroke-width="1.2"/>
      <path d="M41.5 184.6 H59.5 M60.5 184.6 H78.5" stroke="${sole}" stroke-width="2"/>`;
    if (aodai) { // hai vạt áo dài buông tới gần mắt cá
      g += `<path d="M44.5 140 L75.5 140 L79 176 Q60 178.5 41 176Z" fill="${d}" stroke="${o}" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M46 140 L74 140 L72.5 178 Q60 180.5 47.5 178Z" fill="${col}" stroke="${o}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M55 150 a2.6 2.6 0 1 0 .1 0 M65 162 a2.2 2.2 0 1 0 .1 0 M56 170 a1.8 1.8 0 1 0 .1 0" fill="${lighten(col, 1.3)}" opacity=".7"/>
        <path d="M64 142 C66 155 66 166 65 177" stroke="#000" stroke-width="3" opacity=".08" fill="none"/>`;
      if (gam) g += `<g fill="none" stroke="#f2c94c" stroke-width="1"><circle cx="54" cy="155" r="3.4"/><circle cx="54" cy="155" r="1.3"/><circle cx="66" cy="168" r="3"/><circle cx="66" cy="168" r="1.1"/></g>
        <path d="M47.5 176.5 Q60 179 72.5 176.5" stroke="#f2c94c" stroke-width="2" fill="none"/>`;
    }
    if (gown) { // váy xoè dài che chân
      g += `<path d="M44 124 L76 124 C80 146 88 166 93 183 Q60 189 27 183 C32 166 40 146 44 124Z" fill="${col}" stroke="${o}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M52 128 C50 148 45 168 40 184 M60 128 V186 M68 128 C70 148 75 168 80 184" stroke="${d}" stroke-width="1.3" fill="none" opacity=".75"/>
        <path d="M63 126 C70 146 79 166 86 184 Q78 186 70 186.5 C69 160 66 140 63 126Z" fill="#000" opacity=".12"/>
        <path d="M38 158 l1 1 M47 172 l1 1 M72 150 l1 1 M82 172 l1 1 M57 162 l1 1" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;
    }
    // Thân áo
    const torso = 'M45.5 93 C50 91 54 91 56 91 L64 91 C66 91 70 91 74.5 93 C78 94.5 79 97 79 101 L77.5 143 Q60 146.5 42.5 143 L41 101 C41 97 42 94.5 45.5 93Z';
    const pose = c.pose || 0;
    // Tay sau thân (tư thế khoanh tay vẽ tay trước thân, còn lại tay nằm hai bên)
    const L = [[44, 98], [38, 118], [37, 134]];
    const R = [[76, 98], [82, 118], [83, 134]];
    let armsBack = '';
    let armsFront = '';
    switch (pose) {
      case 1: // chống hông
        armsBack = arm([[44, 98], [31, 116], [42, 129]], sleeve, so, skin, longSleeve, cuff) + hand(43, 129, skin, so)
          + arm([[76, 98], [89, 116], [78, 129]], sleeve, so, skin, longSleeve, cuff) + hand(77, 129, skin, so);
        break;
      case 2: // vẫy tay
        armsBack = arm(L, sleeve, so, skin, longSleeve, cuff) + hand(37, 136, skin, so);
        armsFront = `<g class="av-wave">${arm([[76, 98], [90, 90], [94, 72]], sleeve, so, skin, longSleeve, cuff)}${hand(94.5, 69, skin, so)}
          <path d="M91 64 l-1.2 -3.6 M94.5 63.4 v-3.8 M98 64.4 l1.4 -3.4" stroke="${so}" stroke-width="1.6" stroke-linecap="round"/></g>`;
        break;
      case 3: // khoanh tay
        armsFront = arm([[44, 99], [43, 121], [70, 116]], sleeve, so, skin, longSleeve, cuff) + hand(71, 115.5, skin, so)
          + arm([[76, 99], [77, 121], [50, 117]], sleeve, so, skin, longSleeve, cuff) + hand(49, 116.5, skin, so);
        break;
      case 4: // giơ ngón cái
        armsBack = arm(L, sleeve, so, skin, longSleeve, cuff) + hand(37, 136, skin, so);
        armsFront = arm([[76, 98], [86, 120], [72, 112]], sleeve, so, skin, longSleeve, cuff) + hand(70.5, 111, skin, so, true);
        break;
      default:
        armsBack = arm(L, sleeve, so, skin, longSleeve, cuff) + hand(37, 136, skin, so)
          + arm(R, sleeve, so, skin, longSleeve, cuff) + hand(83, 136, skin, so);
    }
    g += armsBack;
    g += `<path d="${torso}" fill="${col}" stroke="${o}" stroke-width="1.3" stroke-linejoin="round"/>`;
    switch (c.outfit) {
      case 1: // hoodie: túi, dây, mũ trùm sau cổ
        g += `<path d="M47 92 Q60 101 73 92 Q70 97.5 60 99 Q50 97.5 47 92Z" fill="${d}" stroke="${o}" stroke-width="1"/>
          <path d="M48 124 H72 L69.5 136 H50.5Z" fill="${d}" stroke="${o}" stroke-width="1"/>
          <path d="M56 98 L55.4 110 M64 98 L64.6 110" stroke="#f4ecd8" stroke-width="1.5" stroke-linecap="round"/><circle cx="55.4" cy="111" r="1.4" fill="#d4af37"/><circle cx="64.6" cy="111" r="1.4" fill="#d4af37"/>
          <path d="M42.5 139 Q60 142.5 77.5 139" stroke="${d}" stroke-width="4" fill="none"/>`;
        break;
      case 2: // vest + sơ mi + cà vạt
        g += `<path d="M54 91 L60 104 L66 91Z" fill="#fff" stroke="#b9b2a2" stroke-width="1"/>
          <path d="M58.4 96 L61.6 96 L63.5 122 L60 126 L56.5 122Z" fill="#c62f3c" stroke="#8e1b26" stroke-width=".9"/>
          <path d="M46 93 L57 113 L60 143.5 L42.5 143 L41 101 C41 97 42 95 46 93Z M74 93 L63 113 L60 143.5 L77.5 143 L79 101 C79 97 78 95 74 93Z" fill="${d}" stroke="${o}" stroke-width="1.1" stroke-linejoin="round"/>
          <circle cx="58.6" cy="128" r="1.2" fill="${o}"/><circle cx="58.8" cy="135" r="1.2" fill="${o}"/>
          <path d="M45 117 h6" stroke="${o}" stroke-width="1.2"/>`;
        break;
      case 3: // áo sọc
        g += `<path d="M41.4 108 Q60 105.5 78.6 108 M41.8 119 Q60 116.5 78.2 119 M42.1 130 Q60 127.5 77.9 130" stroke="#f4ecd8" stroke-width="3.6" fill="none" opacity=".85"/>
          <path d="M51 91.5 Q60 99 69 91.5" fill="${skin}" stroke="${o}" stroke-width="1.1"/>`;
        break;
      case 7: // áo gấm Tết: hoa văn tròn vàng, cổ và đường cài viền vàng
        g += `<g fill="none" stroke="#f2c94c" stroke-width="1"><circle cx="51" cy="104" r="3.4"/><circle cx="51" cy="104" r="1.3"/><circle cx="70" cy="120" r="3.2"/><circle cx="70" cy="120" r="1.2"/><circle cx="52" cy="132" r="3"/></g>
          <path d="M64 95 Q71 98 78 104" stroke="#f2c94c" stroke-width="2" fill="none"/>
          <path d="M53.5 85.5 H66.5 L67 93 Q60 96 53 93Z" fill="${o}" stroke="#f2c94c" stroke-width="1.2" stroke-linejoin="round"/>`;
        break;
      case 4: // áo dài: cổ đứng, đường cài chéo, hoa văn
        g += `<path d="M64 95 Q71 98 78 104" stroke="${o}" stroke-width="1.3" fill="none"/><circle cx="68.5" cy="96.8" r="1.2" fill="#f2c94c"/><circle cx="74" cy="100" r="1.2" fill="#f2c94c"/>
          <path d="M51 103 a2.6 2.6 0 1 0 .1 0 M70 118 a2.2 2.2 0 1 0 .1 0 M52 130 a2 2 0 1 0 .1 0" fill="${lighten(col, 1.3)}" opacity=".7"/>
          <path d="M53.5 85.5 H66.5 L67 93 Q60 96 53 93Z" fill="${col}" stroke="${o}" stroke-width="1.2" stroke-linejoin="round"/>`;
        break;
      case 5: // váy dạ hội: cúp ngực, thắt eo, dây chuyền
        g += `<path d="M45.5 93 C50 91 54 91 56 91 L64 91 C66 91 70 91 74.5 93 L74 103 Q67 99.5 60 104.5 Q53 99.5 46 103Z" fill="${skin}" stroke="${so}" stroke-width="1"/>
          <path d="M43 124.5 Q60 127.5 77 124.5" stroke="#f2c94c" stroke-width="2.4" fill="none"/>
          <path d="M51 93.5 Q60 100.5 69 93.5" stroke="#fff" stroke-width="1.8" fill="none" stroke-dasharray=".1 2.8" stroke-linecap="round"/><circle cx="60" cy="98.6" r="1.8" fill="#9fd8ff" stroke="#fff" stroke-width=".6"/>`;
        break;
      case 6: // áo đầu bếp hai hàng khuy, khăn quàng màu
        g += `<path d="M46 94 L64 118 L64 143" stroke="#b9b2a2" stroke-width="1.2" fill="none"/>
          <circle cx="54" cy="110" r="1.5" fill="#b9b2a2"/><circle cx="54" cy="124" r="1.5" fill="#b9b2a2"/><circle cx="70" cy="110" r="1.5" fill="#b9b2a2"/><circle cx="70" cy="124" r="1.5" fill="#b9b2a2"/>
          <path d="M51 90.5 Q60 98 69 90.5 L65 100 L60 97 L55 100Z" fill="${fabric}" stroke="${shade(fabric, 0.62)}" stroke-width="1" stroke-linejoin="round"/>`;
        break;
      default: // áo thun có hình in
        g += `<path d="M51 91.5 Q60 99 69 91.5" fill="${skin}" stroke="${o}" stroke-width="1.1"/>
          <path d="M60 110 l2.6 5.2 5.8 .8 -4.2 4.1 1 5.7 -5.2 -2.7 -5.2 2.7 1 -5.7 -4.2 -4.1 5.8 -.8Z" fill="#fff" opacity=".85"/>`;
    }
    // Đổ bóng phải, ánh sáng trái: khối có chiều sâu
    g += `<path d="M64 92 C70 92 77 93.5 79 101 L77.5 143 Q70 144.6 62 145 C67 128 68 110 64 92Z" fill="#000" opacity=".13"/>
      <path d="M45 98 C43.5 108 43.5 122 44.5 136" stroke="#fff" stroke-width="2.4" opacity=".18" fill="none" stroke-linecap="round"/>
      <path d="M54.5 82 L54.5 93 Q60 97 65.5 93 L65.5 82 Z" fill="${skin}" stroke="${so}" stroke-width="1.1"/>
      <path d="M54.5 84 Q60 91 65.5 84 L65.5 88.5 Q60 94 54.5 88.5 Z" fill="${P.sd}"/>`;
    g += armsFront;
    if (c.prop) {
      const spot = pose === 2 || pose === 4 ? [37, 136] : pose === 1 ? [77, 129] : pose === 3 ? [71, 115.5] : [83, 136];
      g += prop(c.prop, spot[0], spot[1]);
    }
    return g;
  }
  const FIG_VB = '4 -6 112 198';
  function figure(c, opts) {
    const size = opts.size || 80;
    const P = headParts(c, opts, size < 70);
    const h = Math.round(size * 198 / 112);
    return `<svg class="avatar-svg fig"${P.emo ? ` data-emo="${P.emo}"` : ''} width="${size}" height="${h}" viewBox="${FIG_VB}" aria-hidden="true">
      <g transform="${BIG_HEAD}"><g class="av-hb">${P.back}</g></g>
      <g class="av-body">${figureBody(c, P)}</g>
      <g transform="${BIG_HEAD}">${P.head}</g>
    </svg>`;
  }

  window.Avatar = { OPTIONS, KEYS, HATS, normalize, random, svg, hydrate, node, tag3d, info: (key) => infos.get(key), use3d: false, SKIN, HAIR_COLORS, OUTFIT_COLORS, BG };
})();
