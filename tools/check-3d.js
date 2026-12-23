// Tìm lá 3D bị kẹt lệch: chơi tự động, đợi mọi animation xong, so vị trí trên màn hình với lá DOM.
//   GS=tienlen,phom node tools/check-3d.js        (bad: [] là đạt)
const { chromium, startServer, openPage, soloStart, autoPlay } = require('./lib.js');
const G = (process.env.GS || 'tienlen,phom,xidach').split(',');
(async () => {
  const server = await startServer(+(process.env.PORT || 4841));
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  process.env.G3D = 'on';
  let bad = 0;
  for (const g of G) {
    const page = await openPage(browser, server.url, 'mobile');
    await soloStart(page, g, { bots: 2 });
    for (let k = 0; k < 5; k++) {
      await autoPlay(page, g, 3500);
      await page.mouse.move(5, 5); // bỏ hover
      const r = await page.evaluate(async () => {
        const root = document.getElementById('game-root');
        let n = 0; while (Table3D.debug().active && n++ < 60) await new Promise((r) => setTimeout(r, 100));
        const d = Table3D.debug(); const o = root.getBoundingClientRect(); const h = document.querySelector('.g3d-host').getBoundingClientRect();
        const D = h.height / 2 / Math.tan(15 * Math.PI / 180);
        const dom = {}; root.querySelectorAll('.playing-card[data-card]').forEach((e) => { dom[e.dataset.card] = e; });
        const out = d.list.map((c) => { const e = dom[c.key]; if (!e) return null; const r = e.getBoundingClientRect(); if (!r.width) return null;
          const s = D / (D - c.z); return [c.key, c.zone, Math.round(h.left + h.width / 2 + c.x * s - r.left - r.width / 2), Math.round(h.top + h.height / 2 - c.y * s - r.top - r.height / 2), e.getAnimations().map((a) => a.animationName || a.transitionProperty || 'waapi').join()]; }).filter(Boolean);
        return { waited: n, host: [Math.round(h.top - o.top), Math.round(h.height - o.height)], n: out.length, bad: out.filter((x) => Math.abs(x[2]) > 3 || Math.abs(x[3]) > 3) };
      });
      console.log(g, k, JSON.stringify(r));
      if (r.bad.length) bad++;
    }
    await page.close();
  }
  await browser.close(); server.stop(); process.exit(bad ? 1 : 0);
})();
