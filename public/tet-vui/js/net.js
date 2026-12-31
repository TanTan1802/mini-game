// Kết nối các máy trực tiếp với nhau (WebRTC qua PeerJS). Không có máy chủ riêng, không lưu dữ liệu.
const PREFIX = 'tetvui-2027-';
const store = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* chế độ riêng tư */ } },
  del(k) { try { sessionStorage.removeItem(k); } catch { /* chế độ riêng tư */ } },
};
const rand = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
const myToken = store.get('token') || rand(20);
store.set('token', myToken);
const newPeer = id => new Peer(id, { ...(window.TET_PEER || {}) });

// cb: state(view), tick(dữ liệu trận đấu), me(pid), status(text|null), fail(text)
class HostNet {
  constructor(me, cb, { solo = false, saved = null } = {}) {
    this.cb = cb; this.solo = solo; this.conns = new Map(); this.closed = false; this.tries = 0;
    this.game = new Game(saved?.code || rand(5), () => this.push(), k => this.broadcast({ t: 'k', k }), saved);
    this.pid = this.game.join(myToken, me.name, me.av);
    cb.me(this.pid);
    if (!solo) { cb.status('Đang mở phòng…'); this.open(); this.beat = setInterval(() => this.check(), 5000); }
    this.push();
  }
  open() {
    if (this.closed) return;
    const peer = this.peer = newPeer(PREFIX + this.game.code);
    peer.on('open', () => { this.tries = 0; this.cb.status(null); });
    peer.on('connection', c => this.accept(c));
    peer.on('disconnected', () => {
      if (this.closed || peer !== this.peer || peer.destroyed) return;
      this.cb.status('Mất mạng, đang nối lại…');
      setTimeout(() => { if (!this.closed && peer === this.peer && !peer.destroyed && peer.disconnected) peer.reconnect(); }, 2500);
    });
    peer.on('error', e => {
      if (this.closed || peer !== this.peer) return;
      if (['network', 'server-error', 'socket-error', 'socket-closed', 'unavailable-id'].includes(e.type)) {
        // Vừa tải lại trang thì mã phòng cũ cần vài giây mới dùng lại được
        if (++this.tries > 15) return this.cb.status('Chưa kết nối được máy chủ ghép phòng. Kiểm tra mạng rồi tải lại trang.');
        this.cb.status('Đang mở lại phòng…');
        if (peer.destroyed || !peer.open) { peer.destroy(); setTimeout(() => this.open(), 3000); }
      } else if (e.type === 'browser-incompatible') this.cb.status('Trình duyệt này không hỗ trợ chơi chung. Hãy mở bằng Chrome hoặc Safari.');
    });
  }
  accept(c) {
    const info = { pid: null, seen: Date.now() };
    this.conns.set(c, info);
    c.on('data', m => {
      info.seen = Date.now();
      if (!m || typeof m !== 'object') return;
      if (m.t === 'join') {
        const pid = this.game.join(m.token, m.name, m.av);
        if (!pid) { c.send({ t: 'full' }); return; }
        for (const [o, i] of this.conns) if (o !== c && i.pid === pid) { i.pid = null; o.close(); }
        info.pid = pid; c.send({ t: 'me', pid }); this.push(); if (this.game.sim) c.send({ t: 'k', k: this.game.full() });
      } else if (m.t === 'ping') { c.send({ t: 'pong' }); if (info.pid) this.game.setOnline(info.pid, true); }
      else if (info.pid) this.game.act(info.pid, m);
    });
    const bye = () => { this.conns.delete(c); if (info.pid) this.game.setOnline(info.pid, false); };
    c.on('close', bye); c.on('error', bye);
  }
  check() {
    for (const i of this.conns.values()) if (i.pid && Date.now() - i.seen > 20000) this.game.setOnline(i.pid, false);
  }
  broadcast(m) {
    for (const [c, i] of this.conns) if (i.pid && c.open) c.send(m);
    if (m.t === 'k') this.cb.tick(m.k);
  }
  push() {
    if (this.closed || !this.game) return;
    for (const [c, i] of this.conns) if (i.pid && c.open) c.send({ t: 's', s: this.game.view(i.pid) }); // mỗi người chỉ thấy bài của mình
    if (!this.solo) store.set('host', this.game);
    this.cb.state(structuredClone(this.game.view(this.pid)));
  }
  send(m) { this.game.act(this.pid, m); }
  wake() { if (this.peer && !this.peer.destroyed && this.peer.disconnected) this.peer.reconnect(); }
  close() {
    this.broadcast({ t: 'end' }); this.closed = true; this.game.halt(); clearInterval(this.beat); store.del('host');
    setTimeout(() => this.peer?.destroy(), 300);
  }
}

