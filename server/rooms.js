'use strict';
// Quản lý phòng chơi: tạo / vào phòng, chọn game, bắt đầu, chuyển hành động tới game.
const { Poker } = require('./games/poker');
const { TienLen } = require('./games/tienlen');
const { SamLoc } = require('./games/samloc');
const { CaNgua } = require('./games/cangua');
const { TyPhu } = require('./games/typhu');
const { BauCua } = require('./games/baucua');
const { XiDach } = require('./games/xidach');
const { Phom } = require('./games/phom');
const { OAnQuan } = require('./games/oanquan');
const { LoTo } = require('./games/loto');
const Bots = require('./bots');
const Cup = require('./cup');
const Season = require('../public/js/season');

const BOT_NAMES = ['Bé Na', 'Chú Tư', 'Cô Ba', 'Anh Hai', 'Bác Sáu', 'Út Mập', 'Cậu Bảy', 'Dì Năm', 'Ông Tám', 'Chị Mười'];
const BOT_FIGURE = [2, 1, 2, 1, 1, 1, 1, 2, 1, 2]; // dáng 3D theo tên: 1 nam, 2 nữ
const BOT_FACE = [2, 3, 5, 1, 7, 6, 4, 6, 7, 1]; // kiểu mặt theo tên (7 = lớn tuổi)
const BOT_BEARD = [0, 1, 0, 0, 2, 0, 0, 0, 3, 0]; // Chú Tư ria mép, Bác Sáu râu dê, Ông Tám quai nón
const randomBotAvatar = (name) => {
  const figure = BOT_FIGURE[BOT_NAMES.indexOf(name)] || 1 + Math.floor(Math.random() * 2);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const av = {
    beard: BOT_BEARD[BOT_NAMES.indexOf(name)] || 0, figure, face: BOT_FACE[BOT_NAMES.indexOf(name)] ?? Math.floor(Math.random() * 7), skin: Math.floor(Math.random() * 4), hair: pick(figure === 2 ? [2, 2, 3, 3, 5, 5] : [0, 0, 1, 4, 6, 6]),
    hairColor: /^(Ông|Bác)/.test(name) ? 7 : Math.random() < 0.7 ? pick([0, 0, 1, 2]) : Math.floor(Math.random() * 7),
    eyes: pick([0, 0, 0, 3, 3, 1, 2]), mouth: pick([0, 0, 0, 1, 1, 2, 3, 4]), outfit: pick(figure === 2 ? [0, 1, 3, 4, 4, 5, 6] : [0, 1, 2, 2, 3, 4, 6]),
    outfitColor: Math.floor(Math.random() * 8), acc: Math.random() < 0.5 ? 0 : pick(figure === 2 ? [1, 2, 4, 5, 7, 8, 11, 12] : [1, 2, 3, 4, 5, 7]), bg: Math.floor(Math.random() * 8), pose: Math.floor(Math.random() * 5),
    prop: Math.random() < 0.5 ? 0 : 1 + Math.floor(Math.random() * 8),
  };
  // Dịp Tết / Trung thu: phần lớn máy chơi diện đồ theo mùa
  const season = Season.current();
  if (season && Math.random() < 0.65) Object.assign(av, Season.outfitFor(season));
  if (figure === 1 && (av.acc === 8 || av.acc === 11)) av.acc = 10;
  if (figure === 1 && av.outfit === 5) av.outfit = 2;
  return av;
};
const isHuman = (p) => !p.bot;

const GAMES = { poker: Poker, tienlen: TienLen, samloc: SamLoc, cangua: CaNgua, typhu: TyPhu, baucua: BauCua, xidach: XiDach, phom: Phom, oanquan: OAnQuan, loto: LoTo };
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const cleanName = (s) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 16);
const AVATAR_KEYS = ['skin', 'hair', 'hairColor', 'eyes', 'mouth', 'outfit', 'outfitColor', 'acc', 'bg', 'pose', 'figure', 'face', 'beard', 'prop'];
const cleanAvatar = (a) => {
  const out = {};
  AVATAR_KEYS.forEach((k) => {
    const v = Math.floor(Number(a && a[k]));
    out[k] = Number.isFinite(v) && v >= 0 && v < 20 ? v : 0;
  });
  return out;
};
const cleanId = (s) => String(s || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);

