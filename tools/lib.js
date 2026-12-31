'use strict';
// Tiện ích dùng chung cho công cụ đo hiệu năng / chụp màn hình (cần Playwright:
//   npm i -D playwright && npx playwright install chromium)
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
  console.error('Thiếu Playwright. Cài bằng:\n  npm i -D playwright\n  npx playwright install chromium');
  process.exit(1);
}

/** Bật server game ở một cổng riêng; trả về { url, stop }. */
async function startServer(port = 4789) {
  const proc = spawn(process.execPath, [path.join(__dirname, '..', 'server', 'index.js')], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  const url = `http://localhost:${port}/`;
  for (let k = 0; k < 50; k++) {
    const ok = await new Promise((r) => http.get(url, (res) => { res.resume(); r(res.statusCode === 200); }).on('error', () => r(false)));
    if (ok) return { url, stop: () => proc.kill() };
    await new Promise((r) => setTimeout(r, 100));
  }
  proc.kill();
  throw new Error('Không bật được server');
}

const VIEWPORTS = {
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  tablet: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  laptop: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
};

async function openPage(browser, url, size = 'mobile', { throttle = 1, name = 'Tôi', tour = false } = {}) {
  const ctx = await browser.newContext(VIEWPORTS[size]);
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  if (throttle > 1) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  }
  await page.goto(url);
  await page.evaluate(({ tour, g3d }) => {
    try {
      localStorage.setItem('vct-quality', 'high');
      // Bàn 3D: mặc định tắt khi đo để số liệu so được với bản DOM; G3D=on để đo bản 3D
      localStorage.setItem('vct-3d', g3d);
      // Bỏ qua hướng dẫn lần đầu (trừ khi muốn chụp nó)
      if (!tour) ['tienlen', 'samloc', 'poker', 'cangua', 'typhu', 'baucua', 'xidach', 'phom', 'oanquan', 'loto'].forEach((g) => localStorage.setItem('vct-tour-' + g, '1'));
    } catch (e) { /* */ }
  }, { tour: !!tour, g3d: process.env.G3D || 'off' });
  await page.reload();
  await page.fill('#inp-name', name);
  return page;
}

/** Chơi với máy: chọn game + chế độ + số máy rồi vào bàn. */
async function soloStart(page, game, { level = 'medium', bots } = {}) {
  await page.click(`#game-picker [data-game="${game}"]`);
  await page.click(`[data-level="${level}"]`);
  if (bots) {
    for (let k = 0; k < 8; k++) {
      const n = Number(await page.textContent('#bot-count'));
      if (n === bots) break;
      await page.click(n < bots ? '#bot-plus' : '#bot-minus');
    }
  }
  await page.click('#btn-solo');
  await page.waitForSelector('#screen-game:not(.hidden)', { timeout: 15000 });
}

