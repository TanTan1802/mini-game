// Hình vẽ vector tự thiết kế, dùng chung cho lá bài DOM (SVG) và lá bài 3D (Canvas Path2D trong atlas):
//   ART.court — J / Q / K: lính nón dấu, hoàng hậu khăn vành, vua đội mũ cánh chuồn
//   ART.game  — icon 9 trò chơi ở sảnh
(function () {
  const INK = '#17191f';
  const GOLD = '#d9a92e';
  const SKIN = '#f3d0a6';
  // Khung hình: x 26..74, y 28..112 trên lá 100 × 140; vẽ nửa trên (y ≤ 70), nửa dưới là bản xoay 180°
  const BOX = { x: 26, y: 28, w: 48, h: 84 };
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
  const eyes = [[ell(46.6, 45, 1.05, 1.25), INK], [ell(53.4, 45, 1.05, 1.25), INK]];

  function court(rank, red) {
    const robe = red ? '#b3172f' : '#24406b';
    const deep = red ? '#7d0f20' : '#152a4a';
    const alt = red ? '#24406b' : '#b3172f';
    const body = [
      ['M26 70V65Q29 57 41 55H59Q71 57 74 65V70Z', robe],
      ['M26 70V65Q28 60 34 57.5L38 70ZM74 70V65Q72 60 66 57.5L62 70Z', deep],
      ['M42 54.5L50 66L58 54.5L55 53H45Z', GOLD],
      ['M45 53.5L50 61L55 53.5Z', '#fff4d6'],
      ['M46.5 49H53.5V54.5Q50 57 46.5 54.5Z', '#e2b98c'],
    ];
    const face = [[ell(50, 45, 7.4, 8.2), SKIN], ...eyes];
    if (rank === 'J') {
      return [
        ['M68.6 36H70.4V70H68.6Z', '#7a4a1e'], ['M69.5 28.5L72.4 37H66.6Z', '#aab4c0'], ['M66.8 37H72.2L70.8 41H68.2Z', alt],
        ...body, ...face,
        ['M47 49.6Q50 51.4 53 49.6', null, INK, 1],
        ['M35.5 41Q50 45.5 64.5 41L51.4 30.5Q50 29.6 48.6 30.5Z', '#e8c56a'],
        ['M35.5 41Q50 45.5 64.5 41L63 39.8Q50 43.4 37 39.8Z', '#a9802c'],
        [ell(50, 30.6, 2.6, 2.4), alt],
      ];
    }
    if (rank === 'Q') {
      return [
        [ell(50, 38.5, 17, 9.6), GOLD], [ell(50, 39.6, 14.6, 7.9), robe], [ell(50, 40.6, 12.2, 6.6), GOLD], [ell(50, 41.6, 10, 5.8), INK],
        ...body, ...face,
        ['M42.6 44Q43 36.8 50 36.6Q57 36.8 57.4 44Q54.4 39.6 50 39.6Q45.6 39.6 42.6 44Z', INK],
        ['M47.6 49.4Q50 52.4 52.4 49.4Q50 48.4 47.6 49.4Z', '#b3172f'],
        [ell(42, 50, 1.5, 1.8), GOLD], [ell(58, 50, 1.5, 1.8), GOLD],
        [ell(50, 31.2, 1.9, 1.9), '#fff4d6'],
      ];
    }
    return [
      ['M59 36.5Q68 31.5 73.4 33.6Q73 38.4 60 40.4ZM41 36.5Q32 31.5 26.6 33.6Q27 38.4 40 40.4Z', GOLD],
      ...body, ...face,
      ['M43.4 48.4Q46.8 49.8 50 48.6Q53.2 49.8 56.6 48.4Q56 58 50 61.6Q44 58 43.4 48.4Z', INK],
      ['M48 51.4Q50 52.6 52 51.4', null, '#c96a5a', 1.2],
      ['M40.6 41.4L39.8 33.6L44.6 36L50 29L55.4 36L60.2 33.6L59.4 41.4Q50 38.6 40.6 41.4Z', GOLD],
      ['M40.6 41.4L40.3 38.6Q50 35.8 59.7 38.6L59.4 41.4Q50 38.6 40.6 41.4Z', robe],
      [ell(50, 33.6, 1.7, 2), alt],
    ];
  }
  const COURT = {};
  for (const r of ['J', 'Q', 'K']) { COURT[r + 'r'] = court(r, true); COURT[r + 'b'] = court(r, false); }

  const layer = ([d, fill, stroke, w]) => `<path d="${d}" fill="${fill || 'none'}"${stroke ? ` stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"` : ''}/>`;

  /** SVG hình J/Q/K cho lá DOM (dùng <use> tới symbol chung nên HTML mỗi lá rất ngắn). */
  function courtSVG(rank, red) {
    return `<svg class="c-court" viewBox="0 0 ${BOX.w} ${BOX.h}" aria-hidden="true"><use href="#ct-${rank}${red ? 'r' : 'b'}"/></svg>`;
  }

  /** Vẽ hình J/Q/K lên canvas: (x, y) góc lá, w = bề rộng lá (px). */
  function drawCourt(g, x, y, w, rank, red) {
    const k = w / 100;
    const layers = COURT[rank + (red ? 'r' : 'b')];
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    g.beginPath(); g.rect(BOX.x, BOX.y, BOX.w, BOX.h); g.clip();
    g.fillStyle = red ? '#fbe9d6' : '#e9edf0';
    g.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
    for (let half = 0; half < 2; half++) {
      g.save();
      if (half) { g.translate(100, 140); g.rotate(Math.PI); }
      for (const [d, fill, stroke, lw] of layers) {
        const p = new Path2D(d);
        if (fill) { g.fillStyle = fill; g.fill(p); }
        if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(p); }
      }
      g.restore();
    }
    g.fillStyle = GOLD;
    g.fillRect(BOX.x, 69.1, BOX.w, 1.8);
    g.strokeStyle = GOLD;
    g.lineWidth = 2;
    g.strokeRect(BOX.x + 0.5, BOX.y + 0.5, BOX.w - 1, BOX.h - 1);
    g.restore();
  }

  // ---------- Icon trò chơi (khung 64 × 48) ----------
  const card = (x, y, rot, rank, suit, extra = '') => {
    const c = suit === '♥' || suit === '♦' ? '#b3172f' : INK;
    return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-9.4" y="-12.4" width="20" height="27" rx="2.6" fill="rgba(0,0,0,.35)"/><rect x="-10" y="-14" width="20" height="28" rx="2.6" fill="#fdf8ea" stroke="#b79c62" stroke-width=".6"/>${extra}<text x="-6" y="-5.6" font-size="8.4" font-weight="800" fill="${c}" text-anchor="middle" font-family="Playfair Display,Georgia,serif">${rank}</text><text x="1.4" y="9" font-size="14" fill="${c}" text-anchor="middle" font-family="Georgia,serif">${suit}\uFE0E</text></g>`;
  };
  const chip = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse cy="2.6" rx="8" ry="4.6" fill="rgba(0,0,0,.4)"/><path d="M-8 0V2.4A8 4.6 0 0 0 8 2.4V0Z" fill="${c}"/><path d="M-3 4.2V6.7M3 4.2V6.7" stroke="#fff" stroke-width="2.4"/><ellipse rx="8" ry="4.6" fill="${c}"/><ellipse rx="5" ry="2.8" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray="2.4 1.6"/></g>`;
  const GAMES = {
    tienlen: card(20, 26, -20, '2', '♠') + card(32, 23, 0, '2', '♦') + card(44, 26, 20, '2', '♥'),
    samloc: card(16, 27, -26, '8', '♠') + card(26, 24, -9, '9', '♣') + card(37, 24, 8, '10', '♥') + card(47, 27, 25, 'J', '♦'),
    phom: card(20, 24, 0, '7', '♠', '<rect x="-10" y="10" width="20" height="4" fill="#f2c94c"/>') + card(32, 24, 0, '7', '♥', '<rect x="-10" y="10" width="20" height="4" fill="#f2c94c"/>') + card(44, 24, 0, '7', '♣', '<rect x="-10" y="10" width="20" height="4" fill="#f2c94c"/>'),
    poker: card(20, 22, -12, 'A', '♠') + card(33, 21, 8, 'K', '♠') + chip(47, 37, '#b3172f') + chip(47, 32, '#14785a') + chip(47, 27, '#24406b'),
    cangua: '<ellipse cx="33" cy="43" rx="17" ry="3.6" fill="rgba(0,0,0,.35)"/><path d="M20 42Q21 33 27 29Q19 31 15 26Q14 22 18 19L27 10L29 4L33 9Q46 11 47 27Q47 35 45 42Z" fill="#d23b3b"/><path d="M33 9Q46 11 47 27Q47 35 45 42H40Q44 24 31 12Z" fill="#8f1c25"/><circle cx="26.5" cy="17.5" r="1.9" fill="#fff"/><circle cx="26" cy="17.6" r="1" fill="#17191f"/><path d="M16.4 24.6Q19 26.4 22 24.6" stroke="#8f1c25" stroke-width="1.3" fill="none"/><path d="M18 41H47V45H18Z" fill="#f2c94c"/><path d="M22.6 29.5Q26 25 32.5 24.5" fill="none" stroke="#f2c94c" stroke-width="1.8"/>',
    typhu: '<ellipse cx="32" cy="42" rx="25" ry="4" fill="rgba(0,0,0,.3)"/><path d="M15 22H41V42H15Z" fill="#fdf1d4"/><path d="M41 22L49 19V38L41 42Z" fill="#d8bf8c"/><path d="M11 23L20 9H37L45 23Z" fill="#c0392b"/><path d="M37 9L45 23L53 19L45 7Z" fill="#8a231a"/><path d="M24 30H32V42H24Z" fill="#7a4a1e"/><path d="M17.5 27H22V32H17.5ZM34 27H38.5V32H34Z" fill="#7ec4e8"/><circle cx="50" cy="37" r="7.6" fill="#8f6a1c"/><circle cx="49.4" cy="36" r="7.6" fill="#f2c94c"/><circle cx="49.4" cy="36" r="5.6" fill="none" stroke="#b8861f" stroke-width="1"/><path d="M47.2 33.8H51.6V38.2H47.2Z" fill="#b8861f"/>',
    baucua: '<ellipse cx="32" cy="41" rx="26" ry="5" fill="rgba(0,0,0,.3)"/><path d="M24 6Q27 4 29 7" stroke="#4e7a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M26 7Q32 8 31 15Q30.6 19 33 21.6A11.6 11.6 0 1 1 13.6 21.6Q18.4 18 18 13.6Q18 7.4 26 7Z" fill="#e9a23b"/><path d="M18 24Q14.6 28 17.4 34" stroke="#ffe3a0" stroke-width="2.6" fill="none" stroke-linecap="round"/><g transform="translate(46 31) rotate(8)"><rect x="-9" y="-9" width="19" height="19" rx="4" fill="rgba(0,0,0,.35)"/><rect x="-10" y="-10" width="19" height="19" rx="4" fill="#fffaf0"/><ellipse cx="-.5" cy="1" rx="5.4" ry="3.8" fill="#d23b3b"/><path d="M-5 -1.6L-7 -5M4 -1.6L6 -5M-5.4 3L-7.6 5M4.4 3L6.6 5" stroke="#d23b3b" stroke-width="1.6" stroke-linecap="round"/><circle cx="-2.4" cy="-3" r="1" fill="#17191f"/><circle cx="1.4" cy="-3" r="1" fill="#17191f"/></g>',
    xidach: card(23, 24, -11, 'A', '♥') + card(38, 23, 9, 'J', '♠') + '<g transform="translate(48 37)"><circle r="8.4" cy="1" fill="rgba(0,0,0,.4)"/><circle r="8.4" fill="#f2c94c"/><circle r="7" fill="none" stroke="#8f6a1c" stroke-width=".9"/><text y="3.5" font-size="9.6" font-weight="900" text-anchor="middle" fill="#5a3d00" font-family="Be Vietnam Pro,system-ui,sans-serif">21</text></g>',
    loto: '<rect x="7" y="9" width="50" height="34" rx="4" fill="rgba(0,0,0,.35)"/><rect x="6" y="7" width="50" height="34" rx="4" fill="#fff6df"/>'
      + [[0, 0, 1], [1, 0], [2, 0, 1], [3, 0], [0, 1], [1, 1, 1], [2, 1], [3, 1, 1], [0, 2, 1], [1, 2], [2, 2, 1], [3, 2]].map(([x, y, c]) => `<rect x="${9 + x * 11.4}" y="${10 + y * 9.7}" width="10" height="8.5" rx="1" fill="${c ? '#e0503f' : '#fff'}" stroke="#c9a45c" stroke-width=".6"/>`).join('')
      + [[25.4, 17, 17], [14, 26.7, 5], [36.8, 26.7, 62]].map(([x, y, n]) => `<text x="${x}" y="${y}" font-size="7.5" font-weight="900" text-anchor="middle" fill="#2a1d10">${n}</text>`).join('')
      + '<g transform="translate(48 33)"><ellipse cy="9.5" rx="10" ry="3" fill="rgba(0,0,0,.35)"/><circle r="11" fill="#d4af37"/><circle r="7.4" fill="#fffaf0"/><text y="3.4" font-size="9.5" font-weight="900" text-anchor="middle" fill="#b3172f">90</text></g>',
    oanquan: '<path d="M6 24Q6 8 22 8H42Q58 8 58 24T42 40H22Q6 40 6 24Z" fill="#4d2a10" transform="translate(0 3)"/><path d="M6 24Q6 8 22 8H42Q58 8 58 24T42 40H22Q6 40 6 24Z" fill="#a9683a"/><path d="M20 11V37Q9 37 9 24T20 11ZM44 11V37Q55 37 55 24T44 11Z" fill="#6b3d1b"/><path d="M22.5 11H31V23H22.5ZM33 11H41.5V23H33ZM22.5 25H31V37H22.5ZM33 25H41.5V37H33Z" fill="#6b3d1b"/><ellipse cx="14.6" cy="24" rx="3.8" ry="5" fill="#f2c94c"/><ellipse cx="49.6" cy="24" rx="3.8" ry="5" fill="#f2c94c"/><g fill="#eef2f5"><circle cx="25" cy="15.4" r="1.9"/><circle cx="28.6" cy="18.6" r="1.9"/><circle cx="36" cy="16" r="1.9"/><circle cx="38.6" cy="19.6" r="1.9"/><circle cx="26" cy="30" r="1.9"/><circle cx="36" cy="29.4" r="1.9"/><circle cx="38.8" cy="32.8" r="1.9"/><circle cx="35" cy="34" r="1.9"/></g>',
  };
  const gameIcon = (id) => (GAMES[id] ? `<svg class="game-art" viewBox="0 0 64 48" aria-hidden="true">${GAMES[id]}</svg>` : '');

  // Các symbol J/Q/K dùng chung
  if (typeof document !== 'undefined' && document.body) {
    const box = document.createElement('div');
    box.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(COURT).map(([id, layers]) => {
      const half = layers.map(layer).join('');
      return `<symbol id="ct-${id}" viewBox="${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}"><rect x="${BOX.x}" y="${BOX.y}" width="${BOX.w}" height="${BOX.h}" fill="${id[1] === 'r' ? '#fbe9d6' : '#e9edf0'}"/>${half}<g transform="rotate(180 50 70)">${half}</g><rect x="${BOX.x}" y="69.1" width="${BOX.w}" height="1.8" fill="${GOLD}"/><rect x="${BOX.x + 0.5}" y="${BOX.y + 0.5}" width="${BOX.w - 1}" height="${BOX.h - 1}" fill="none" stroke="${GOLD}" stroke-width="2"/></symbol>`;
    }).join('')}</defs></svg>`;
    document.body.appendChild(box.firstChild);
  }

  window.ART = { courtSVG, drawCourt, gameIcon };
})();