/** Nước đi tự động cho người đã rời phòng, để ván không bị kẹt. */
function autoAction(game, playerId) {
  const s = game.getState(playerId);
  if (s.game === 'baucua') {
    // Đặt cược diễn ra cùng lúc: người rời bàn coi như không đặt; nhà cái rời bàn thì tự mở bát
    const me = s.players.find((p) => p.id === playerId);
    if (s.phase === 'bet' && me && !me.dealer && !me.ready) return { type: 'ready' };
    if (s.phase === 'open' && s.dealer === playerId) return { type: 'open' };
    return null;
  }
  if (s.game === 'xidach') {
    // Người rời bàn: cược mức thấp nhất; tới lượt thì rút cho đủ tuổi rồi dằn / nhà cái lật hết
    const me = s.players.find((p) => p.id === playerId);
    if (s.phase === 'bet' && me && !me.dealer && !me.bet) return { type: 'bet', amount: s.chips[0] };
    if (s.turn !== playerId || !s.options) return null;
    if (s.phase === 'play') return { type: s.options.canStand ? 'stand' : 'draw' };
    if (s.phase === 'dealer') return { type: s.options.canCheck ? 'checkAll' : 'draw' };
    return null;
  }
  if (s.game === 'loto') {
    // Người vắng: chơi luôn tờ đang có, đủ hàng thì tự hô kinh
    const me = game.find(playerId);
    if (s.phase === 'pick') return me.ready ? null : { type: 'ready' };
    return s.phase === 'call' && game.fullRows(me).length ? { type: 'kinh' } : null;
  }
  if (s.game === 'samloc' && s.phase === 'sam') return s.samAsk ? { type: 'sam', yes: false } : null;
  if (s.turn !== playerId) return null;
  switch (s.game) {
    case 'tienlen':
    case 'samloc': {
      if (s.phase !== 'playing') return null;
      if (s.lastPlay) return { type: 'pass' };
      return { type: 'play', cards: game.hint(playerId) };
    }
    case 'poker':
      if (s.phase !== 'betting') return null;
      return s.options && s.options.canCheck ? { type: 'check' } : { type: 'fold' };
    case 'cangua':
      if (s.phase === 'roll') return { type: 'roll' };
      if (s.phase === 'move') return { type: 'move', horse: s.movable[0].h };
      return null;
    case 'oanquan':
      return s.phase === 'play' && s.moves.length ? { type: 'move', ...s.moves[0] } : null;
    case 'phom':
      if (s.phase !== 'play') return null;
      if (s.stage === 'take') return { type: s.options.canDraw ? 'draw' : 'eat' };
      return { type: 'discard', card: s.options.hint };
    case 'typhu': {
      const me = s.players.find((p) => p.id === playerId);
      if (me.money < 0) return { type: 'bankrupt' };
      if (s.phase === 'roll') return { type: 'roll' };
      if (s.phase === 'buy') return { type: 'skip_buy' };
      if (s.phase === 'end') return { type: 'end_turn' };
      return null;
    }
    default:
      return null;
  }
}

class RoomManager {
  /**
   * opts.codeGen: hàm tạo mã phòng (chế độ P2P dùng mã đã đăng ký làm địa chỉ kết nối)
   * opts.awayMs: mất kết nối bao lâu thì máy đi thay; opts.canAway: P2P — máy chủ phòng đang mất mạng thì khoan kết luận người khác vắng
   */
  constructor(io, opts = {}) {
    this.io = io;
    if (opts.codeGen) this.newCode = opts.codeGen;
    this.awayMs = opts.awayMs || 40000;
    this.canAway = opts.canAway || (() => true);
    this.awayTimers = new Map(); // playerId -> hẹn giờ
    this.rooms = new Map(); // code -> room
    this.playerRoom = new Map(); // playerId -> code
    io.on('connection', (socket) => this.onConnection(socket));
  }

  newCode() {
    let code;
    do {
      code = Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
    } while (this.rooms.has(code));
    return code;
  }

