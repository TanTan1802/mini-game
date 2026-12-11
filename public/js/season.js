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

  const Season = { current, outfitFor, SETS, TET, TRUNGTHU };
  if (typeof module !== 'undefined' && module.exports) module.exports = Season;
  else root.Season = Season;
})(typeof window !== 'undefined' ? window : globalThis);
