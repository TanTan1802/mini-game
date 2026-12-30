mkdir -p thu/kq; node thu/may.js & node thu/may.js cu/dist-pages 4951 & sleep 1; sw_vers > thu/kq/may.txt
sudo safaridriver --enable; safaridriver -p 4777 & sleep 2
cat > /tmp/w.mjs <<'JS'
import fs from 'fs'; import cp from 'child_process'; const q = async (m, p, b) => (await (await fetch('http://127.0.0.1:4777' + p, { method: m, body: b && JSON.stringify(b) })).json()).value; const W = (t) => new Promise((r) => setTimeout(r, t));
const s = await q('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } }); console.log(JSON.stringify(s).slice(0, 300)); const P = '/session/' + s.sessionId;
await q('POST', P + '/window/rect', { width: 500, height: 900 }); const lg = () => { try { return fs.readFileSync('thu/kq/log.txt', 'utf8'); } catch (e) { return ''; } }; const go = (u) => q('POST', P + '/url', { url: u }); const chup = (n) => { try { cp.execSync(`screencapture -x thu/kq/that-${n}.png`); } catch (e) { console.log(String(e).slice(0, 200)); } }; const H = 'http://localhost:4950/';
await go(H + 'trong'); await W(2500); chup('moc');
for (const [t, c] of [['cu', 4951], ['moi', 4950]]) { await go(`http://localhost:${c}/?fps&ten=${t}&g=tienlen&p3=on`); for (let i = 0; i < 40; i++) { await W(1500); if (lg().includes(t + ' đủ 4')) break; } chup(t); try { cp.execSync(`screencapture -v -x -V 32 -R0,25,500,740 thu/kq/${t}.mov`, { timeout: 60000 }); } catch (e) { console.log(String(e).slice(0, 300)); } }
await q('DELETE', P);
JS
node /tmp/w.mjs; cut -c1-300 thu/kq/log.txt; true
