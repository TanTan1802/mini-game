mkdir -p thu/kq; node thu/may.js & sleep 1; sw_vers > thu/kq/may.txt
sudo safaridriver --enable; safaridriver -p 4777 & sleep 2
cat > /tmp/w.mjs <<'JS'
import fs from 'fs'; import cp from 'child_process'; const q = async (m, p, b) => (await (await fetch('http://127.0.0.1:4777' + p, { method: m, body: b && JSON.stringify(b) })).json()).value; const W = (t) => new Promise((r) => setTimeout(r, t));
const s = await q('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } }); console.log(JSON.stringify(s).slice(0, 300)); const P = '/session/' + s.sessionId;
await q('POST', P + '/window/rect', { width: 500, height: 900 }); const lg = () => { try { return fs.readFileSync('thu/kq/log.txt', 'utf8'); } catch (e) { return ''; } }; await q('POST', P + '/url', { url: 'http://localhost:4950/?fps&ten=a&g=tienlen' }); await W(20000); for (let i = 0; i < 12; i++) { fs.writeFileSync(`thu/kq/man-${i}.png`, Buffer.from(await q('GET', P + '/screenshot'), 'base64')); try { cp.execSync(`screencapture -x thu/kq/that-${i}.png`); } catch (e) { console.log(String(e).slice(0, 200)); } await W(2500); } await q('DELETE', P);
JS
node /tmp/w.mjs; cut -c1-300 thu/kq/log.txt; true