class GuestNet {
  constructor(code, me, cb) {
    this.code = code; this.me = me; this.cb = cb; this.joined = false; this.closed = false; this.tries = 0;
    cb.status('Đang gõ cửa phòng ' + code + '…');
    this.open();
    this.beat = setInterval(() => {
      if (this.conn?.open) this.conn.send({ t: 'ping' });
      if (this.joined && !document.hidden && Date.now() - this.seen > 16000) this.retry();
    }, 4000);
  }
  open() {
    if (this.closed) return;
    this.pending = false; this.seen = Date.now();
    this.peer?.destroy();
    const peer = this.peer = newPeer();
    const slow = setTimeout(() => { if (peer === this.peer && !this.conn?.open) this.retry(); }, 15000);
    peer.on('open', () => {
      if (peer !== this.peer) return;
      const c = this.conn = peer.connect(PREFIX + this.code, { reliable: true });
      c.on('open', () => { clearTimeout(slow); c.send({ t: 'join', token: myToken, ...this.me }); });
      c.on('data', m => {
        if (c !== this.conn || this.closed) return;
        this.seen = Date.now();
        if (m.t === 'me') { this.joined = true; this.tries = 0; this.cb.me(m.pid); this.cb.status(null); }
        else if (m.t === 's') this.cb.state(m.s);
        else if (m.t === 'k') this.cb.tick(m.k);
        else if (m.t === 'full') this.stop(`Phòng đã đủ ${MAX_PLAYERS} người rồi.`);
        else if (m.t === 'end') this.stop('Chủ phòng đã đóng phòng. Hẹn ván sau nhé!');
      });
      c.on('close', () => { if (c === this.conn) this.retry(); });
      c.on('error', () => { if (c === this.conn) this.retry(); });
    });
    peer.on('error', e => {
      if (peer !== this.peer) return;
      clearTimeout(slow);
      if (e.type === 'browser-incompatible') return this.stop('Trình duyệt này không hỗ trợ chơi chung. Hãy mở link bằng Chrome hoặc Safari.');
      if (e.type === 'peer-unavailable' && !this.joined && this.tries >= 2) return this.stop(`Không tìm thấy phòng ${this.code}. Kiểm tra lại mã, hoặc nhờ chủ phòng mở app lên.`);
      if (this.joined && this.conn?.open) return; // chỉ mất máy chủ ghép phòng, vẫn chơi được
      this.retry();
    });
  }
  retry() {
    if (this.closed || this.pending) return;
    if (++this.tries > 20) return this.stop('Không nối được với chủ phòng. Thử đổi Wi-Fi/4G rồi vào lại nhé.');
    this.pending = true; this.cb.status(this.joined ? 'Mất kết nối, đang vào lại…' : 'Đang thử lại…');
    setTimeout(() => this.open(), 2500);
  }
  send(m) { if (this.conn?.open) this.conn.send(m); }
  wake() { this.seen = Date.now(); if (this.conn?.open) this.conn.send({ t: 'ping' }); else if (this.joined) this.retry(); }
  stop(text) { this.close(); this.cb.fail(text); }
  close() { this.closed = true; clearInterval(this.beat); this.peer?.destroy(); }
}
