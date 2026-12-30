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
      if (ev === 'hello' && data) this.playerId = data.playerId; // để biết mình đứng thứ mấy trong danh sách kế vị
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
      let opened = false;
      p.on('open', () => { opened = true; clearTimeout(t); resolve(p); });
      // Mở xong rồi thì lỗi đến muộn (gọi một địa chỉ không có ai, máy chủ trung gian rớt) không được huỷ các kết nối đang tốt
      p.on('error', (e) => { if (opened) return; clearTimeout(t); p.destroy(); reject(e.type === 'unavailable-id' ? e : friendly(e)); });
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
    if (snap) durable.set(HOST_KEY, JSON.stringify({ t: Date.now(), code: hostState.code, gen: hostState.gen, offline: hostState.offline, snap }));
  }
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };

  const client = mode === 'server' ? window.io({ transports: ['websocket', 'polling'] }) : new Client();
  let peer = null; // kết nối tới máy chủ trung gian (chủ phòng: mang mã phòng; khách: mã ngẫu nhiên)
  let hostState = null; // { code, gen, io, manager, conns, door }
  let guest = null; // { code, gen, heirs, snap, conn, seen, pinged }
  let joinedCode = null;
  let seekId = 0;
  let leaving = false;
  const now = () => Date.now();
  const trace = []; // nhật ký kết nối (100 dòng cuối) để tìm lỗi: Net.trace()
  const note = (...a) => { trace.push([now(), ...a].join(' ')); if (trace.length > 100) trace.shift(); };

  /* ---------- Tự chuyển chủ phòng ----------
   * Sau mỗi nước đi, chủ phòng gửi cho mọi khách bản lưu ván + thứ tự kế vị. Mất chủ phòng thì người kế vị dựng lại ván từ bản lưu.
   * Mỗi lần đổi chủ là một "đời" (gen): đời 0 dùng địa chỉ CODE, đời n dùng CODE-gn. Máy chủ trung gian chỉ cho một máy giữ mỗi địa chỉ
   * nên địa chỉ của đời kế tiếp chính là ổ khoá: hai người cùng nhận vai thì chỉ một người được, người kia vào làm khách.
   * Chủ mới còn giữ thêm địa chỉ gốc CODE ("cửa") để link mời cũ vẫn vào được.
   * Chủ cũ sống lại (điện thoại sáng màn hình, có mạng lại) sẽ dò xem có đời mới chưa; có rồi thì tự vào làm khách. */
  const idOf = (code, gen) => PEER_PREFIX + code + (gen ? '-g' + gen : '');
  const WAIT_MS = 3 * 60 * 1000; // chờ tối đa bao lâu
  const PING_MS = 2500;
  const GUEST_LOST = 9000; // khách không nghe gì từ chủ phòng
  const HOST_LOST = 15000; // chủ phòng không nghe gì từ khách
  const GRACE = { handover: 0, away: 8000, lost: 7000, moved: Infinity };

  // Kênh JSON của PeerJS từ chối tin trên 16 KB (bản lưu ván, bảng xếp hạng lớn) → chia nhỏ
  const PART = 4000;
  let partId = 0;
  function sendTo(conn, msg) {
    if (!conn.open) return;
    try {
      const s = JSON.stringify(msg);
      if (s.length <= PART) { conn.send(msg); return; }
      const id = ++partId;
      const n = Math.ceil(s.length / PART);
      for (let i = 0; i < n; i++) conn.send({ t: 'part', id, i, n, s: s.slice(i * PART, (i + 1) * PART) });
    } catch (e) { /* vừa ngắt */ }
  }
  /** Trả về tin hoàn chỉnh, hoặc null nếu còn chờ phần sau. */
  function receive(conn, m) {
    if (!m || m.t !== 'part') return m;
    if (!conn.__part || conn.__part.id !== m.id) conn.__part = { id: m.id, a: [] };
    conn.__part.a[m.i] = m.s;
    if (m.i !== m.n - 1) return null;
    const s = conn.__part.a.join('');
    conn.__part = null;
    try { return JSON.parse(s); } catch (e) { return null; }
  }

  /** Gọi cùng lúc nhiều địa chỉ; ai mở trước thì dùng (chờ thêm chút để ưu tiên đời mới nhất, đứng đầu danh sách). */
  function dialAny(p, ids, ms, metadata, later) {
    return new Promise((resolve) => {
      const res = { conn: null, id: null, answered: false, gone: new Set(), error: null };
      const conns = new Map();
      const timers = [];
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        timers.forEach(clearTimeout);
        p.off('error', onErr);
        for (const id of ids) { const c = conns.get(id); if (c && c.open) { res.conn = c; res.id = id; break; } }
        conns.forEach((c) => {
          const pc = c.peerConnection;
          if (pc && pc.remoteDescription) res.answered = true;
          if (c !== res.conn) { try { c.close(); } catch (e) { /* */ } }
        });
        resolve(res);
      };
      const lost = (id) => { res.gone.add(id); if (res.gone.size === ids.length) finish(); };
      const onErr = (e) => {
        if (e.type === 'peer-unavailable') { const id = ids.find((x) => String(e.message).endsWith(' ' + x)); if (id) lost(id); } else { res.error = friendly(e); if (p.disconnected || p.destroyed) finish(); }
      };
      p.on('error', onErr);
      const call = (id) => {
        if (done) return;
        const c = p.connect(id, { reliable: true, serialization: 'json', metadata });
        if (!c) return lost(id);
        conns.set(id, c);
        c.__early = [];
        c.__hold = (m) => c.__early.push(m);
        c.on('data', c.__hold);
        c.on('open', () => { if (id === ids[0]) finish(); else timers.push(setTimeout(finish, 350)); });
        c.on('error', (e) => { const pc = c.peerConnection; if (pc && pc.remoteDescription) res.answered = true; res.error = e; });
        c.on('close', () => { if (!done && !c.open) lost(id); });
      };
      ids.forEach((id, k) => { if (later && k < later.n) timers.push(setTimeout(() => call(id), later.ms)); else call(id); });
      timers.push(setTimeout(finish, ms));
    });
  }

  /** Nghe tin của kết nối do dialAny mở, kể cả tin đã tới trong lúc còn đang chọn. */
  function listen(conn, fn) {
    if (conn.__hold) { conn.off('data', conn.__hold); conn.__hold = null; }
    conn.on('data', fn);
    (conn.__early || []).splice(0).forEach(fn);
  }

  // ---------- Chủ phòng ----------
  const humansOf = () => { const s = new Set(); hostState.conns.forEach((c) => { if (c.open && c.__vs && c.__vs.data.playerId) s.add(c.__vs.data.playerId); }); return s; };
  const roomOf = () => hostState && hostState.manager.rooms.get(hostState.code);
  /** Thứ tự kế vị: khách đang nối, máy chạy bản hiểu được việc chuyển chủ; ai được phòng chọn làm chủ thì đứng đầu */
  function heirsOf() {
    const room = roomOf();
    const l = [];
    hostState.conns.forEach((c) => {
      const id = c.open && c.__pong && c.__vs && c.__vs.data.playerId;
      if (id && room && room.players.some((p) => p.id === id && !p.left) && !l.includes(id)) l.push(id);
    });
    if (room) l.sort((a, b) => (b === room.hostId) - (a === room.hostId));
    return l;
  }
  function sendBackup() {
    const snap = hostState && !hostState.offline && hostState.conns.size ? hostState.manager.snapshot(hostState.code) : null;
    if (!snap) return;
    const msg = { t: 'bak', gen: hostState.gen, heirs: heirsOf(), snap };
    hostState.conns.forEach((c) => { if (c.__pong) sendTo(c, msg); });
  }

  function startHosting({ code, gen = 0, offline = false, snap = null, main = null, me = null }) {
    const io = new FakeIO();
    // Máy này đang mất mạng: khoan coi người khác là vắng mặt (có thể chính họ đang chơi tiếp với chủ phòng mới)
    const canAway = () => offline || !!(peer && peer.open && navigator.onLine !== false);
    const manager = new window.Engine.RoomManager(io, { codeGen: () => code, canAway, awayMs: Number(new URLSearchParams(location.search).get('vang')) || 0 /* ?vang=ms: rút ngắn khi thử */ });
    let restored = null;
    if (snap) {
      restored = manager.restore(snap, code);
      if (!restored) durable.set(HOST_KEY, null);
      else if (me && restored.players.some((p) => p.id === me)) {
        if (restored.hostId !== me) { restored.hostId = me; const p = restored.players.find((x) => x.id === me); manager.chatSystem(restored, `👑 ${p.name} trở thành chủ phòng.`); }
      }
    }
    // Lưu ván + gửi bản lưu cho khách sau mỗi lần cập nhật (gộp các lần sát nhau)
    const broadcast = manager.broadcast.bind(manager);
    let saveT = 0;
    let bakT = 0;
    const st = { code, gen, io, manager, conns: new Set(), offline, restored: !!snap, codeChanged: false, door: null, doorAt: 0, probeAt: now(), lostAt: snap ? now() : 0, reAt: 0 };
    manager.broadcast = (room) => {
      broadcast(room);
      if (hostState !== st) return;
      if (!saveT) saveT = setTimeout(() => { saveT = 0; if (hostState === st) saveHost(); }, 250);
      if (!bakT) bakT = setTimeout(() => { bakT = 0; if (hostState === st) sendBackup(); }, 20);
    };
    hostState = st;
    note('làm chủ', code, 'đời', gen);
    if (main) { peer = main; acceptOn(main); }
    // Chủ phòng tự kết nối vào "server" của mình qua bộ nhớ (giữ thứ tự bằng microtask)
    const local = io.connect((msg) => queueMicrotask(() => { if (hostState === st) client.deliver(msg); }));
    store.set('vct-p2p-room', null);
    client.attach({ send: (msg) => queueMicrotask(() => local.receive(msg)) });
  }

  function acceptOn(p) {
    p.on('connection', (conn) => {
      conn.on('open', () => {
        const st = hostState;
        if (!st) { conn.close(); return; }
        const probe = conn.metadata && conn.metadata.probe;
        if (probe) { // chủ phòng đời cũ dò xem ai đang giữ phòng
          sendTo(conn, { t: 'probe', gen: st.gen, humans: humansOf().size });
          conn.on('data', (m) => { if (m && m.t === 'yield' && hostState === st) demote(m.gen); });
          return;
        }
        st.conns.add(conn);
        conn.__seen = now();
        const vs = st.io.connect((msg) => sendTo(conn, msg));
        conn.__vs = vs;
        note('khách nối');
        sendTo(conn, { t: 'ping' });
        conn.on('data', (raw) => {
          conn.__seen = now();
          const m = receive(conn, raw);
          if (!m) return;
          if (m.t === 'pong') { if (!conn.__pong) { conn.__pong = true; sendBackup(); } return; }
          vs.receive(m);
        });
        const done = () => {
          if (!st.conns.delete(conn)) return;
          note('khách rớt', vs.data.playerId, 'im', now() - conn.__seen);
          if (vs.data.playerId && st.manager.playerRoom.has(vs.data.playerId)) st.lostAt = now(); // rớt chứ không phải tự rời
          if (hostState === st) { vs.close(); sendBackup(); }
        };
        conn.__done = done;
        conn.on('close', done);
        conn.on('error', done);
      });
    });
  }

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
    if (opts.offline) {
      const code = restoring ? restoring.code : randomCode();
      startHosting({ code, offline: true, snap: restoring && restoring.snap });
      return code;
    }
    let code = restoring ? restoring.code : randomCode();
    let gen = restoring ? restoring.gen || 0 : 0;
    let main = null;
    if (restoring) {
      const asGuest = async (ids) => {
        const p = await openPeer();
        const r = await dialAny(p, ids, 6500);
        if (!r.conn) { p.destroy(); return false; }
        durable.set(HOST_KEY, null);
        peer = p;
        joinedCode = code;
        guest = { code, gen, heirs: [], snap: null };
        attachGuest(r.conn);
        store.set('vct-p2p-room', code);
        return true;
      };
      const next = [idOf(code, gen + 3), idOf(code, gen + 2), idOf(code, gen + 1)];
      // Đóng trang đã lâu: có thể người khác đã làm chủ phòng → vào làm khách, không mở phòng thứ hai
      if (now() - restoring.t > 6000 && await asGuest(next)) return code;
      // Máy chủ trung gian còn giữ mã cũ thêm một lúc sau khi trang đóng → thử lại đến khi nhả ra
      const until = now() + 60000;
      while (!main && now() < until) {
        try { main = await openPeer(idOf(code, gen)); } catch (e) {
          if (e.type !== 'unavailable-id') throw e;
          if (await asGuest([...next, idOf(code, 0)])) return code;
          await sleep(1000);
        }
      }
    }
    for (let k = 0; k < 6 && !main; k++) {
      code = randomCode();
      gen = 0;
      try { main = await openPeer(idOf(code, 0)); } catch (e) { if (e.type !== 'unavailable-id') throw e; }
    }
    if (!main) throw new Error('Không tạo được phòng, thử lại nhé.');
    startHosting({ code, gen, snap: restoring && restoring.snap, main });
    hostState.codeChanged = !!restoring && restoring.code !== code;
    return code;
  }

  /** Dò xem đã có chủ phòng đời sau chưa. Ai đang có nhiều người hơn thì giữ phòng. */
  async function probe() {
    const st = hostState;
    if (!st || st.offline || st.probing) return;
    st.probing = true;
    st.probeAt = now();
    let own = null; // địa chỉ của mình đã bị chủ mới giữ (hoặc chưa nối lại được): dò bằng một địa chỉ tạm
    try {
      if (!peer || !peer.open) own = await openPeer();
      if (hostState !== st) return;
      const mine = humansOf().size;
      const r = await dialAny(own || peer, [3, 2, 1].map((k) => idOf(st.code, st.gen + k)), 7000, { probe: true });
      note('dò', r.conn ? 'thấy ' + r.id.slice(-7) : 'không thấy', r.answered ? 'có trả lời' : '', r.gone.size);
      if (!r.conn) return;
      const theirs = await new Promise((ok) => { listen(r.conn, (m) => ok(m && m.t === 'probe' ? m : null)); setTimeout(() => ok(null), 4000); });
      if (hostState !== st || !theirs) { r.conn.close(); return; }
      if (mine > theirs.humans) { sendTo(r.conn, { t: 'yield', gen: st.gen }); setTimeout(() => r.conn.close(), 500); } else { r.conn.close(); demote(theirs.gen); }
    } catch (e) { /* chưa có mạng: lần sau dò lại */ } finally { st.probing = false; if (own) setTimeout(() => own.destroy(), 700); }
  }

  /** Đã có người khác làm chủ phòng: thôi giữ phòng, dẫn khách của mình (nếu có) sang và vào làm khách. */
  function demote(toGen) {
    note('nhường cho đời', toGen);
    const st = hostState;
    if (!st) return;
    dropHosting(st, { t: 'ev', ev: 'moved', data: { gen: toGen } });
    joinedCode = st.code;
    store.set('vct-p2p-room', st.code);
    guest = { code: st.code, gen: Math.max(0, toGen - 1), heirs: [], snap: null };
    client.fire('host-passed');
    seek('moved');
  }

  /** Thôi làm chủ phòng: báo khách một câu cuối rồi đóng mọi kết nối. */
  function dropHosting(st, last) {
    hostState = null;
    durable.set(HOST_KEY, null);
    st.manager.stop();
    const conns = [...st.conns];
    st.conns.clear();
    conns.forEach((c) => sendTo(c, last));
    const p = peer;
    peer = null;
    setTimeout(() => { conns.forEach((c) => c.close()); if (p) p.destroy(); if (st.door) st.door.destroy(); }, 600);
  }

  // ---------- Khách ----------
  async function join(code) {
    if (mode === 'server') return;
    code = String(code || '').toUpperCase();
    if (hostState && hostState.code === code) return; // đang là chủ phòng này
    if (joinedCode === code && client.connected) return;
    await leave();
    joinedCode = code;
    try {
      if (!peer || peer.destroyed || peer.disconnected) peer = await openPeer();
      // Thường chủ phòng ở địa chỉ gốc; phòng vừa đổi chủ mà địa chỉ gốc chưa nhả ra thì gọi thẳng các đời sau
      const ids = [idOf(code, 3), idOf(code, 2), idOf(code, 1), idOf(code, 0)];
      const r = await dialAny(peer, ids, 20000, undefined, { n: 3, ms: 2500 });
      if (joinedCode !== code) { if (r.conn) r.conn.close(); throw new Error('Đã huỷ.'); }
      if (!r.conn) {
        // Chủ phòng đã trả lời mà vẫn chưa thông → lỗi đường truyền, không phải sai mã
        if (r.answered) throw Object.assign(new Error(`Đã tìm thấy phòng ${code} nhưng máy bạn và máy chủ phòng không nối thẳng được với nhau (thường gặp khi một bên dùng 4G hoặc mạng công ty). Cách khắc phục: một trong hai bên chuyển sang Wi-Fi, hoặc dùng máy chủ chuyển tiếp — chủ phòng thêm ở mục "🌐 Kiểm tra kết nối" rồi gửi lại link mời.`), { type: 'ice' });
        if (r.gone.size === ids.length) throw new Error(`Không tìm thấy phòng ${code}. Có thể chủ phòng đã thoát hoặc mã sai.`);
        throw r.error || new Error(`Không kết nối được tới phòng ${code}. Kiểm tra lại mã phòng, hoặc chủ phòng đã thoát.`);
      }
      guest = { code, gen: 0, heirs: [], snap: null };
      attachGuest(r.conn);
      store.set('vct-p2p-room', code);
    } catch (e) { if (joinedCode === code) joinedCode = null; throw e; }
  }

  function attachGuest(conn) {
    const g = guest;
    g.conn = conn;
    g.seen = now();
    g.pinged = false;
    const lost = (why) => { if (guest === g && g.conn === conn && !leaving) { g.conn = null; try { conn.close(); } catch (e) { /* */ } seek(why); } };
    g.lost = lost;
    listen(conn, (raw) => {
      if (guest !== g || g.conn !== conn) return;
      g.seen = now();
      const m = receive(conn, raw);
      if (!m) return;
      if (m.t === 'ping') { g.pinged = true; sendTo(conn, { t: 'pong' }); return; }
      if (m.t === 'bak') { g.gen = m.gen; g.heirs = m.heirs; g.snap = m.snap; return; }
      if (m.t === 'ev' && m.ev === 'host-away') { g.away = now(); client.fire('host-wait', { left: WAIT_MS, away: true }); return; }
      if (m.t === 'ev' && m.ev === 'handover') return lost('handover');
      if (m.t === 'ev' && m.ev === 'moved') { g.gen = Math.max(0, m.data.gen - 1); g.snap = null; return lost('moved'); }
      if (m.t === 'ev' && m.ev === 'host-closed') { giveUp(); return; } // chủ phòng chủ động đóng phòng
      client.deliver(m);
    });
    conn.on('close', () => lost(g.away && now() - g.away < 5000 ? 'away' : 'lost'));
    client.attach({ send: (m) => sendTo(conn, m) });
  }

  function giveUp() {
    seekId++;
    joinedCode = null;
    guest = null;
    store.set('vct-p2p-room', null);
    client.detach(true);
    client.fire('host-gone');
  }

  /** Mất chủ phòng: vừa tìm (chủ cũ quay lại, hoặc chủ mới), vừa chờ tới lượt mình nhận vai. */
  async function seek(why) {
    const g = guest;
    const my = ++seekId;
    const t0 = now();
    const idx = g.heirs.indexOf(client.playerId);
    const alive = () => seekId === my && guest === g && !leaving;
    let due = idx < 0 || !g.snap ? Infinity : t0 + GRACE[why] + idx * 7000;
    let tried = why === 'handover';
    client.detach();
    note('mất chủ', why, 'đời', g.gen, 'thứ', idx);
    const status = () => { if (alive()) client.fire('host-wait', { left: Math.max(0, WAIT_MS - (now() - t0)), moving: true }); };
    const ticker = setInterval(status, 1000);
    status();
    try {
      while (alive()) {
        if (now() - t0 > WAIT_MS) { giveUp(); return; }
        if (now() >= due && tried) {
          if (await takeOver(g, alive)) return;
          if (!alive()) return;
          due = now() + 9000; // có người giành trước: tìm họ
        }
        try {
          if (!peer || peer.destroyed || peer.disconnected) { if (peer) peer.destroy(); peer = null; const p = await openPeer(); if (!alive()) { p.destroy(); return; } peer = p; }
        } catch (e) { tried = false; await sleep(1500); continue; } // chính máy này đang mất mạng: có mạng lại phải tìm trước đã
        const ids = [g.gen + 2, g.gen + 1, g.gen, 0].filter((x, i, a) => a.indexOf(x) === i).map((x) => idOf(g.code, x));
        const r = await dialAny(peer, ids, tried ? Math.min(8000, Math.max(2500, due - now())) : 6000);
        if (!alive()) { if (r.conn) r.conn.close(); return; }
        note('tìm', r.conn ? 'được ' + r.id.slice(-7) : 'không', r.answered ? 'có trả lời' : '', 'vắng', r.gone.size, r.error ? r.error.type || r.error.message : '');
        if (r.conn) { g.away = 0; attachGuest(r.conn); return; }
        tried = !r.error || r.error.type !== 'network';
        // Có máy trả lời (chủ phòng còn sống, chỉ là đường truyền chưa thông): không giành vai
        if (r.answered) due = Math.max(due, now() + 9000);
        await sleep(400);
      }
    } finally { clearInterval(ticker); }
  }

  async function takeOver(g, alive) {
    const gen = g.gen + 1;
    let main;
    try { main = await openPeer(idOf(g.code, gen)); } catch (e) { return false; }
    if (!alive()) { main.destroy(); return true; }
    const old = peer;
    if (old) old.destroy();
    seekId++;
    guest = null;
    joinedCode = null;
    startHosting({ code: g.code, gen, snap: g.snap, main, me: client.playerId });
    client.fire('host-mine');
    return true;
  }

  async function leave() {
    if (mode === 'server') return;
    leaving = true;
    seekId++;
    joinedCode = null;
    store.set('vct-p2p-room', null);
    if (hostState) {
      // Chủ động rời: giao phòng cho người kế vị (nếu còn ai), không khôi phục ở máy này nữa
      const heirs = heirsOf();
      if (heirs.length) sendBackup();
      dropHosting(hostState, { t: 'ev', ev: heirs.length ? 'handover' : 'host-closed' });
    } else if (peer) { peer.destroy(); peer = null; }
    guest = null;
    client.detach(true);
    leaving = false;
  }

  // ---------- Nhịp kiểm tra: hai bên hỏi thăm nhau, vì điện thoại tắt màn hình thì kết nối "chết" mà không báo ----------
  let lastTick = now();
  function tick() {
    const t = now();
    const slept = t - lastTick > PING_MS * 2.4; // chính máy này vừa ngủ dậy
    lastTick = t;
    if (slept) note('vừa ngủ dậy');
    const st = hostState;
    if (st && !st.offline) {
      for (const c of [...st.conns]) {
        if (slept) c.__seen = t;
        if (c.__pong && t - c.__seen > HOST_LOST) { c.__done(); c.close(); } else sendTo(c, { t: 'ping' });
      }
      // Máy chủ trung gian ngắt: khách đang chơi không ảnh hưởng, nhưng phải nối lại để người khác tìm thấy phòng
      if (peer && peer.disconnected && !peer.destroyed && t - st.reAt > 4000) { st.reAt = t; try { peer.reconnect(); } catch (e) { /* */ } }
      if (st.gen > 0 && (!st.door || st.door.destroyed || st.door.disconnected) && t - st.doorAt > 6000) {
        st.doorAt = t;
        if (st.door) st.door.destroy();
        st.door = null;
        openPeer(idOf(st.code, 0)).then((p) => { if (hostState === st) { st.door = p; acceptOn(p); } else p.destroy(); }).catch(() => { /* máy cũ chưa nhả: thử lại sau */ });
      }
      if (slept || (t - st.lostAt < WAIT_MS && t - st.probeAt > 10000)) probe();
    }
    if (guest && guest.conn) {
      if (slept) guest.seen = Math.max(guest.seen, t - GUEST_LOST + 4000);
      if (guest.pinged && t - guest.seen > GUEST_LOST) guest.lost('lost');
    }
  }
  if (mode === 'p2p') setInterval(tick, PING_MS);

  // Chủ phòng đóng / tải lại tab: lưu ván, báo khách "chờ chút" (mở lại ngay thì chơi tiếp, lâu quá thì người khác làm chủ phòng)
  window.addEventListener('pagehide', () => {
    if (!hostState) return;
    saveHost();
    hostState.conns.forEach((c) => sendTo(c, { t: 'ev', ev: 'host-away' }));
  });
  document.addEventListener('visibilitychange', () => {
    if (mode !== 'p2p') return;
    if (document.visibilityState === 'hidden') { if (hostState) saveHost(); } else tick();
  });

  window.Net = {
    mode,
    socket: client,
    host,
    join,
    leave,
    isHosting: () => !!hostState,
    /** Mình là chủ phòng và có người kế vị: rời đi thì phòng vẫn chạy tiếp */
    canPass: () => !!hostState && !hostState.offline && heirsOf().length > 0,
    isOffline: () => !!(hostState && hostState.offline),
    savedRoom: () => store.get('vct-p2p-room'),
    savedHost,
    hostInfo: () => hostState && { code: hostState.code, gen: hostState.gen, restored: hostState.restored, codeChanged: hostState.codeChanged },
    checkNetwork,
    trace: () => trace.slice(),
    lastCheck: () => lastCheck,
    _debugGuest: () => guest,
    _debugHost: () => hostState, // dùng cho test tự động
  };
})();
