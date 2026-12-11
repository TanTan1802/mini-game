// Mùa lễ: Tết Nguyên Đán và Tết Trung thu (theo âm lịch, tra bảng ngày dương lịch).
// Dùng chung cho trình duyệt (window.Season) và luật chơi/máy chơi (require).
// Thử trước: thêm ?season=tet hoặc ?season=trungthu vào địa chỉ (?season=none để tắt).
(function (root) {
  // Mùng 1 Tết và Rằm tháng Tám (giờ Việt Nam)
  const TET = ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11', '2033-01-31'];
  const TRUNGTHU = ['2026-09-25', '2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01', '2032-09-19', '2033-09-08'];
  const DAY = 864e5;
  const at = (d) => Date.parse(d + 'T00:00:00+07:00');
  // Khoảng ngày hiện trang trí: Tết từ 40 ngày trước tới hết mùng 15; Trung thu 3 tuần trước tới 5 ngày sau
  const WINDOWS = { tet: [40, 15], trungthu: [21, 5] };

  function current(now) {
    if (root && root.location && root.location.search) {
      const f = new URLSearchParams(root.location.search).get('season');
      if (f === 'tet' || f === 'trungthu') return f;
      if (f === 'none') return null;
    }
    const t = (now || new Date()).getTime();
    for (const [name, list] of [['tet', TET], ['trungthu', TRUNGTHU]]) {
      const [before, after] = WINDOWS[name];
      for (const d of list) {
        const x = at(d);
        if (t >= x - before * DAY && t < x + after * DAY) return name;
      }
    }
    return null;
  }

  // Bộ đồ theo mùa (số thứ tự trong Avatar.OPTIONS)
  const SETS = {
    tet: { label: '🧧 Bộ Tết', outfit: [7], outfitColor: [0, 3, 6], acc: [10, 11], prop: [5, 3] },
    trungthu: { label: '🏮 Bộ Trung thu', outfit: [0, 3, 5], outfitColor: [1, 4, 5], acc: [12], prop: [6, 7, 8] },
  };
  /** Một bộ đồ theo mùa (chọn ngẫu nhiên trong các món của bộ). */
  function outfitFor(season, rnd) {
    const s = SETS[season];
    if (!s) return {};
    const r = rnd || Math.random;
    const pick = (a) => a[Math.floor(r() * a.length)];
    return { outfit: pick(s.outfit), outfitColor: pick(s.outfitColor), acc: pick(s.acc), prop: pick(s.prop) };
  }

  // ---------- Tết: năm can chi, khoảng ngày, lì xì ----------
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CHI_ICON = ['🐭', '🐃', '🐯', '🐱', '🐲', '🐍', '🐴', '🐐', '🐵', '🐓', '🐶', '🐷'];
  const canChi = (y) => `${CAN[(y - 4) % 10]} ${CHI[(y - 4) % 12]}`;
  const LIXI_BEFORE = 7; // lì xì mở từ tuần giáp Tết (khoảng 23 tháng Chạp) tới hết mùng 15
  /** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
  const vnDay = (t) => new Date((t || Date.now()) + 7 * 36e5).toISOString().slice(0, 10);

  /**
   * Thông tin dịp Tết gần nhất đã bắt đầu (hoặc đang tới) so với `now`:
   * { year, name, icon, tet, start, end, lixiStart, day (số ngày tính từ mùng 1, âm = trước Tết), active, lixi, recent }
   *  - active: đang trong mùa Tết (trang trí, bảng Tết)
   *  - lixi:   đang trong những ngày phát lì xì
   *  - recent: mùa Tết vừa qua chưa lâu (≤ 60 ngày) — vẫn xem lại được bảng tổng kết
   */
  function tetInfo(now) {
    const t = (now || new Date()).getTime();
    const forced = root && root.location && root.location.search && new URLSearchParams(root.location.search).get('season') === 'tet';
    const [before, after] = WINDOWS.tet;
    let pick = null;
    for (const d of TET) {
      const x = at(d);
      if (x - before * DAY <= t || forced) { pick = d; if (forced && x + after * DAY > t) break; }
    }
    if (!pick) return null;
    const x = at(pick);
    const year = Number(pick.slice(0, 4));
    const info = {
      year, name: canChi(year), icon: CHI_ICON[(year - 4) % 12], tet: x,
      start: x - before * DAY, end: x + after * DAY, lixiStart: x - LIXI_BEFORE * DAY,
      day: Math.floor((t - x) / DAY),
    };
    if (forced) info.start = Math.min(info.start, t - 30 * DAY); // ?season=tet để thử: tính cả các ván gần đây
    info.active = forced || (t >= info.start && t < info.end);
    info.lixi = forced || (t >= info.lixiStart && t < info.end);
    info.recent = info.active || t < info.end + 60 * DAY;
    return info;
  }

  /** Tên ngày Tết dễ đọc: "mùng 1 Tết", "29 tháng Chạp"… (gần đúng: tính theo số ngày cách mùng 1). */
  function tetDayName(day) {
    if (day >= 0 && day < 10) return `mùng ${day + 1} Tết`;
    if (day >= 10) return `ngày ${day + 1} tháng Giêng`;
    if (day === -1) return 'đêm Giao thừa';
    return `còn ${-day} ngày nữa là Tết`;
  }

  // Lì xì: số may mắn (8 = phát, 9 = trường cửu, 6 = lộc). Mùng 1 được gấp đôi.
  const LUCKY = [[1, 10], [2, 16], [3, 14], [5, 14], [6, 16], [8, 14], [9, 10], [18, 4], [68, 1.4], [88, 0.6]];
  const WISHES = [
    'An khang thịnh vượng, vạn sự như ý!', 'Năm mới sức khoẻ dồi dào, tiền vào như nước!', 'Chúc cả nhà sum vầy, ấm no hạnh phúc!',
    'Học hành tấn tới, công việc hanh thông!', 'Tay nào cũng đỏ, ván nào cũng thắng!', 'Mã đáo thành công, phát tài phát lộc!',
    'Cười nhiều hơn, lo ít đi, vui cả năm!', 'Chúc ông bà sống lâu trăm tuổi, cháu con sum họp!', 'Năm mới bình an, mọi điều suôn sẻ!',
    'Bài nào cũng tới, xúc xắc nào cũng sáu!', 'Lộc đầy nhà, vui đầy cửa!', 'Chúc một năm nhiều niềm vui bên gia đình!',
    'Sức khoẻ là vàng — chúc cả nhà thật nhiều vàng!', 'Mọi ước mơ đều thành hiện thực!', 'Chúc năm mới đủ đầy, ngày nào cũng tết!',
    'Gặp nhiều may mắn, ít phải chặt heo!', 'Tiền vô như nước sông Đà, tiền ra nhỏ giọt như cà phê phin!', 'Chúc năm nay trúng lớn, thắng to!',
  ];
  function lixiRoll(rnd, day) {
    const r = rnd || Math.random;
    const total = LUCKY.reduce((a, [, w]) => a + w, 0);
    let x = r() * total;
    let amt = LUCKY[LUCKY.length - 1][0];
    for (const [v, w] of LUCKY) { if (x < w) { amt = v; break; } x -= w; }
    const bonus = day === 0 ? 2 : 1;
    return { amt: amt * bonus, base: amt, bonus, wish: WISHES[Math.floor(r() * WISHES.length)] };
  }

  const Season = { current, outfitFor, SETS, TET, TRUNGTHU, canChi, tetInfo, tetDayName, lixiRoll, vnDay, WISHES };
  if (typeof module !== 'undefined' && module.exports) module.exports = Season;
  else root.Season = Season;
})(typeof window !== 'undefined' ? window : globalThis);
