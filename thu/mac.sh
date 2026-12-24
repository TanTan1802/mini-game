mkdir -p thu/kq; node thu/may.js & node thu/may.js cu/dist-pages 4951 & sleep 1; sw_vers > thu/kq/may.txt
sudo safaridriver --enable; safaridriver -p 4777 & sleep 2
cat > /tmp/w.mjs <<'JS'
import fs from 'fs'; import cp from 'child_process'; const q = async (m, p, b) => (await (await fetch('http://127.0.0.1:4777' + p, { method: m, body: b && JSON.stringify(b) })).json()).value; const W = (t) => new Promise((r) => setTimeout(r, t));
const s = await q('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'safari' } } }); console.log(JSON.stringify(s).slice(0, 300)); const P = '/session/' + s.sessionId;
await q('POST', P + '/window/rect', { width: 500, height: 900 }); const lg = () => { try { return fs.readFileSync('thu/kq/log.txt', 'utf8'); } catch (e) { return ''; } }; const go = (u) => q('POST', P + '/url', { url: u }); const chup = (n) => { try { cp.execSync(`screencapture -x thu/kq/that-${n}.png`); } catch (e) { console.log(String(e).slice(0, 200)); } }; const H = 'http://localhost:4950/';
await go(H + 'trong'); await W(2500); chup('a-moc');
await go(H + '?sanh&p3=off'); await W(5000); chup('b-sanh-tat3d');
await go(H + '?ten=tat&g=tienlen&p3=off'); for (let i = 0; i < 4; i++) { await W(4000); chup('c-ban-tat3d-' + i); }
await go(H + '?sanh&p3=on'); for (let i = 0; i < 3; i++) { await W(4000); chup('d-sanh-3d-' + i); }
await go(H + '?fps&ten=moi&g=tienlen&p3=on'); for (let i = 0; i < 16; i++) { await W(2500); chup('e-moi-' + String(i).padStart(2, 0)); }
await go(H + 'trong'); await W(2500); chup('f-moc-lai');
await go('http://localhost:4951/?fps&ten=cu&g=tienlen&p3=on'); for (let i = 0; i < 12; i++) { await W(2500); chup('g-cu-' + String(i).padStart(2, 0)); }
await q('DELETE', P);
JS
node /tmp/w.mjs; cut -c1-300 thu/kq/log.txt; true
