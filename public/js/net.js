// Lớp kết nối dùng chung cho 2 chế độ:
//  - "server": chạy bằng `npm start` → dùng Socket.io như bình thường.
//  - "p2p":    chạy dạng web tĩnh (GitHub Pages) → máy CHỦ PHÒNG chạy luật chơi ngay trong trình duyệt
//              (dùng lại nguyên server/rooms.js + server/games/*), khách kết nối thẳng tới chủ phòng qua WebRTC (PeerJS).
// Ứng dụng chỉ thấy một đối tượng giống socket.io-client: on(ev, fn) và emit(ev, data, ack).
(function () {
  const PEER_PREFIX = 'vuicuoituan-v1-';
  const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const mode = typeof window.io === 'function' ? 'server' : 'p2p';

  // ---------- Client giống socket.io-client ----------
  class Client {
    constructor() {
      this.handlers = {};
      this.connected = false;
      this.transport = null;
      this.acks = new Map();
      this.seq = 0;
    }
    on(ev, fn) { (this.handlers[ev] = this.handlers[ev] || []).push(fn); }
    fire(ev, data) { (this.handlers[ev] || []).forEach((fn) => fn(data)); }
    emit(ev, data, ack) {
      if (!this.transport) { if (ack) ack({ error: 'Chưa kết nối tới phòng.' }); return; }
      let id = 0;
      if (ack) { id = ++this.seq; this.acks.set(id, ack); }
      this.transport.send({ t: 'ev', ev, data, id });
    }
    deliver(msg) {
      if (!msg) return;
      if (msg.t === 'ack') {
        const fn = this.acks.get(msg.id);
        if (fn) { this.acks.delete(msg.id); fn(msg.res); }
      } else if (msg.t === 'ev') this.fire(msg.ev, msg.data);
    }
    attach(transport) { this.transport = transport; this.connected = true; this.fire('connect'); }
    detach(silent) {
      this.transport = null;
      this.acks.forEach((fn) => fn({ error: 'Mất kết nối.' }));
      this.acks.clear();
      if (this.connected) { this.connected = false; if (!silent) this.fire('disconnect'); }
    }
  }

  // ---------- "Server" ảo chạy trong trình duyệt chủ phòng (giả lập API socket.io mà rooms.js dùng) ----------
  class VSocket {
    constructor(io, id, send) { this.io = io; this.id = id; this.data = {}; this.rooms = new Set(); this.h = {}; this.send = send; }
    on(ev, fn) { this.h[ev] = fn; }
    emit(ev, data) { this.send({ t: 'ev', ev, data }); }
    join(r) { this.rooms.add(r); }
    leave(r) { this.rooms.delete(r); }
    receive(msg) {
      if (!msg || msg.t !== 'ev' || msg.ev === 'disconnect') return;
      const fn = this.h[msg.ev];
      const ack = msg.id ? (res) => this.send({ t: 'ack', id: msg.id, res }) : undefined;
      if (fn) fn(msg.data, ack); else if (ack) ack({ error: 'Không hỗ trợ.' });
    }
    close() {
      if (this.closed) return;
      this.closed = true;
      this.io.sockets.sockets.delete(this.id);
      if (this.h.disconnect) this.h.disconnect();
    }
  }
  class FakeIO {
    constructor() { this.sockets = { sockets: new Map() }; this.onConn = null; this.n = 0; }
    on(ev, fn) { if (ev === 'connection') this.onConn = fn; }
    to(room) {
      return { emit: (ev, data) => { for (const s of this.sockets.sockets.values()) if (s.rooms.has(room)) s.emit(ev, data); } };
    }
    connect(send) {
      const s = new VSocket(this, 'v' + ++this.n, send);
      this.sockets.sockets.set(s.id, s);
      this.onConn(s);
      return s;
    }
  }

  // ---------- PeerJS ----------
  function peerOptions() {
    // ?peer=localhost:9000 để thử với máy chủ PeerJS riêng (mặc định dùng máy chủ công khai miễn phí của PeerJS)
    const custom = new URLSearchParams(location.search).get('peer');
    if (window.ICE) { const t = ICE.decode(new URLSearchParams(location.search).get('t') || ''); if (t) ICE.useForSession(t); } // TURN đi kèm link mời
    const q = new URLSearchParams(location.search);
    // ?relay=1: chỉ đi qua máy chủ chuyển tiếp (để thử TURN như khi hai mạng không nối thẳng được)
    const config = { iceServers: window.ICE ? ICE.servers() : [{ urls: 'stun:stun.l.google.com:19302' }] };
    if (q.get('relay') === '1') config.iceTransportPolicy = 'relay';
    const base = { debug: 0, config };
    if (!custom) return base;
    const [host, port] = custom.split(':');
    return { ...base, host, port: Number(port) || 443, path: '/', secure: location.protocol === 'https:' && !/^(localhost|127\.)/.test(host) };
  }
  /** Lỗi của PeerJS → câu dễ hiểu. */
  function friendly(e) {
    const m = {
      network: 'Mất kết nối tới máy chủ trung gian. Kiểm tra mạng rồi thử lại.',
      'server-error': 'Máy chủ trung gian đang lỗi, thử lại sau ít phút.',
      'socket-error': 'Mất kết nối tới máy chủ trung gian. Kiểm tra mạng rồi thử lại.',
      'socket-closed': 'Mất kết nối tới máy chủ trung gian. Kiểm tra mạng rồi thử lại.',
      'browser-incompatible': 'Trình duyệt này không hỗ trợ chơi online. Dùng Chrome, Safari hoặc Edge bản mới.',
      webrtc: 'Hai máy không nối được với nhau. Bấm "🌐 Kiểm tra kết nối" ở trang chủ để xem cách khắc phục.',
    }[e && e.type];
    return m ? Object.assign(new Error(m), { type: e.type }) : e;
  }

  /** Thử mạng: hỏi các máy chủ STUN/TURN, xem có nối thẳng được không. */
  async function checkNetwork(ms = 7000) {
    if (!window.RTCPeerConnection || !window.ICE) return { level: 'blocked', relay: false, srflx: 0, unsupported: true };
    const pc = new RTCPeerConnection({ iceServers: ICE.servers() });
    const cands = [];
    try {
      pc.createDataChannel('check');
      await new Promise(async (resolve) => {
        const t = setTimeout(resolve, ms);
        pc.onicecandidate = (e) => { if (e.candidate && e.candidate.candidate) cands.push(ICE.parse(e.candidate.candidate)); else { clearTimeout(t); resolve(); } };
        pc.onicegatheringstatechange = () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); resolve(); } };
        try { await pc.setLocalDescription(await pc.createOffer()); } catch (e) { clearTimeout(t); resolve(); }
      });
    } finally { pc.close(); }
    const r = ICE.classify(cands);
    r.turnTried = ICE.turns().length > 0;
    lastCheck = r;
    return r;
  }
  let lastCheck = null;

  function openPeer(id) {
    return new Promise((resolve, reject) => {
      const p = id ? new window.Peer(id, peerOptions()) : new window.Peer(peerOptions());
      const t = setTimeout(() => { p.destroy(); reject(Object.assign(new Error('Không kết nối được máy chủ trung gian. Kiểm tra mạng rồi thử lại.'), { type: 'timeout' })); }, 15000);
      p.on('open', () => { clearTimeout(t); resolve(p); });
      p.on('error', (e) => { clearTimeout(t); p.destroy(); reject(e.type === 'unavailable-id' ? e : friendly(e)); });
    });
  }
  const randomCode = () => Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // Ván của chủ phòng được lưu bền (localStorage) để tải lại trang vẫn chơi tiếp được
  const HOST_KEY = 'vct-host-snap';
  const HOST_TTL = 3 * 60 * 60 * 1000;
  const durable = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } },
  };
  function savedHost() {
    try {
      const d = JSON.parse(durable.get(HOST_KEY) || 'null');
      if (d && d.snap && d.code && Date.now() - d.t < HOST_TTL) return d;
    } catch (e) { /* hỏng: bỏ */ }
    durable.set(HOST_KEY, null);
    return null;
  }
  function saveHost() {
    if (!hostState) return;
    const snap = hostState.manager.snapshot(hostState.code);
    if (snap) durable.set(HOST_KEY, JSON.stringify({ t: Date.now(), code: hostState.code, offline: hostState.offline, snap }));
  }
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };

  const client = mode === 'server' ? window.io({ transports: ['websocket', 'polling'] }) : new Client();
  let peer = null;
  let hostState = null; // { code, io, manager, conns }
  let joinedCode = null;
  let reconnectTimer = null;
  let leaving = false;

  /**
   * Mở bàn. opts.offline: chơi một mình với máy — không cần mạng, không mời được người khác.
   * opts.restore: dữ liệu savedHost() — dựng lại ván cũ, giữ mã phòng cũ để khách tự nối lại.
   */
  async function host(opts = {}) {
    if (mode === 'server') return;
    const restoring = opts.restore || null;
    if (restoring) opts = { ...opts, offline: !!restoring.offline };
    if (!restoring && hostState && !!hostState.offline === !!opts.offline) return;
    await leave();
    if (!window.Engine || (!opts.offline && !window.Peer)) throw new Error('Thiếu thư viện kết nối.');
    let code = restoring ? restoring.code : randomCode();
    if (!opts.offline) {
      if (restoring) {
        // Máy chủ trung gian còn giữ mã cũ thêm một lúc sau khi trang đóng → thử lại đến khi nhả ra
        const until = Date.now() + 45000;
        while (!peer && Date.now() < until) {
          try { peer = await openPeer(PEER_PREFIX + code); } catch (e) {
            if (e.type !== 'unavailable-id') throw e;
            await sleep(3000);
          }
        }
      }
      for (let k = 0; k < 6 && !peer; k++) {
        code = randomCode();
        try { peer = await openPeer(PEER_PREFIX + code); } catch (e) { if (e.type !== 'unavailable-id') throw e; }
      }
      if (!peer) throw new Error('Không tạo được phòng, thử lại nhé.');
    }
    const io = new FakeIO();
    const manager = new window.Engine.RoomManager(io, { codeGen: () => code });
    if (restoring && !manager.restore(restoring.snap, code)) durable.set(HOST_KEY, null);
    // Lưu ván sau mỗi lần cập nhật (gộp các lần sát nhau)
    const broadcast = manager.broadcast.bind(manager);
    let saveT = 0;
    manager.broadcast = (room) => {
      broadcast(room);
      if (!saveT) saveT = setTimeout(() => { saveT = 0; saveHost(); }, 250);
    };
    hostState = { code, io, manager, conns: new Set(), offline: !!opts.offline, restored: !!restoring, codeChanged: !!restoring && restoring.code !== code };
    // Chủ phòng tự kết nối vào "server" của mình qua bộ nhớ (giữ thứ tự bằng microtask)
    const local = io.connect((msg) => queueMicrotask(() => client.deliver(msg)));
    client.attach({ send: (msg) => queueMicrotask(() => local.receive(msg)) });
    store.set('vct-p2p-room', null);
    if (opts.offline) return code;
    peer.on('connection', (conn) => {
      conn.on('open', () => {
        hostState.conns.add(conn);
        const vs = io.connect((msg) => { if (conn.open) conn.send(msg); });
        conn.on('data', (m) => vs.receive(m));
        const done = () => { hostState && hostState.conns.delete(conn); vs.close(); };
        conn.on('close', done);
        conn.on('error', done);
      });
    });
    // Mất kết nối máy chủ trung gian: khách đang chơi không ảnh hưởng, nhưng cần nối lại để người mới vào được
    peer.on('disconnected', () => { if (!leaving && peer && !peer.destroyed) setTimeout(() => peer && !peer.destroyed && peer.reconnect(), 1500); });
    store.set('vct-p2p-room', null);
    return code;
  }

  async function join(code) {
    if (mode === 'server') return;
    code = String(code || '').toUpperCase();
    if (hostState && hostState.code === code) return; // đang là chủ phòng này
    if (joinedCode === code && client.connected) return;
    await leave();
    joinedCode = code;
    await connectTo(code);
    store.set('vct-p2p-room', code);
  }

  async function connectTo(code) {
    if (!peer || peer.destroyed) peer = await openPeer();
    const conn = peer.connect(PEER_PREFIX + code, { reliable: true, serialization: 'json' });
    await new Promise((resolve, reject) => {
      let done = false;
      const fail = (e) => { if (done) return; done = true; clearTimeout(t); reject(e); };
      // Tìm thấy phòng (máy chủ trung gian đã chuyển lời mời) nhưng hai máy không nối thẳng được với nhau
      const iceFail = () => fail(Object.assign(new Error(`Đã tìm thấy phòng ${code} nhưng máy bạn và máy chủ phòng không nối thẳng được với nhau (thường gặp khi một bên dùng 4G hoặc mạng công ty). Cách khắc phục: một trong hai bên chuyển sang Wi-Fi, hoặc dùng máy chủ chuyển tiếp — chủ phòng thêm ở mục "🌐 Kiểm tra kết nối" rồi gửi lại link mời.`), { type: 'ice' }));
      const pcState = () => { const pc = conn.peerConnection; return pc ? pc.iceConnectionState : 'none'; };
      const t = setTimeout(() => {
        // Chủ phòng đã trả lời (có remoteDescription) mà vẫn chưa thông → lỗi đường truyền, không phải sai mã
        const pc = conn.peerConnection;
        if ((pc && pc.remoteDescription) || ['checking', 'failed', 'disconnected'].includes(pcState())) iceFail();
        else fail(new Error(`Không kết nối được tới phòng ${code}. Kiểm tra lại mã phòng, hoặc chủ phòng đã thoát.`));
      }, 20000);
      const watch = setInterval(() => {
        if (done) return clearInterval(watch);
        const pc = conn.peerConnection;
        if (pc && !pc.__vctWatch) { pc.__vctWatch = true; pc.addEventListener('iceconnectionstatechange', () => { if (pc.iceConnectionState === 'failed') iceFail(); }); }
      }, 200);
      conn.on('open', () => { if (done) return; done = true; clearTimeout(t); resolve(); });
      conn.on('error', (e) => fail(e));
      peer.on('error', (e) => fail(e.type === 'peer-unavailable' ? new Error(`Không tìm thấy phòng ${code}. Có thể chủ phòng đã thoát hoặc mã sai.`) : friendly(e)));
    });
    conn.on('data', (m) => {
      if (m && m.t === 'ev' && m.ev === 'host-away') { client.fire('host-wait', { left: WAIT_MS }); return; }
      if (m && m.t === 'ev' && m.ev === 'host-closed') {
        // Chủ phòng chủ động đóng phòng
        joinedCode = null;
        store.set('vct-p2p-room', null);
        client.detach(true);
        client.fire('host-gone');
        return;
      }
      client.deliver(m);
    });
    conn.on('close', () => {
      if (leaving || joinedCode !== code) return;
      client.detach();
      scheduleReconnect(code, Date.now());
    });
    client.attach({ send: (m) => { if (conn.open) conn.send(m); } });
  }

  // Khách mất kết nối: chờ chủ phòng quay lại tối đa 3 phút (chủ phòng có thể tải lại trang,
  // tắt màn hình hay rớt mạng chốc lát — ván được chủ phòng lưu lại nên vẫn chơi tiếp được)
  const WAIT_MS = 3 * 60 * 1000;
  function scheduleReconnect(code, startedAt) {
    clearTimeout(reconnectTimer);
    const left = WAIT_MS - (Date.now() - startedAt);
    client.fire('host-wait', { left: Math.max(0, left) });
    if (left <= 0) {
      joinedCode = null;
      store.set('vct-p2p-room', null);
      client.fire('host-gone');
      return;
    }
    reconnectTimer = setTimeout(async () => {
      if (joinedCode !== code) return;
      try {
        if (peer) { peer.destroy(); peer = null; }
        await connectTo(code);
      } catch (e) { scheduleReconnect(code, startedAt); }
    }, 3000);
  }

  async function leave() {
    if (mode === 'server') return;
    leaving = true;
    clearTimeout(reconnectTimer);
    joinedCode = null;
    store.set('vct-p2p-room', null);
    const wasHosting = !!hostState;
    if (hostState) { closeHosting(); durable.set(HOST_KEY, null); } // chủ động rời: không khôi phục nữa
    if (peer) {
      // Chủ phòng: chờ lời báo "đóng phòng" kịp gửi tới khách rồi mới huỷ kết nối
      const p = peer;
      peer = null;
      if (wasHosting) setTimeout(() => p.destroy(), 600); else p.destroy();
    }
    client.detach(true);
    leaving = false;
  }

  function closeHosting() {
    hostState.conns.forEach((c) => { try { c.send({ t: 'ev', ev: 'host-closed' }); } catch (e) { /* */ } });
    const conns = [...hostState.conns];
    hostState = null;
    setTimeout(() => conns.forEach((c) => c.close()), 300);
  }
  // Chủ phòng đóng / tải lại tab: lưu ván, báo khách "chờ chút" (không đóng phòng — mở lại là chơi tiếp)
  window.addEventListener('pagehide', () => {
    if (!hostState) return;
    saveHost();
    hostState.conns.forEach((c) => { try { c.send({ t: 'ev', ev: 'host-away' }); } catch (e) { /* */ } });
  });
  document.addEventListener('visibilitychange', () => {
    if (!hostState) return;
    if (document.visibilityState === 'hidden') saveHost();
    // Quay lại từ nền: máy chủ trung gian có thể đã ngắt → nối lại để khách tìm thấy phòng
    else if (peer && !peer.destroyed && peer.disconnected) { try { peer.reconnect(); } catch (e) { /* */ } }
  });

  window.Net = {
    mode,
    socket: client,
    host,
    join,
    leave,
    isHosting: () => !!hostState,
    isOffline: () => !!(hostState && hostState.offline),
    savedRoom: () => store.get('vct-p2p-room'),
    savedHost,
    hostInfo: () => hostState && { code: hostState.code, restored: hostState.restored, codeChanged: hostState.codeChanged },
    checkNetwork,
    lastCheck: () => lastCheck,
    _debugHost: () => hostState, // dùng cho test tự động
  };
})();