  onConnection(socket) {
    const reply = (ack, data) => typeof ack === 'function' && ack(data);
    const guard = (fn) => (data, ack) => {
      try {
        fn(data || {}, ack);
      } catch (e) {
        reply(ack, { error: e.message || 'Có lỗi xảy ra.' });
      }
    };

    socket.on('hello', guard(({ playerId, name, avatar }, ack) => {
      socket.data.playerId = cleanId(playerId);
      socket.data.name = cleanName(name);
      socket.data.avatar = cleanAvatar(avatar);
      if (!socket.data.playerId) throw new Error('Thiếu mã người chơi.');
      const code = this.playerRoom.get(socket.data.playerId);
      const room = code && this.rooms.get(code);
      if (room) {
        const pl = room.players.find((p) => p.id === socket.data.playerId);
        pl.connected = true;
        pl.left = false;
        this.clearAway(pl);
        pl.avatar = socket.data.avatar;
        socket.join(code);
        this.broadcast(room);
        this.armAbsent(room);
        this.chatSystem(room, `${pl.name} đã kết nối lại.`);
      }
      reply(ack, { ok: true, room: room ? room.code : null });
    }));

    socket.on('room:create', guard(({ name, game, avatar }, ack) => {
      this.requireHello(socket, name, avatar);
      this.leaveCurrent(socket);
      const code = this.newCode();
      const room = {
        code, hostId: socket.data.playerId, gameId: GAMES[game] ? game : 'tienlen',
        players: [], game: null, gamePlayers: [], chat: [],
      };
      this.rooms.set(code, room);
      this.addPlayer(room, socket);
      reply(ack, { ok: true, code });
    }));

    socket.on('room:join', guard(({ code, name, avatar }, ack) => {
      this.requireHello(socket, name, avatar);
      code = String(code || '').toUpperCase().trim();
      const room = this.rooms.get(code);
      if (!room) throw new Error(`Không tìm thấy phòng "${code}".`);
      if (this.playerRoom.get(socket.data.playerId) !== code) this.leaveCurrent(socket);
      if (room.players.length >= 10 && !room.players.some((p) => p.id === socket.data.playerId)) throw new Error('Phòng đã đầy.');
      this.addPlayer(room, socket);
      reply(ack, { ok: true, code });
    }));

    socket.on('room:leave', guard((_, ack) => {
      this.leaveCurrent(socket);
      reply(ack, { ok: true });
    }));

    socket.on('room:setGame', guard(({ game }, ack) => {
      const room = this.hostRoom(socket);
      if (room.game) throw new Error('Đang có ván chơi, hãy kết thúc trước.');
      if (!GAMES[game]) throw new Error('Game không tồn tại.');
      room.gameId = game;
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    socket.on('room:start', guard((_, ack) => {
      const room = this.hostRoom(socket);
      if (room.cup) throw new Error('Đang có giải đấu.');
      this.startGame(room, room.players.filter((p) => !p.left));
      this.chatSystem(room, `Bắt đầu ${GAMES[room.gameId].meta.name}! Chúc mọi người vui vẻ 🎉`);
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    socket.on('room:stop', guard((_, ack) => {
      const room = this.hostRoom(socket);
      this.clearBots(room);
      room.game = null;
      room.gamePlayers = [];
      const cup = room.cup;
      room.cup = null;
      if (!cup) this.chatSystem(room, 'Chủ phòng đã kết thúc ván, quay về phòng chờ.');
      else if (cup.phase !== 'done') this.chatSystem(room, 'Chủ phòng đã dừng giải đấu, quay về phòng chờ.');
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    // ---------- Giải đấu gia đình ----------
    // Chủ phòng bố trí giải ở phòng chờ (cả phòng cùng thấy); plan = null: quay lại chơi từng game
    socket.on('cup:plan', guard(({ plan }, ack) => {
      const room = this.hostRoom(socket);
      if (room.game) throw new Error('Đang có ván chơi, hãy kết thúc trước.');
      room.cupPlan = plan ? Cup.cleanPlan(plan, GAMES) : null;
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    socket.on('cup:start', guard((_, ack) => {
      const room = this.hostRoom(socket);
      if (room.game) throw new Error('Đang có ván chơi, hãy kết thúc trước.');
      const plan = room.cupPlan;
      if (!plan || plan.games.length < 2) throw new Error('Chọn ít nhất 2 game cho giải đấu.');
      const n = room.players.filter((p) => !p.left).length;
      const full = plan.games.find((g) => n > GAMES[g].meta.maxPlayers);
      if (full) throw new Error(`${GAMES[full].meta.name} tối đa ${GAMES[full].meta.maxPlayers} người — bỏ game này hoặc bớt người.`);
      const cup = Cup.create(plan);
      this.startStage(room, cup);
      reply(ack, { ok: true });
    }));

    // Sang chặng sau (from: chặng đang đứng, để bấm hai lần không nhảy hai chặng)
    socket.on('cup:next', guard(({ from }, ack) => {
      const room = this.hostRoom(socket);
      const cup = room.cup;
      if (!cup || cup.phase !== 'break' || from !== cup.stage) return reply(ack, { ok: true });
      cup.stage++;
      try { this.startStage(room, cup); } catch (e) { cup.stage--; throw e; }
      reply(ack, { ok: true });
    }));

    // Chốt chặng sớm: tính điểm theo các ván đã xong (chưa xong ván nào thì chặng này không tính)
    socket.on('cup:cut', guard(({ from }, ack) => {
      const room = this.hostRoom(socket);
      const cup = room.cup;
      if (!cup || cup.phase !== 'play' || from !== cup.stage) return reply(ack, { ok: true });
      this.clearBots(room);
      Cup.closeStage(cup);
      this.cupNews(room);
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    // Thêm máy chơi (Dễ / Vừa / Khó)
    socket.on('room:addBot', guard(({ level }, ack) => {
      const room = this.hostRoom(socket);
      const cupBreak = room.cup && room.cup.phase === 'break'; // giữa hai chặng: thêm máy cho đủ người chơi tiếp
      if (room.game && !cupBreak) throw new Error('Đang có ván chơi, hãy kết thúc trước khi thêm máy.');
      if (!Bots.LEVELS[level]) throw new Error('Chế độ máy không hợp lệ.');
      const games = cupBreak ? [room.cup.games[room.cup.stage + 1]] : room.cupPlan && room.cupPlan.games.length ? room.cupPlan.games : [room.gameId];
      const G = games.map((g) => GAMES[g]).reduce((a, b) => (b.meta.maxPlayers < a.meta.maxPlayers ? b : a));
      if (room.players.filter((p) => !p.left).length >= G.meta.maxPlayers) throw new Error(`${G.meta.name} tối đa ${G.meta.maxPlayers} người.`);
      const used = new Set(room.players.map((p) => p.name));
      const base = BOT_NAMES.find((n) => !used.has('🤖 ' + n)) || 'Máy ' + (room.players.length + 1);
      const bot = {
        id: 'bot-' + Math.random().toString(36).slice(2, 9), name: '🤖 ' + base, bot: level,
        connected: true, left: false, avatar: randomBotAvatar(base),
      };
      room.players.push(bot);
      this.chatSystem(room, `${bot.name} (máy ${Bots.LEVELS[level].label}) đã vào bàn.`);
      this.broadcast(room);
      reply(ack, { ok: true, id: bot.id });
    }));

    socket.on('room:kick', guard(({ playerId }, ack) => {
      const room = this.hostRoom(socket);
      if (playerId === room.hostId) throw new Error('Không thể mời chính mình ra.');
      const pl = room.players.find((p) => p.id === playerId);
      if (!pl) throw new Error('Không tìm thấy người chơi.');
      for (const s of this.io.sockets.sockets.values()) {
        if (s.data.playerId === playerId) { s.leave(room.code); s.emit('room:kicked'); }
      }
      this.removePlayer(room, playerId);
      reply(ack, { ok: true });
    }));

    // Đổi nhân vật (và tên, nếu chưa vào ván) bất cứ lúc nào
    socket.on('profile', guard(({ name, avatar }, ack) => {
      if (avatar) socket.data.avatar = cleanAvatar(avatar);
      const n = cleanName(name);
      if (n) socket.data.name = n;
      const code = this.playerRoom.get(socket.data.playerId);
      const room = code && this.rooms.get(code);
      if (room) {
        const pl = room.players.find((p) => p.id === socket.data.playerId);
        if (pl) {
          pl.avatar = socket.data.avatar;
          const inGame = room.game && room.gamePlayers.includes(pl.id);
          if (n && n !== pl.name && !inGame) {
            if (room.players.some((p) => p !== pl && p.name === n)) throw new Error('Tên này đã có người dùng trong phòng.');
            this.chatSystem(room, `${pl.name} đổi tên thành ${n}.`);
            pl.name = n;
          }
          this.broadcast(room);
        }
      }
      reply(ack, { ok: true });
    }));

    socket.on('chat', guard(({ text }) => {
      const room = this.myRoom(socket);
      const t = String(text || '').trim().slice(0, 200);
      if (!t) return;
      this.pushChat(room, { from: socket.data.name, text: t });
    }));

    // Bảng xếp hạng gia đình: chuyển tiếp dữ liệu của một máy cho cả phòng để các máy tự gộp
    socket.on('stats:share', guard((data) => {
      const room = this.myRoom(socket);
      if (!data || typeof data !== 'object' || JSON.stringify(data).length > 300000) return;
      this.io.to(room.code).emit('stats:share', { from: socket.data.playerId, data });
    }));

    socket.on('game:action', guard((action, ack) => {
      const room = this.myRoom(socket);
      if (!room.game) throw new Error('Chưa bắt đầu ván.');
      if (!room.gamePlayers.includes(socket.data.playerId)) throw new Error('Bạn đang xem, chờ ván sau nhé.');
      if (this.cupIdle(room)) throw new Error('Chặng này đã xong — chờ chủ phòng mở chặng tiếp theo.');
      const a = { ...action, _host: socket.data.playerId === room.hostId };
      room.game.action(socket.data.playerId, a);
      room.lastBotAct = null;
      this.runAuto(room);
      this.broadcast(room);
      reply(ack, { ok: true });
    }));

    socket.on('game:hint', guard((_, ack) => {
      const room = this.myRoom(socket);
      if (!room.game || !room.game.hint) throw new Error('Game này không có gợi ý.');
      reply(ack, { ok: true, cards: room.game.hint(socket.data.playerId) });
    }));

    socket.on('disconnect', () => {
      const pid = socket.data.playerId;
      const code = pid && this.playerRoom.get(pid);
      const room = code && this.rooms.get(code);
      if (!room) return;
      // Còn tab khác của cùng người chơi thì không tính là mất kết nối
      for (const s of this.io.sockets.sockets.values()) if (s.data.playerId === pid && s.id !== socket.id) return;
      const pl = room.players.find((p) => p.id === pid);
      if (pl) pl.connected = false;
      this.broadcast(room);
      if (pl && !pl.left) this.armAway(room, pl);
      // Xoá phòng nếu không còn ai kết nối sau 30 phút
      const cleanup = setTimeout(() => {
        if (this.rooms.get(code) === room && room.players.filter(isHuman).every((p) => !p.connected)) {
          this.clearBots(room);
          room.players.forEach((p) => this.playerRoom.delete(p.id));
          this.rooms.delete(code);
        }
      }, 30 * 60 * 1000);
      if (cleanup.unref) cleanup.unref(); // Node: không giữ tiến trình sống vì hẹn giờ này
    });
  }

  /** Mở ván mới cho game đang chọn với những người trong danh sách. */
  startGame(room, players) {
    const G = GAMES[room.gameId];
    if (players.length < G.meta.minPlayers) throw new Error(`${G.meta.name} cần ít nhất ${G.meta.minPlayers} người.`);
    if (players.length > G.meta.maxPlayers) throw new Error(`${G.meta.name} tối đa ${G.meta.maxPlayers} người.`);
    if (!players.some(isHuman)) throw new Error('Cần ít nhất 1 người chơi thật.');
    this.clearBots(room);
    room.game = new G(players.map((p) => ({ id: p.id, name: p.name })));
    room.gamePlayers = players.map((p) => p.id);
    room.botFresh = true;
    room.lastBotAct = null;
  }

  /** Vào chặng cup.stage của giải. Đông hơn số ghế (có người vào giữa giải): máy nhường chỗ trước, rồi tới người vào sau. */
  startStage(room, cup) {
    const id = cup.games[cup.stage];
    const max = GAMES[id].meta.maxPlayers;
    const here = room.players.filter((p) => !p.left);
    const seated = new Set([...here.filter(isHuman), ...here.filter((p) => p.bot)].slice(0, max));
    const before = room.gameId;
    room.gameId = id;
    try { this.startGame(room, here.filter((p) => seated.has(p))); } catch (e) { room.gameId = before; throw e; }
    room.cup = cup;
    Cup.beginStage(cup, here.filter((p) => seated.has(p)));
    this.chatSystem(room, `🏆 Chặng ${cup.stage + 1}/${cup.games.length}: ${GAMES[id].meta.name}`);
    const out = here.filter((p) => !seated.has(p));
    if (out.length) this.chatSystem(room, `Chặng này chỉ đủ ${max} chỗ — ${out.map((p) => p.name).join(', ')} ngồi xem nhé.`);
    this.runAuto(room);
    this.broadcast(room);
  }

  /** Giải đang nghỉ giữa hai chặng hoặc đã trao cúp: bàn đứng yên. */
  cupIdle(room) { return !!room.cup && room.cup.phase !== 'play'; }

  cupNews(room) {
    const cup = room.cup;
    const names = (ids) => ids.map((id) => cup.people[id].name).join(', ');
    const r = cup.results[cup.results.length - 1];
    if (r.rows.length) this.chatSystem(room, `🏁 Xong chặng ${cup.stage + 1}: ${names(r.rows.filter((x) => x.place === 1).map((x) => x.id))} về nhất!`);
    if (cup.phase === 'done' && cup.champions.length) this.chatSystem(room, `🏆 Vô địch giải đấu: ${names(cup.champions)}!`);
  }

  requireHello(socket, name, avatar) {
    if (!socket.data.playerId) throw new Error('Chưa kết nối xong, thử lại nhé.');
    if (avatar) socket.data.avatar = cleanAvatar(avatar);
    const n = cleanName(name || socket.data.name);
    if (!n) throw new Error('Hãy nhập tên của bạn.');
    socket.data.name = n;
  }

  myRoom(socket) {
    const code = this.playerRoom.get(socket.data.playerId);
    const room = code && this.rooms.get(code);
    if (!room) throw new Error('Bạn chưa ở trong phòng nào.');
    return room;
  }

  hostRoom(socket) {
    const room = this.myRoom(socket);
    if (room.hostId !== socket.data.playerId) throw new Error('Chỉ chủ phòng mới làm được việc này.');
    return room;
  }

  addPlayer(room, socket) {
    const id = socket.data.playerId;
    let pl = room.players.find((p) => p.id === id);
    if (pl) {
      Object.assign(pl, { connected: true, left: false, avatar: socket.data.avatar || pl.avatar });
      this.clearAway(pl);
    } else {
      let name = socket.data.name;
      let k = 2;
      while (room.players.some((p) => p.name === name)) name = `${socket.data.name} ${k++}`;
      pl = { id, name, connected: true, left: false, avatar: socket.data.avatar || cleanAvatar({}) };
      room.players.push(pl);
      this.chatSystem(room, `${name} đã vào phòng.`);
    }
    this.playerRoom.set(id, room.code);
    socket.join(room.code);
    this.broadcast(room);
  }

  leaveCurrent(socket) {
    const pid = socket.data.playerId;
    const code = this.playerRoom.get(pid);
    const room = code && this.rooms.get(code);
    for (const s of this.io.sockets.sockets.values()) if (s.data.playerId === pid && code) s.leave(code);
    if (room) this.removePlayer(room, pid);
  }

  removePlayer(room, pid) {
    const pl = room.players.find((p) => p.id === pid);
    if (!pl) return;
    this.playerRoom.delete(pid);
    this.clearAway(pl);
    if (room.game && room.gamePlayers.includes(pid)) {
      // Đang trong ván: giữ chỗ, máy sẽ tự đánh thay để ván không bị kẹt
      pl.left = true;
      pl.connected = false;
      this.chatSystem(room, `${pl.name} đã rời phòng (máy sẽ tự đi thay).`);
      this.runAuto(room);
    } else {
      room.players = room.players.filter((p) => p.id !== pid);
      this.chatSystem(room, `${pl.name} đã rời phòng.`);
    }
    const active = room.players.filter((p) => !p.left && isHuman(p));
    if (!active.length) {
      // Không còn người thật: xoá phòng (kể cả các máy)
      this.clearBots(room);
      room.players.forEach((p) => this.playerRoom.delete(p.id));
      this.rooms.delete(room.code);
      return;
    }
    if (room.hostId === pid) this.passHost(room, active);
    this.broadcast(room);
  }

  /** Trao quyền chủ phòng cho người thật đang có mặt (ưu tiên người còn kết nối). */
  passHost(room, active = room.players.filter((p) => !p.left && isHuman(p))) {
    const next = active.find((p) => p.connected && p.id !== room.hostId) || active.find((p) => p.id !== room.hostId);
    if (!next) return;
    room.hostId = next.id;
    this.chatSystem(room, `👑 ${next.name} trở thành chủ phòng.`);
  }

  // ---------- Vắng mặt: mất kết nối lâu thì máy tạm đi thay, quay lại là chơi tiếp ----------
  clearAway(pl) {
    clearTimeout(this.awayTimers.get(pl.id));
    this.awayTimers.delete(pl.id);
    pl.away = false;
  }

  armAway(room, pl, ms = this.awayMs) {
    clearTimeout(this.awayTimers.get(pl.id));
    const t = setTimeout(() => {
      this.awayTimers.delete(pl.id);
      if (this.rooms.get(room.code) !== room || pl.connected || pl.left || !room.players.includes(pl)) return;
      if (!room.players.some((p) => isHuman(p) && p.connected)) return; // cả phòng cùng rớt: giữ nguyên ván, có người vào lại thì hẹn tiếp
      if (!this.canAway()) return this.armAway(room, pl, 5000);
      pl.away = true;
      if (room.game && room.gamePlayers.includes(pl.id)) this.chatSystem(room, `${pl.name} mất kết nối — máy tạm đi thay cho tới khi quay lại.`);
      if (room.hostId === pl.id) this.passHost(room);
      this.runAuto(room);
      this.broadcast(room);
    }, ms);
    if (t.unref) t.unref();
    this.awayTimers.set(pl.id, t);
  }

  /** Hẹn giờ cho những người đang mất kết nối mà chưa có hẹn (vd. vừa dựng lại phòng từ bản lưu). */
  armAbsent(room) {
    room.players.forEach((p) => { if (isHuman(p) && !p.connected && !p.left && !p.away && !this.awayTimers.has(p.id)) this.armAway(room, p); });
  }

  /** Thôi quản lý mọi phòng (P2P: máy này không còn là chủ phòng). */
  stop() {
    this.awayTimers.forEach((t) => clearTimeout(t));
    this.awayTimers.clear();
    this.rooms.forEach((room) => this.clearBots(room));
    this.rooms.clear();
    this.playerRoom.clear();
  }

  runAuto(room) {
    if (!room.game || this.cupIdle(room)) return;
    for (let i = 0; i < 500; i++) {
      const leftIds = room.players.filter((p) => p.left || p.away).map((p) => p.id);
      let acted = false;
      for (const id of leftIds) {
        if (!room.gamePlayers.includes(id)) continue;
        const a = autoAction(room.game, id);
        if (a) {
          try { room.game.action(id, a); acted = true; } catch (e) { /* bỏ qua */ }
        }
      }
      if (!acted) return;
    }
  }

  pushChat(room, msg) {
    room.chat.push({ ...msg, t: Date.now() });
    if (room.chat.length > 100) room.chat.shift();
    this.io.to(room.code).emit('chat', msg);
  }

  chatSystem(room, text) { this.pushChat(room, { system: true, text }); }

  // ---------- Máy chơi ----------
  clearBots(room) {
    clearTimeout(room.botTimer);
    room.botTimer = null;
    clearTimeout(room.clockTimer);
    room.clockTimer = null;
    room.clockKey = null;
  }

  // ---------- Đồng hồ của ván (Lô Tô: tới nhịp thì bốc số) ----------
  /** game.clock() cho biết lúc này cần chờ bao lâu (key đổi = nhịp mới); hết giờ thì gọi game.tick(). */
  scheduleClock(room) {
    const c = room.game && room.game.clock && !this.cupIdle(room) ? room.game.clock() : null;
    const key = c && `${c.key}/${c.ms}`;
    if (key && key === room.clockKey && room.clockTimer) return; // đang đếm nhịp này rồi: đừng đếm lại từ đầu
    clearTimeout(room.clockTimer);
    room.clockTimer = null;
    room.clockKey = key;
    if (!c) return;
    const t = setTimeout(() => {
      room.clockTimer = null;
      if (this.rooms.get(room.code) !== room || !room.game || this.cupIdle(room)) return;
      if (!room.players.some((p) => isHuman(p) && p.connected)) return this.scheduleClock(room); // cả nhà cùng rớt mạng: khoan bốc tiếp
      room.game.tick();
      this.runAuto(room);
      this.broadcast(room);
    }, c.ms);
    if (t.unref) t.unref();
    room.clockTimer = t;
  }

  /** Nước đi kế tiếp của một máy trong phòng (nếu có). */
  nextBotMove(room) {
    if (!room.game) return null;
    for (const p of room.players) {
      if (!p.bot || p.left || !room.gamePlayers.includes(p.id)) continue;
      let a = null;
      try { a = Bots.decide(room.gameId, room.game, p.id, p.bot); } catch (e) { a = null; }
      if (a) return { id: p.id, action: a };
    }
    return null;
  }

  /** Thời gian "suy nghĩ" của máy, khớp với animation trên màn hình. */
  botDelay(room, move) {
    const t = move.action.type;
    const jitter = Math.random() * 400;
    let d;
    switch (room.gameId) {
      case 'tienlen': d = 900 + jitter; break;
      case 'samloc': d = t === 'sam' ? 700 + jitter * 2 : 900 + jitter; break;
      case 'poker': d = t === 'rebuy' ? 500 : 900 + jitter; break;
      case 'cangua': d = t === 'roll' ? 1150 + jitter / 2 : 1450; break; // chờ ngựa đi xong / xúc xắc lăn xong
      case 'typhu':
        if (room.lastBotAct === 'roll') d = 3400; // vừa đổ xúc xắc: chờ quân cờ đi xong
        else if (t === 'roll') d = 800 + jitter;
        else d = 700 + jitter / 2;
        break;
      case 'baucua': d = t === 'open' ? 1500 + jitter : 1100 + jitter * 2; break; // để kịp thấy bát lắc
      case 'oanquan': {
        // chờ giao diện diễn xong nước rải sỏi vừa rồi (khớp OQ_ANIM ở public/js/games/oanquan.js)
        const lm = room.game.lastMove;
        const n = lm && lm.trace ? lm.trace.length : 0;
        d = 900 + jitter + Math.min(4800, n * Math.max(80, Math.min(220, 4400 / Math.max(1, n))));
        break;
      }
      case 'loto': d = t === 'kinh' ? { easy: 4200, medium: 2900, hard: 1700 }[(room.players.find((p) => p.id === move.id) || {}).bot] + jitter * 2 : 500 + jitter; break; // nhường người thật hô trước
      case 'phom': d = t === 'eat' ? 1000 + jitter : t === 'draw' ? 600 + jitter / 2 : 850 + jitter / 2; break;
      case 'xidach': d = t === 'bet' ? 600 + jitter * 2 : t === 'draw' ? 1000 + jitter : 1200 + jitter; break;
      default: d = 900;
    }
    // Người thật đã về đích / đã úp bài: máy đánh nhanh cho xong ván, đỡ phải ngồi chờ
    const humans = room.game.players.filter((gp) => { const rp = room.players.find((x) => x.id === gp.id); return rp && !rp.bot; });
    if (room.gameId === 'tienlen' && humans.length && humans.every((h) => h.finished)) d = 380;
    if (room.gameId === 'poker' && humans.length && humans.every((h) => h.folded || h.chips === 0)) d = 450;
    if (room.botFresh) { d += 1400; room.botFresh = false; } // chờ chia bài / dựng bàn
    return d;
  }

  scheduleBots(room) {
    if (!room.game || room.botTimer || this.cupIdle(room)) return;
    const move = this.nextBotMove(room);
    if (!move) return;
    room.botTimer = setTimeout(() => {
      room.botTimer = null;
      if (!room.game || !this.rooms.has(room.code) || this.cupIdle(room)) return;
      const m = this.nextBotMove(room);
      if (!m) return;
      try {
        room.game.action(m.id, m.action);
      } catch (e) {
        // Phòng khi máy tính sai: đi nước an toàn để ván không bị kẹt
        const safe = autoAction(room.game, m.id);
        try { if (safe) room.game.action(m.id, safe); else return; } catch (e2) { return; }
      }
      room.lastBotAct = m.action.type;
      this.runAuto(room);
      this.broadcast(room);
    }, this.botDelay(room, move));
  }

  /**
   * Ảnh chụp một phòng (kể cả ván đang chơi) thành chuỗi JSON để lưu lại.
   * Chế độ P2P dùng để chủ phòng lỡ tải lại trang vẫn khôi phục được ván.
   */
  snapshot(code) {
    const room = this.rooms.get(code);
    if (!room) return null;
    const { botTimer, clockTimer, clockKey, ...plain } = room; // hẹn giờ của máy không lưu được, sẽ hẹn lại
    return JSON.stringify({ v: 1, room: plain }, (k, v) => {
      if (v instanceof Set) return { __set: [...v] };
      if (v instanceof Map) return { __map: [...v] };
      if (typeof v === 'function') return undefined;
      return v;
    });
  }

  /** Dựng lại phòng từ snapshot(); trả về phòng hoặc null nếu dữ liệu hỏng. */
  restore(json, codeOverride) {
    let data;
    try {
      data = JSON.parse(json, (k, v) => {
        if (v && typeof v === 'object' && v.__set) return new Set(v.__set);
        if (v && typeof v === 'object' && v.__map) return new Map(v.__map);
        return v;
      });
    } catch (e) { return null; }
    const room = data && data.v === 1 && data.room;
    if (!room || !room.code || !GAMES[room.gameId] || !Array.isArray(room.players)) return null;
    if (room.game) {
      // Gắn lại lớp luật chơi (phương thức) cho dữ liệu ván
      room.game = Object.assign(Object.create(GAMES[room.gameId].prototype), room.game);
      room.game.rng = Math.random;
    }
    if (codeOverride) room.code = codeOverride;
    room.botTimer = null;
    room.clockTimer = null;
    room.players.forEach((p) => { if (!p.bot) { p.connected = false; p.away = false; } });
    this.rooms.set(room.code, room);
    room.players.forEach((p) => this.playerRoom.set(p.id, room.code));
    return room;
  }

  broadcast(room) {
    if (Cup.tick(room.cup, room.game)) this.cupNews(room);
    const G = GAMES[room.gameId];
    const base = {
      code: room.code,
      hostId: room.hostId,
      gameId: room.gameId,
      gameMeta: G.meta,
      playing: !!room.game,
      gamePlayers: room.gamePlayers,
      cupPlan: room.cupPlan || null,
      cup: Cup.view(room.cup, room.players),
      players: room.players.map((p) => ({ id: p.id, name: p.name, connected: p.connected, left: p.left, away: !!p.away, avatar: p.avatar, bot: p.bot || null })),
    };
    for (const s of this.io.sockets.sockets.values()) {
      const pid = s.data.playerId;
      if (!pid || this.playerRoom.get(pid) !== room.code) continue;
      s.emit('room:state', { ...base, chat: room.chat.slice(-40) });
      if (room.game) {
        s.emit('game:state', room.game.getState(pid));
      }
    }
    this.scheduleBots(room);
    this.scheduleClock(room);
  }
}

module.exports = { RoomManager, GAMES, autoAction, cleanAvatar };
