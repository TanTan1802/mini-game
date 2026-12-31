'use strict';
// Thử nhiều máy thật sự nối với nhau (WebRTC) trên bản web tĩnh: mỗi "máy" là một trình duyệt riêng, có máy chủ trung gian PeerJS cục bộ.
//   node scripts/build-pages.js && node tools/multi.js <kịch-bản|all> [game,...] [số máy] [cổng]
// Kịch bản: choi (chơi bình thường), roi (chủ phòng bấm Rời phòng), dong (chủ phòng đóng trang đột ngột), tai (chủ phòng tải lại trang),
//   mang (chủ phòng rớt mạng rồi có lại), ngu (chủ phòng tắt màn hình lâu rồi mở lại), khach (khách tải lại + tắt màn hình), noi (đổi chủ hai lần liên tiếp, khách mới vào bằng mã cũ),
//   giai (giải đấu 2 chặng gồm game được chọn + Bầu Cua, chủ phòng đóng trang giữa giải)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, autoPlay } = require('./lib.js');
const { PeerServer } = require('peer');

const DIST = path.join(__dirname, '..', 'dist-pages');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const [,, scen = 'all', games = 'tienlen', count = '4', port0 = '4700'] = process.argv;
const PORT = Number(port0);
const N = Number(count);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const web = http.createServer((q, r) => {
    const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(DIST) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(PORT);
  PeerServer({ port: PORT + 1, path: '/', host: '0.0.0.0' });
  const browser = await chromium.launch({ args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] });
  const URL0 = `http://localhost:${PORT}/?nosw&vang=10000&peer=localhost:${PORT + 1}`;
  let bad = 0;

  async function machine(name) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await ctx.addInitScript((name) => {
      localStorage.setItem('vct-name', name); localStorage.setItem('vct-quality', 'lite'); localStorage.setItem('vct-3d', 'off');
      ['tienlen', 'samloc', 'poker', 'cangua', 'typhu', 'baucua', 'xidach', 'phom', 'oanquan', 'loto'].forEach((g) => localStorage.setItem('vct-tour-' + g, '1'));
    }, name);
    const m = { name, ctx, errors: [] };
    m.open = async () => {
      m.page = await ctx.newPage();
      m.page.on('pageerror', (e) => m.errors.push(e.message)); m.page.on('dialog', (d) => d.accept().catch(() => {}));
      await m.page.goto(URL0);
      await m.page.evaluate(() => { window.__last = {}; Net.socket.on('room:state', (r) => { __last.room = r; }); Net.socket.on('game:state', (s) => { __last.game = s; __last.n = (__last.n || 0) + 1; __last.at = Date.now(); }); });
    };
    /** Điện thoại tắt màn hình: hệ điều hành đóng băng cả trang */
    m.freeze = async (on) => { m.cdp = m.cdp || await ctx.newCDPSession(m.page); if (on) { await m.cdp.send('Debugger.enable'); m.cdp.send('Runtime.evaluate', { expression: 'debugger' }).catch(() => {}); await sleep(200); } else { await m.cdp.send('Debugger.resume'); await m.cdp.send('Debugger.disable'); m.cdp = null; } };
    m.info = () => m.page.evaluate(() => ({ room: __last.room && { code: __last.room.code, host: (__last.room.players.find((p) => p.id === __last.room.hostId) || {}).name, players: __last.room.players.map((p) => p.name + (p.left ? '(rời)' : p.away ? '(vắng)' : p.connected ? '' : '(rớt)')) }, n: __last.n || 0, turn: __last.game && ((__last.game.players.find((p) => p.id === __last.game.turn) || {}).name + ':' + __last.game.phase), hosting: Net.isHosting(), gen: Net.hostInfo() && Net.hostInfo().gen, on: Net.socket.connected, conns: Net._debugHost() ? Net._debugHost().conns.size : null, warn: !document.getElementById('conn-status').classList.contains('hidden') }));
    await m.open();
    return m;
  }
  const until = async (fn, ms, what) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (await fn()) return Date.now() - t0; } catch (e) { /* */ } await sleep(250); } throw new Error('Quá giờ: ' + what); };

  async function run(kind, game) {
    const max = { tienlen: 4, samloc: 5, phom: 4, cangua: 4, oanquan: 2, loto: 10 }[game] || 6;
    const n = Math.min(N, max);
    const tag = `${kind.padEnd(5)} ${game.padEnd(8)}`;
    const ms = [];
    const log = [];
    let stopped = false;
    try {
      ms.push(...await Promise.all(Array.from({ length: n }, (_, k) => machine('May' + (k + 1)))));
      const [host] = ms;
      await host.page.click(`#game-picker [data-game="${game}"]`); await host.page.click('#btn-create');
      await host.page.waitForSelector('#screen-room:not(.hidden)', { timeout: 15000 });
      const code = (await host.page.textContent('#room-code')).trim();
      const enter = async (m) => { await m.page.fill('#inp-code', code); await m.page.click('#btn-join'); await m.page.waitForSelector('#screen-home.hidden', { state: 'attached', timeout: 25000 }); };
      for (const m of ms.slice(1)) await enter(m);
      await until(async () => (await host.info()).room.players.length === n, 8000, 'đủ người');
      if (kind === 'giai') {
        await host.page.click('[data-mode="cup"]'); await host.page.waitForSelector('.go-no');
        await host.page.evaluate((g) => new Promise((ok) => Net.socket.emit('cup:plan', { plan: { games: [g, g === 'baucua' ? 'xidach' : 'baucua'], rounds: 1 } }, ok)), game);
        await until(() => host.page.evaluate(() => !document.getElementById('btn-start').disabled), 5000, 'nút khai mạc');
      }
      await host.page.click('#btn-start');
      await Promise.all(ms.map((m) => m.page.waitForSelector('#screen-game:not(.hidden)', { timeout: 10000 })));
      const play = (m) => { m.playing = true; (async () => { while (!stopped && m.playing) { await autoPlay(m.page, await m.page.evaluate(() => (window.__last.game || {}).game).catch(() => 0) || game, 1500).catch(() => {}); if (m.page.isClosed()) return; } })(); };
      ms.forEach(play);
      await sleep(6000);
      // mọi máy trong danh sách cùng một phòng, cùng chủ, ván vẫn chạy
      const agree = async (list, ms_, host_) => {
        const t = await until(async () => {
          const a = await Promise.all(list.map((m) => m.info()));
          return a.every((x) => x.on && !x.warn && x.room && x.room.code === code && x.room.host === a[0].room.host) && a.filter((x) => x.hosting).length === 1 && (!host_ || a[0].room.host !== host_);
        }, ms_, 'mọi máy về cùng một phòng');
        const a = await Promise.all(list.map((m) => m.info()));
        const before = a.map((x) => x.n);
        await until(async () => (await Promise.all(list.map((m) => m.info()))).every((x, i) => x.n > before[i] + 1), 30000, 'ván chạy tiếp sau khi nối lại');
        return { t, host: a[0].room.host, gen: a.find((x) => x.hosting).gen, players: a[0].room.players.join(' ') };
      };
      const hands = async (m) => m.page.evaluate(() => __last.game && (__last.game.myHand || []).slice().sort().join());
      if (kind === 'choi') { await sleep(12000); log.push(await agree(ms, 5000)); }
      if (kind === 'roi') { host.playing = false; await host.page.evaluate(() => { document.getElementById('btn-leave') && 0; }); await host.page.evaluate(async () => { await new Promise((r) => Net.socket.emit('room:leave', {}, r)); await Net.leave(); }); log.push(await agree(ms.slice(1), 25000, host.name)); }
      if (kind === 'dong') { const h = await hands(ms[1]); await host.page.close({ runBeforeUnload: false }); log.push(await agree(ms.slice(1), 45000, host.name)); if (h && !(await hands(ms[1]))) throw new Error('mất bài trên tay'); }
      if (kind === 'tai') { host.playing = false; await host.page.close(); await host.open(); play(host); log.push(await agree(ms, 60000)); }
      if (kind === 'ngu') { host.playing = false; await host.freeze(true); log.push(await agree(ms.slice(1), 35000, host.name)); await sleep(4000); await host.freeze(false); play(host); log.push(await agree(ms, 35000, host.name)); }
      if (kind === 'mang') {
        await host.page.evaluate(() => { const c = [...Net._debugHost().conns]; const p = c[0].provider; window.__p = p; p.reconnect = () => {}; p.disconnect(); c.forEach((x) => x.peerConnection.close()); });
        log.push(await agree(ms.slice(1), 35000, host.name)); await host.page.evaluate(() => { delete __p.reconnect; }); log.push(await agree(ms, 35000, host.name));
      }
      if (kind === 'khach') { const g = ms[n - 1]; g.playing = false; await g.page.reload(); await g.page.evaluate(() => { window.__last = {}; Net.socket.on('room:state', (r) => { __last.room = r; }); Net.socket.on('game:state', (s) => { __last.game = s; __last.n = (__last.n || 0) + 1; }); }); play(g); log.push(await agree(ms, 40000)); g.playing = false; await g.freeze(true); await sleep(20000); await g.freeze(false); play(g); log.push(await agree(ms, 40000)); }
      if (kind === 'giai') {
        const cup = (m) => m.page.evaluate(() => __last.room.cup);
        const press = (m, k) => m.page.evaluate((k) => { const b = document.querySelector(`#cup-modal:not(.hidden) [data-cup="${k}"]:not([disabled])`); if (b) b.click(); return !!b; }, k);
        await host.page.close({ runBeforeUnload: false }); const rest = ms.slice(1);
        log.push(await agree(rest, 45000, host.name)); const boss = rest.find((m) => m.name === log[0].host);
        await until(async () => (await cup(boss)).phase === 'break', 70000, 'xong chặng 1');
        await until(async () => (await Promise.all(rest.map((m) => m.page.isVisible('#cup-modal .cup-list')))).every(Boolean), 9000, 'mọi máy thấy bảng điểm');
        const table = JSON.stringify((await cup(boss)).table.map((r) => r.total)); if (!rest.length || table === '[0]') throw new Error('không có điểm');
        await until(() => press(boss, 'next'), 5000, 'nút chặng tiếp');
        await until(async () => (await cup(boss)).phase === 'done', 60000, 'trao cúp');
        await until(async () => (await Promise.all(rest.map((m) => m.page.isVisible('#cup-modal .cup-podium')))).every(Boolean), 9000, 'mọi máy thấy bục trao cúp');
        const all = await Promise.all(rest.map((m) => m.page.evaluate(() => JSON.stringify(__last.room.cup.table) + Object.keys(Stats.exportData().events).filter((k) => k.startsWith('cup|')).join())));
        if (new Set(all).size !== 1 || !all[0].includes('cup|')) throw new Error('các máy ghi cúp khác nhau');
        await until(() => press(boss, 'close'), 5000, 'về phòng chờ'); await until(async () => (await Promise.all(rest.map((m) => m.page.isVisible('#screen-room')))).every(Boolean), 6000, 'về phòng chờ');
      }
      if (kind === 'noi') {
        await host.page.close(); log.push(await agree(ms.slice(1), 45000, host.name));
        const h2 = ms.find((m) => m.name === log[0].host); await h2.page.close();
        const rest = ms.filter((m) => m !== host && m !== h2); log.push(await agree(rest, 45000, h2.name));
        const x = await machine('KhachMoi'); ms.push(x); await enter(x); log.push(await agree([...rest, x], 20000));
      }
      const errs = ms.flatMap((m) => m.errors);
      if (errs.length) throw new Error('lỗi trang: ' + [...new Set(errs)].slice(0, 3).join(' | '));
      console.log('✅', tag, n + ' máy', log.map((l) => `${(l.t / 1000).toFixed(1)}s chủ=${l.host} đời=${l.gen} [${l.players}]`).join('  →  '));
    } catch (e) {
      bad++;
      console.log('❌', tag, e.message.split('\n')[0], JSON.stringify(log));
      if (process.env.ANH) for (const m of ms) if (!m.page.isClosed()) await m.page.screenshot({ path: path.join(process.env.ANH, `${kind}-${game}-${m.name}.png`), timeout: 3000 }).catch(() => {});
      for (const m of ms) if (!m.page.isClosed()) console.log('   ', m.name, JSON.stringify(await Promise.race([m.info().catch((x) => x.message.slice(0, 80)), sleep(1500).then(() => 'đóng băng')])), '\n        ' + (await Promise.race([m.page.evaluate(() => Net.trace()), sleep(1500).then(() => [])]).catch(() => [])).map((x) => x.replace(/^\d{8}/, '')).slice(-22).join('\n        '));
    }
    stopped = true;
    await Promise.all(ms.map((m) => m.ctx.close().catch(() => {})));
  }
  const kinds = scen === 'all' ? ['choi', 'roi', 'dong', 'tai', 'mang', 'ngu', 'khach', 'noi', 'giai'] : scen.split(',');
  for (const g of games.split(',')) for (const k of kinds) await run(k, g);
  await browser.close(); web.close();
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
