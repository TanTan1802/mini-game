#!/usr/bin/env node
'use strict';
// Đo hiệu năng: chơi 4 game với máy trên điện thoại giả lập (CPU chậm 4 lần).
//   npm run perf            (mặc định 20 giây mỗi game)
//   node tools/perf.js 40   (40 giây mỗi game)
// Ngân sách (xem README): FPS ≥ 55 (Tỷ Phú ≥ 50), cập nhật trung vị ≤ 16 ms (1 khung hình).
const { chromium, startServer, openPage, soloStart, autoPlay, startRecording, stopRecording } = require('./lib');

const SECONDS = Number(process.argv[2]) || 20;
const ALL = [['tienlen', 'Tiến Lên', 3], ['samloc', 'Sâm Lốc', 3], ['poker', 'Poker', 4], ['cangua', 'Cá Ngựa', 3], ['typhu', 'Tỷ Phú', 3], ['baucua', 'Bầu Cua', 3], ['xidach', 'Xì Dách', 3], ['phom', 'Phỏm', 3], ['oanquan', 'Ô Ăn Quan', 1], ['loto', 'Lô Tô', 5]];
// GAMES=tienlen,poker npm run perf  → chỉ đo vài game
const GAMES = process.env.GAMES ? ALL.filter(([id]) => process.env.GAMES.split(',').includes(id)) : ALL;
const BUDGET = { tienlen: 55, samloc: 55, poker: 55, cangua: 55, typhu: 50, baucua: 55, xidach: 55, phom: 55, oanquan: 50, loto: 55 };

(async () => {
  const server = await startServer(Number(process.env.PERF_PORT) || 4789);
  const browser = await chromium.launch();
  const rows = [];
  let fail = false;
  try {
    for (const [id, name, bots] of GAMES) {
      const page = await openPage(browser, server.url + (process.env.QS || ''), 'mobile', { throttle: 4 });
      await soloStart(page, id, { level: 'medium', bots });
      await page.waitForTimeout(1500);
      await startRecording(page);
      await autoPlay(page, id, SECONDS * 1000);
      const r = await stopRecording(page);
      const ok = r.fps >= BUDGET[id] && r.renderMedian <= 16;
      if (!ok) fail = true;
      rows.push({ name, ...r, ok, errors: page.errors.length });
      await page.context().close();
    }
  } finally {
    await browser.close();
    server.stop();
  }
  console.log('\nHiệu năng (điện thoại giả lập, CPU chậm 4 lần)\n');
  console.log('Game       FPS   khung>34ms   dài nhất   cập nhật (trung vị / lâu nhất)   lỗi JS');
  for (const r of rows) {
    console.log(`${(r.ok ? '✅ ' : '❌ ') + r.name.padEnd(9)} ${r.fps.toFixed(1).padStart(5)}   ${String(r.jank).padStart(4)}/${String(r.frames).padEnd(5)}  ${r.longest.toFixed(0).padStart(5)} ms     ${r.renderMedian.toFixed(1).padStart(5)} / ${r.renderMax.toFixed(1).padStart(5)} ms              ${r.errors}`);
  }
  process.exitCode = fail || rows.some((r) => r.errors) ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
