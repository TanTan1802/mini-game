#!/usr/bin/env node
'use strict';
// Chụp màn hình 4 game ở 3 cỡ (điện thoại, máy tính bảng, laptop) để so trước/sau.
//   npm run shots                 → lưu vào shots/<nhãn>/ (mặc định nhãn = thời điểm chụp)
//   node tools/shots.js truoc-p1   → lưu vào shots/truoc-p1/
const fs = require('fs');
const path = require('path');
const { chromium, startServer, openPage, soloStart, autoPlay } = require('./lib');

const label = process.argv[2] || new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
const OUT = path.join(__dirname, '..', 'shots', label);
const GAMES = [['tienlen', 3, 9000], ['samloc', 3, 9000], ['poker', 4, 9000], ['cangua', 3, 8000], ['typhu', 3, 9000], ['baucua', 3, 8000], ['xidach', 3, 9000], ['phom', 3, 9000], ['oanquan', 1, 12000], ['loto', 5, 9000]];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await startServer(4790);
  const browser = await chromium.launch();
  let errors = 0;
  try {
    for (const size of ['mobile', 'tablet', 'laptop']) {
      const home = await openPage(browser, server.url, size);
      await home.screenshot({ path: path.join(OUT, `home-${size}.png`) });
      await home.context().close();
      for (const [game, bots, ms] of GAMES) {
        const page = await openPage(browser, server.url, size);
        await soloStart(page, game, { level: 'medium', bots });
        await autoPlay(page, game, ms);
        await page.screenshot({ path: path.join(OUT, `${game}-${size}.png`) });
        errors += page.errors.length;
        page.errors.forEach((e) => console.log(`  lỗi JS (${game}/${size}): ${e}`));
        await page.context().close();
      }
      console.log(`✓ ${size}`);
    }
  } finally {
    await browser.close();
    server.stop();
  }
  console.log(`Đã lưu ảnh vào ${path.relative(process.cwd(), OUT)} (${errors} lỗi JS)`);
  process.exitCode = errors ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