/** Tự chơi phần của mình trong `ms` mili giây (máy chơi phần còn lại). */
async function autoPlay(page, game, ms) {
  const t0 = Date.now();
  const has = async (sel) => (await page.locator(sel).count()) > 0;
  while (Date.now() - t0 < ms) {
    try {
      if (game === 'tienlen' || game === 'samloc') {
        if (await has('[data-act="sam-no"]')) { await page.click('[data-act="sam-no"]'); continue; }
        if (await has('.status-banner.my-turn')) {
          await page.click('[data-act="hint"]');
          await page.waitForTimeout(150);
          if (await has('#tl-hand .selected')) await page.click('[data-act="play"]'); else if (await has('[data-act="pass"]:not([disabled])')) await page.click('[data-act="pass"]');
        } else if (await has('[data-act="next"]')) await page.click('[data-act="next"]');
      } else if (game === 'poker') {
        if (await has('[data-act="check"]')) await page.click('[data-act="check"]');
        else if (await has('[data-act="call"]')) await page.click('[data-act="call"]');
        else if (await has('[data-act="next"]')) await page.click('[data-act="next"]');
      } else if (game === 'cangua') {
        if (await has('[data-act="roll"]')) await page.click('[data-act="roll"]');
        else if (await has('.cn-moves [data-h]')) await page.locator('.cn-moves [data-h]').first().click();
        else if (await has('.horse.movable')) await page.locator('.horse.movable').first().click({ force: true });
      } else if (game === 'typhu') {
        for (const act of ['roll', 'buy', 'end_turn']) {
          const b = page.locator(`.tp-dock [data-act="${act}"]:not([disabled])`);
          if (await b.count()) { await b.click(); break; }
        }
      } else if (game === 'baucua') {
        if (await has('.bc-controls')) {
          const syms = ['bau', 'cua', 'tom', 'ca', 'ga', 'nai'];
          await page.click(`.bc-tile[data-sym="${syms[Math.floor(Math.random() * 6)]}"]`);
          await page.waitForTimeout(150);
          await page.click('[data-act="ready"]');
        } else if (await has('[data-act="open"]')) await page.click('[data-act="open"]', { force: true });
        else if (await has('[data-act="next"]')) { await page.waitForTimeout(1200); await page.click('[data-act="next"]'); }
      } else if (game === 'loto') {
        if (await has('[data-act="kinh"]:not([disabled])')) await page.click('[data-act="kinh"]');
        else if (await has('[data-act="ready"]')) await page.click('[data-act="ready"]');
        else if (await has('[data-act="auto"][aria-checked="false"]')) await page.click('[data-act="auto"]');
        else if (await has('[data-act="next"]')) { await page.waitForTimeout(1200); await page.click('[data-act="next"]'); }
      } else if (game === 'oanquan') {
        if (await has('.oq-cell.can')) {
          await page.locator('.oq-cell.can').first().click({ force: true });
          await page.waitForTimeout(150);
          if (await has('[data-dir]')) await page.locator('[data-dir]').first().click({ force: true });
        } else if (await has('[data-act="next"]')) { await page.waitForTimeout(1200); await page.click('[data-act="next"]'); }
      } else if (game === 'phom') {
        if (await has('[data-act="eat"]')) await page.click('[data-act="eat"]');
        else if (await has('[data-act="draw"]:not([disabled])')) await page.click('.tl-actions [data-act="draw"]');
        else if (await has('[data-act="discard"]:not([disabled])')) await page.click('[data-act="discard"]');
        else if (await has('[data-act="next"]')) { await page.waitForTimeout(1200); await page.click('[data-act="next"]'); }
      } else if (game === 'xidach') {
        if (await has('[data-bet]')) await page.click(`[data-bet="${[1, 2, 5][Math.floor(Math.random() * 3)]}"]`);
        else if (await has('[data-act="stand"]:not([disabled])') && Math.random() < 0.6) await page.click('[data-act="stand"]');
        else if (await has('[data-act="checkAll"]:not([disabled])')) await page.click(await has('[data-check]') && Math.random() < 0.5 ? '[data-check]' : '[data-act="checkAll"]');
        else if (await has('[data-act="draw"]:not([disabled])')) await page.click('[data-act="draw"]');
        else if (await has('[data-act="next"]')) { await page.waitForTimeout(1200); await page.click('[data-act="next"]'); }
      }
    } catch (e) { /* phần tử vừa đổi — thử lại vòng sau */ }
    await page.waitForTimeout(300);
  }
}

/** Bắt đầu ghi thời gian từng khung hình + thời gian từng lần UI.render. */
async function startRecording(page) {
  await page.evaluate(() => {
    window.__frames = [];
    window.__renders = [];
    if (!window.__wrapped) {
      const r = UI.render;
      UI.render = function (...a) { const t = performance.now(); const x = r.apply(this, a); window.__renders.push(performance.now() - t); return x; };
      window.__wrapped = true;
    }
    let last = performance.now();
    window.__rec = true;
    const loop = (t) => { window.__frames.push(t - last); last = t; if (window.__rec) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}

async function stopRecording(page) {
  const { frames, renders } = await page.evaluate(() => { window.__rec = false; return { frames: window.__frames.slice(1), renders: window.__renders }; });
  const total = frames.reduce((a, b) => a + b, 0) || 1;
  const sorted = renders.slice().sort((a, b) => a - b);
  return {
    fps: (frames.length / total) * 1000,
    jank: frames.filter((f) => f > 34).length,
    frames: frames.length,
    longest: Math.max(0, ...frames),
    renderMedian: sorted.length ? sorted[sorted.length >> 1] : 0,
    renderMax: sorted.length ? sorted[sorted.length - 1] : 0,
  };
}

module.exports = { chromium, startServer, openPage, soloStart, autoPlay, startRecording, stopRecording, VIEWPORTS };
