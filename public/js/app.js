// Điều khiển chính: kết nối, phòng chờ, chat, chuyển màn hình
(function () {
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };

  const GAME_INFO = {
    tienlen: { icon: '🃏', desc: 'Đánh bài miền Nam, 2–4 người' },
    samloc: { icon: '🎴', desc: '10 lá, báo Sâm ăn đậm, 2–5 người' },
    poker: { icon: '♠️', desc: "Texas Hold'em, 2–8 người" },
    cangua: { icon: '🐴', desc: 'Đua ngựa về chuồng, 2–4 người' },
    typhu: { icon: '🏠', desc: 'Mua đất xây nhà, 2–6 người' },
    baucua: { icon: '🦀', desc: 'Lắc bát đoán linh vật, 2–6 người' },
    xidach: { icon: '🂡', desc: 'Rút bài sát 21 điểm, 2–6 người' },
    phom: { icon: '🀄', desc: 'Tá lả: ăn bài, hạ phỏm, 2–4 người' },
    oanquan: { icon: '🪨', desc: 'Rải sỏi ăn quan, 2 người' },
    loto: { icon: '🎱', desc: 'Dò số, hô KINH, 2–10 người' },
  };
  const GAME_ORDER = ['tienlen', 'samloc', 'phom', 'poker', 'cangua', 'typhu', 'baucua', 'xidach', 'oanquan', 'loto'];
  const GAME_NAMES = { tienlen: 'Tiến Lên Miền Nam', samloc: 'Sâm Lốc', poker: "Poker Texas Hold'em", cangua: 'Cá Ngựa', typhu: 'Cờ Tỷ Phú', baucua: 'Bầu Cua Tôm Cá', xidach: 'Xì Dách', phom: 'Phỏm (Tá Lả)', oanquan: 'Ô Ăn Quan', loto: 'Lô Tô' };

  let playerId = store.get('vct-player-id');
  if (!playerId) {
    playerId = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    store.set('vct-player-id', playerId);
  }
  let selectedGame = store.get('vct-game') || 'tienlen';
  let myAvatar;
  try { myAvatar = Avatar.normalize(JSON.parse(store.get('vct-avatar'))); } catch (e) { myAvatar = null; }
  const firstTime = !store.get('vct-avatar');
  if (firstTime) { myAvatar = Avatar.random(); store.set('vct-avatar', JSON.stringify(myAvatar)); }
  let room = null;
  let gameState = null;
  let chat = [];
  let unread = 0;
  let lastTurnWasMe = false;

  $('inp-name').value = store.get('vct-name') || '';
  const params = new URLSearchParams(location.search);
  if (params.get('room')) $('inp-code').value = params.get('room').toUpperCase();

  const socket = Net.socket; // Socket.io (chạy server) hoặc P2P (chạy trên GitHub Pages)
  const P2P = Net.mode === 'p2p';
  // Link mời bạn bè: trang đang mở + ?room=MÃ
  const pageBase = () => location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  // Chủ phòng có máy chủ chuyển tiếp tự thêm → gửi kèm trong link để khách ở mạng khó cũng vào được
  const turnParam = () => (P2P && window.ICE && ICE.shareable() ? `&t=${ICE.encode(ICE.shareable())}` : '');
  const inviteLink = (code) => (P2P ? `${pageBase()}?room=${code}${turnParam()}` : `${window.__lanUrl || location.origin}/?room=${code}`);
  function busy(btn, on, text) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.textContent; btn.textContent = text || 'Đang kết nối…'; btn.disabled = true; }
    else { btn.textContent = btn.dataset.label || btn.textContent; btn.disabled = false; }
  }

  // Chế độ máy chủ: bấm nút ngay khi trang vừa mở (chưa chào máy chủ xong) → chờ chào xong rồi mới gửi,
  // nếu không lệnh bị từ chối vì máy chủ chưa biết mình là ai.
  let helloDone;
  let greeted = new Promise((r) => { helloDone = r; });
  async function emit(ev, data) {
    if (!P2P) await greeted;
    return new Promise((resolve) => {
      socket.emit(ev, data, (res) => {
        if (res && res.error) UI.toast(res.error, 'error');
        resolve(res || {});
      });
    });
  }

  const greet = () => {
    $('conn-status').classList.add('hidden');
    socket.emit('hello', { playerId, name: $('inp-name').value || store.get('vct-name'), avatar: myAvatar }, (res) => {
      if (!res || !res.room) { room = null; gameState = null; showScreen(); }
      helloDone();
    });
  };
  socket.on('connect', greet);
  // net.js mở kết nối trước khi file này tải xong: nếu đã nối rồi thì sự kiện 'connect' trôi qua mất → chào ngay
  if (socket.connected) greet();
  function connStatus(text, canLeave) {
    $('conn-text').textContent = text;
    $('conn-leave').classList.toggle('hidden', !canLeave);
    $('conn-status').classList.remove('hidden');
  }
  socket.on('disconnect', () => { greeted = new Promise((r) => { helloDone = r; }); if (!P2P || room) connStatus('Mất kết nối — đang thử kết nối lại…', false); });
  // Khách: chủ phòng tạm vắng (tải lại trang, tắt màn hình, rớt mạng) — ván vẫn được giữ, chờ quay lại
  // hoặc một máy khác trong phòng tự lên làm chủ phòng
  socket.on('host-wait', ({ left }) => {
    if (!room) return;
    const sec = Math.ceil(left / 1000);
    connStatus(`⏳ Mất kết nối với chủ phòng — ván vẫn được giữ, đang nối lại hoặc chuyển chủ phòng… (${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')})`, true);
  });
  socket.on('host-mine', () => UI.toast('👑 Bạn là chủ phòng mới — ván chơi tiếp trên máy bạn. Giữ trang này mở nhé!', 'success', 6000));
  socket.on('host-passed', () => UI.toast('Phòng đã có chủ phòng mới trong lúc bạn vắng — đang vào lại ván…', 'info', 5000));
  let cancelRejoin = false;
  $('conn-leave').onclick = async () => {
    cancelRejoin = true;
    await Net.leave();
    room = null; gameState = null;
    $('conn-status').classList.add('hidden');
    closeModals();
    showScreen();
  };
  // Giữ màn hình luôn sáng khi đang ở trong phòng (điện thoại tắt màn hình làm rớt kết nối)
  let wakeLock = null;
  let wakePending = false;
  let wantAwake = false;
  async function setAwake(on) {
    wantAwake = on;
    if (!('wakeLock' in navigator) || wakePending) return;
    try {
      if (on && !wakeLock && document.visibilityState === 'visible') {
        wakePending = true;
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
        if (!wantAwake) { wakeLock.release(); wakeLock = null; }
      } else if (!on && wakeLock) {
        const w = wakeLock; wakeLock = null; await w.release();
      }
    } catch (e) { /* trình duyệt không cho: bỏ qua */ } finally { wakePending = false; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wantAwake) setAwake(true); });

  // ---------- Cài lên màn hình chính (PWA) ----------
  // Service worker chỉ chạy trên https hoặc localhost (link GitHub Pages); mạng LAN http thì bỏ qua.
  if ('serviceWorker' in navigator && window.isSecureContext && !/[?&]nosw\b/.test(location.search)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* không sao */ }));
  }
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let installEvt = null;
  const installBtn = $('btn-install');
  const showInstall = (on) => installBtn.classList.toggle('hidden', !on || standalone());
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; showInstall(true); });
  window.addEventListener('appinstalled', () => { installEvt = null; showInstall(false); UI.toast('Đã cài xong! Mở "Vui Cuối Tuần" từ màn hình chính nhé.', 'success'); });
  if (isIOS && window.isSecureContext) showInstall(true); // Safari không có nút cài tự động: hướng dẫn tay
  installBtn.onclick = async () => {
    if (installEvt) {
      installEvt.prompt();
      const r = await installEvt.userChoice.catch(() => null);
      if (r && r.outcome === 'accepted') showInstall(false);
      installEvt = null;
    } else {
      UI.toast('Trên iPhone/iPad: bấm nút Chia sẻ ⬆️ ở thanh Safari → chọn "Thêm vào MH chính".', 'info', 7000);
    }
  };
  socket.on('host-gone', () => {
    $('conn-status').classList.add('hidden');
    if (room) UI.toast('Chủ phòng đã đóng phòng hoặc mất kết nối.', 'error');
    room = null; gameState = null;
    closeModals();
    showScreen();
  });

  // ---------- Đồng bộ bảng xếp hạng với các máy trong phòng ----------
  let shareTimer = 0;
  let lastMembers = '';
  function maybeShareStats(r) {
    const humans = r.players.filter((p) => !p.bot && !p.left && p.connected !== false);
    const members = r.code + ':' + humans.map((p) => p.id).sort().join();
    if (members === lastMembers) return;
    lastMembers = members;
    if (humans.length < 2) return;
    // Có người mới vào: mọi máy gửi bảng của mình (lệch nhau một chút cho đỡ dồn)
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => {
      if (!room) return;
      try { socket.emit('stats:share', Stats.exportData()); } catch (e) { /* bỏ qua */ }
    }, 1200 + Math.random() * 1500);
  }
  socket.on('stats:share', (m) => {
    if (!m || m.from === playerId) return;
    let n = 0;
    try { n = Stats.merge(m.data); } catch (e) { return; }
    if (!n) return;
    const who = room && room.players.find((p) => p.id === m.from);
    UI.toast(`🏆 Đã gộp bảng xếp hạng với máy của ${who ? who.name : 'một người'} (+${n} ván)`, 'success', 3500);
    if (!$('board-modal').classList.contains('hidden')) showBoard();
  });

  socket.on('room:state', (r) => {
    const wasPlaying = room && room.playing;
    room = r;
    maybeShareStats(r);
    chat = r.chat || [];
    if (!r.playing) gameState = null;
    if (wasPlaying && !r.playing) closeModals();
    renderChat();
    showScreen();
    Cup.update(r);
  });
  socket.on('game:state', (s) => {
    if (!gameState || gameState.game !== s.game) Emo.clear();
    Emo.observe(s);
    try { Stats.record(s, room); } catch (e) { /* bảng xếp hạng không được làm hỏng ván */ }
    try { Replay.capture(s); } catch (e) { /* ghi lại ván không được làm hỏng ván */ }
    gameState = s;
    const myTurn = s.turn === playerId;
    if (myTurn && !lastTurnWasMe) { UI.buzz(); setTimeout(() => UI.sfx('turn'), 300); }
    lastTurnWasMe = myTurn;
    Replay.poke();
    showScreen();
  });
  socket.on('chat', (m) => {
    chat.push(m);
    if (!m.system) chatBubble(m);
    if ($('chat').classList.contains('hidden') && !m.system) {
      unread++;
      $('chat-badge').textContent = unread;
      $('chat-badge').classList.remove('hidden');
      UI.toast(`💬 ${m.from}: ${m.text}`);
    }
    renderChat();
  });
  socket.on('room:kicked', () => {
    room = null; gameState = null;
    Net.leave();
    UI.toast('Bạn đã được mời ra khỏi phòng.', 'error');
    showScreen();
  });

  // ---------- Màn hình ----------
  function showScreen() {
    const screen = !room ? 'home' : room.playing && gameState ? 'game' : 'room';
    for (const s of ['home', 'room', 'game']) $('screen-' + s).classList.toggle('hidden', s !== screen);
    setAwake(!!room);
    if (screen === 'game' && gameState) Tour.maybe(gameState.game); else Tour.close();
    if (document.body.dataset.screen !== screen) window.scrollTo(0, 0); // sang màn khác thì xem từ đầu trang
    document.body.dataset.screen = screen;
    if (screen === 'home') renderHome();
    if (screen === 'room') renderRoom();
    if (screen === 'game') renderGame();
    if (screen !== 'game' && window.Table3D) Table3D.off();
    if (screen !== 'game') { $('chat').classList.add('hidden'); $('replay-fab').classList.add('hidden'); Replay.stop(true); }
  }

  function pickerHTML(current, disabled) {
    return GAME_ORDER.map((id) => `
      <button class="game-option g-${id} ${id === current ? 'active' : ''}" data-game="${id}" ${disabled ? 'disabled' : ''}>
        <span class="go-table"><span class="go-icon">${ART.gameIcon(id) || GAME_INFO[id].icon}</span></span>
        <span class="go-name">${GAME_NAMES[id]}</span>
        <span class="go-desc">${GAME_INFO[id].desc}</span>
      </button>`).join('');
  }

  // ---------- Chơi với máy ----------
  const LEVELS = [
    { id: 'easy', icon: '🟢', name: 'Dễ', tag: 'Làm quen', desc: 'Đi đúng luật, biết chặn bài, đá ngựa, mua đất — nhưng hay liều và không tính xa.' },
    { id: 'medium', icon: '🟡', name: 'Vừa', tag: 'Thử thách', desc: 'Giữ bài mạnh, tính tỉ lệ thắng, tránh nước nguy hiểm. Thỉnh thoảng vẫn sơ suất.' },
    { id: 'hard', icon: '🔴', name: 'Khó', tag: 'Cao thủ', desc: 'Đếm bài, tính trước nhiều nước, canh từng sơ hở và dồn vốn rất khôn.' },
  ];
  const LEVEL_NAME = Object.fromEntries(LEVELS.map((l) => [l.id, l.name]));
  const MAX_PLAYERS = { tienlen: 4, samloc: 5, poker: 8, cangua: 4, typhu: 6, baucua: 6, xidach: 6, phom: 4, oanquan: 2, loto: 10 };
  const DEFAULT_BOTS = { tienlen: 3, samloc: 3, poker: 4, cangua: 3, typhu: 3, baucua: 3, xidach: 3, phom: 3, oanquan: 1, loto: 4 };
  let soloLevel = store.get('vct-level') || 'medium';
  const botCountFor = (g) => {
    const v = Number(store.get('vct-bots-' + g)) || DEFAULT_BOTS[g];
    return Math.max(1, Math.min(MAX_PLAYERS[g] - 1, v));
  };

  // ---------- Trang trí theo mùa (Tết: hoa mai rơi; Trung thu: lồng đèn) ----------
  const SEASON = Season.current();
  if (SEASON) {
    document.body.classList.add('season-' + SEASON);
    const deco = document.createElement('div');
    deco.className = 'season-deco';
    deco.setAttribute('aria-hidden', 'true');
    deco.innerHTML = SEASON === 'tet'
      ? Array.from({ length: 9 }, (_, i) => `<i style="--x:${(i * 11 + 4) % 100}%;--d:${7 + (i % 4) * 2}s;--w:${-i * 1.7}s">🌼</i>`).join('')
      : Array.from({ length: 5 }, (_, i) => `<i style="--x:${8 + i * 21}%;--w:${-i * 0.7}s">🏮</i>`).join('');
    document.body.appendChild(deco);
    const tag = document.querySelector('.brand .tagline');
    if (tag) tag.insertAdjacentHTML('afterend', `<p class="season-greet">${SEASON === 'tet' ? '🧧 Xuân về — chúc cả nhà năm mới an khang, chơi gì cũng thắng!' : '🏮 Trung thu đoàn viên — rước đèn, phá cỗ, chơi cùng cả nhà!'}</p>`);
  }

  function renderHome() {
    $('game-picker').innerHTML = pickerHTML(selectedGame);
    $('btn-avatar').innerHTML = Avatar.svg(myAvatar, { size: 96 });
    $('level-picker').innerHTML = LEVELS.map((l) => `
      <button class="level-option lv-${l.id} ${l.id === soloLevel ? 'active' : ''}" data-level="${l.id}">
        <span class="lv-head"><span class="lv-icon">${l.icon}</span><b>${l.name}</b><small>${l.tag}</small></span>
        <span class="lv-desc">${l.desc}</span>
      </button>`).join('');
    $('bot-count').textContent = botCountFor(selectedGame);
    $('btn-solo').textContent = `▶ Chơi ${GAME_NAMES[selectedGame]} với ${botCountFor(selectedGame)} máy (${LEVEL_NAME[soloLevel]})`;
  }
  $('level-picker').addEventListener('click', (e) => {
    const b = e.target.closest('[data-level]');
    if (!b) return;
    soloLevel = b.dataset.level;
    store.set('vct-level', soloLevel);
    renderHome();
  });
  const stepBots = (d) => { store.set('vct-bots-' + selectedGame, botCountFor(selectedGame) + d); renderHome(); };
  $('bot-minus').onclick = () => stepBots(-1);
  $('bot-plus').onclick = () => stepBots(1);
  $('btn-solo').onclick = async () => {
    const name = getName();
    if (!name) return;
    const btn = $('btn-solo');
    busy(btn, true, 'Đang dọn bàn…');
    try {
      if (P2P) await Net.host({ offline: true });
      const r = await emit('room:create', { name, game: selectedGame, avatar: myAvatar });
      if (!r.ok) return;
      for (let k = 0; k < botCountFor(selectedGame); k++) {
        const b = await emit('room:addBot', { level: soloLevel });
        if (!b.ok) return;
      }
      await emit('room:start');
    } catch (e) {
      UI.toast(e.message || 'Không mở được bàn chơi.', 'error');
    } finally { busy(btn, false); renderHome(); }
  };
  $('game-picker').addEventListener('click', (e) => {
    const b = e.target.closest('[data-game]');
    if (!b) return;
    selectedGame = b.dataset.game;
    store.set('vct-game', selectedGame);
    renderHome();
  });

  function getName() {
    const name = $('inp-name').value.trim();
    if (!name) { UI.toast('Nhập tên của bạn trước nhé!', 'error'); $('inp-name').focus(); return null; }
    store.set('vct-name', name);
    return name;
  }
  $('btn-create').onclick = async () => {
    const name = getName();
    if (!name) return;
    if (P2P) {
      busy($('btn-create'), true, 'Đang mở bàn…');
      try { await Net.host(); } catch (e) { UI.toast(e.message || 'Không mở được bàn chơi.', 'error', 7000); return; } finally { busy($('btn-create'), false); }
      // Thử mạng ngầm: mạng khó thì nhắc ngay ở phòng chờ, trước khi bạn bè loay hoay không vào được
      Net.checkNetwork().then(() => { if (room) renderRoom(); }).catch(() => {});
    }
    await emit('room:create', { name, game: selectedGame, avatar: myAvatar });
  };
  const join = async () => {
    const name = getName();
    const code = $('inp-code').value.trim().toUpperCase();
    if (!name) return;
    if (code.length !== 4) return UI.toast('Mã phòng gồm 4 ký tự.', 'error');
    if (P2P) {
      busy($('btn-join'), true, '…');
      try { await Net.join(code); } catch (e) {
        if (e.type === 'ice') showNet(e.message); else UI.toast(e.message || 'Không vào được phòng.', 'error', 7000);
        return;
      } finally { busy($('btn-join'), false); }
    }
    await emit('room:join', { name, code, avatar: myAvatar });
  };
  $('btn-join').onclick = join;
  $('inp-code').addEventListener('keydown', (e) => { if (e.key === 'Enter') join(); });
  $('inp-code').addEventListener('input', (e) => { e.target.value = e.target.value.toUpperCase(); });

  if (P2P) {
    window.__lanUrl = pageBase();
    $('lan-info').innerHTML = '🌐 <b>Chơi online</b> — mở bàn rồi gửi link / mã phòng cho bạn bè. Chủ phòng giữ trang này mở trong lúc chơi; lỡ thoát thì máy khác tự lên thay.';
    // Tải lại trang khi đang là khách: tự vào lại phòng cũ
    const hs = Net.savedHost();
    const saved = Net.savedRoom();
    if (hs) {
      // Chủ phòng lỡ tải lại / đóng trang: mở lại đúng ván, giữ mã phòng để mọi người tự vào lại
      connStatus(hs.offline ? 'Đang mở lại ván đang chơi…' : `Đang mở lại phòng ${hs.code}… (có thể mất tới 45 giây)`, false);
      Net.host({ restore: hs }).then(() => {
        $('conn-status').classList.add('hidden');
        const info = Net.hostInfo();
        if (!info) UI.toast('Phòng đã có chủ phòng mới — bạn vào lại ván đang chơi ✓');
        else if (info && info.codeChanged) UI.toast(`Mã cũ chưa dùng lại được — phòng mới: ${info.code}. Gửi mã mới cho mọi người nhé (vào lại vẫn giữ chỗ).`, 'error');
        else UI.toast('Đã mở lại ván đang chơi ✓');
      }).catch((e) => {
        $('conn-status').classList.add('hidden');
        UI.toast('Không mở lại được phòng cũ: ' + (e.message || 'lỗi mạng'), 'error');
      });
    } else if (saved) {
      connStatus(`Đang vào lại phòng ${saved}…`, true);
      // chủ phòng có thể đang được chuyển đúng lúc này: thử vài lần
      (async () => {
        for (let k = 0; k < 4 && !room; k++) {
          try { await Net.join(saved); return; } catch (e) { await new Promise((r) => setTimeout(r, 1500)); }
          if (cancelRejoin) return;
        }
        $('conn-status').classList.add('hidden');
      })();
    }
  } else fetch('api/info').then((r) => r.json()).then((info) => {
    // Chỉ khi mở bằng localhost mới cần chỉ địa chỉ Wi-Fi nội bộ; còn lại (mở qua IP LAN
    // hoặc chạy online) thì chính địa chỉ đang mở là link để mời bạn bè.
    const onLocalhost = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(location.hostname);
    const urls = onLocalhost ? info.lanUrls || [] : [];
    window.__lanUrl = urls[0] || location.origin;
    $('lan-info').innerHTML = urls.length
      ? `📶 Bạn bè cùng Wi-Fi mở: ${urls.map((u) => `<b>${UI.esc(u)}</b>`).join(' hoặc ')}`
      : `🔗 Mời bạn bè mở: <b>${UI.esc(location.origin)}</b>`;
  }).catch(() => {});

  // ---------- Phòng chờ ----------
  function isHost() { return room && room.hostId === playerId; }

  function playerListHTML(withKick) {
    return room.players.map((p) => `
      <li class="${p.connected ? '' : 'offline'}">
        <span class="avatar-img">${Avatar.svg(p.avatar, { size: 44 })}</span>
        <span class="pl-name">${UI.esc(p.name)}${p.id === playerId ? ' <i class="muted">(bạn)</i>' : ''}</span>
        ${p.id === room.hostId ? '<span class="tag">👑 Chủ phòng</span>' : ''}
        ${p.bot ? `<span class="tag lv-${p.bot}">Máy ${LEVEL_NAME[p.bot] || ''}</span>` : ''}
        ${p.left ? '<span class="tag gray">Đã rời</span>' : !p.connected ? `<span class="tag gray">${p.away ? 'Vắng — máy đi thay' : 'Mất kết nối'}</span>` : ''}
        ${withKick && isHost() && p.id !== playerId ? `<button class="btn btn-ghost btn-small" data-kick="${p.id}">Mời ra</button>` : ''}
      </li>`).join('');
  }

  function renderRoom() {
    $('room-code').textContent = room.code;
    const shareUrl = P2P ? inviteLink(room.code) : (window.__lanUrl || location.origin);
    const offline = P2P && Net.isOffline();
    $('share-hint').innerHTML = offline
      ? '🔒 Bàn chơi một mình với máy (không cần mạng). Muốn mời bạn bè: rời phòng rồi bấm <b>♠ Mở bàn chơi</b>.'
      : `Bạn bè mở <b id="share-url">${UI.esc(shareUrl.split('&t=')[0])}</b> rồi nhập mã phòng ở trên để vào.${turnParam() ? ' <span class="muted">(chạm mã phòng để chép link mời — có kèm máy chủ chuyển tiếp 🛰)</span>' : ''}${netWarnHTML()}`;
    $('add-bot-row').classList.toggle('hidden', !isHost() || room.playing);
    $('room-game-picker').innerHTML = pickerHTML(room.gameId, !isHost());
    const active = room.players.filter((p) => !p.left).length;
    Cup.lobby(room, active);
    const meta = room.gameMeta;
    $('player-count').textContent = room.cupPlan ? `(${active} người)` : `(${active} — ${meta.name} cần ${meta.minPlayers}–${meta.maxPlayers})`;
    const lineup = room.players.filter((p) => !p.left);
    $('room-lineup').innerHTML = lineup.map((p, i) => `<div class="lu-fig${p.connected ? '' : ' offline'}" style="--i:${i}">${Avatar.svg(p.avatar, { size: lineup.length <= 2 ? 108 : lineup.length === 3 ? 90 : lineup.length === 4 ? 70 : 54, full: true })}<b>${UI.esc(p.name)}</b></div>`).join('');
    $('room-players').innerHTML = playerListHTML(true);
    $('btn-start').classList.toggle('hidden', !isHost());
    $('wait-host').classList.toggle('hidden', isHost());
    if (room.cupPlan) return Cup.startButton($('btn-start'), room, active);
    const ok = active >= meta.minPlayers && active <= meta.maxPlayers;
    $('btn-start').disabled = !ok;
    $('btn-start').textContent = ok ? `Bắt đầu ${meta.name}` : active < meta.minPlayers ? `Cần thêm ${meta.minPlayers - active} người nữa` : `Quá số người (tối đa ${meta.maxPlayers})`;
  }

  $('room-game-picker').addEventListener('click', (e) => {
    const b = e.target.closest('[data-game]');
    if (!b || !isHost()) return;
    if (room.cupPlan) Cup.toggle(room, b.dataset.game); else emit('room:setGame', { game: b.dataset.game });
  });
  $('room-players').addEventListener('click', (e) => {
    const b = e.target.closest('[data-kick]');
    if (b && confirm('Mời người này ra khỏi phòng?')) emit('room:kick', { playerId: b.dataset.kick });
  });
  $('btn-start').onclick = () => emit(room.cupPlan ? 'cup:start' : 'room:start');
  Cup.init({ emit, me: playerId, isHost, room: () => room, names: GAME_NAMES, icons: GAME_INFO, max: MAX_PLAYERS, store, openModal, closeModals });
  $('game-room-code').onclick = () => { if (room && room.cup) Cup.open(); };
  $('add-bot-row').addEventListener('click', (e) => {
    const b = e.target.closest('[data-addbot]');
    if (b) emit('room:addBot', { level: b.dataset.addbot });
  });
  const leave = async () => {
    const others = room && room.players.some((p) => p.id !== playerId && !p.left && !p.bot);
    if (P2P && Net.isHosting() && others) {
      if (!confirm(Net.canPass() ? 'Rời phòng? Người khác sẽ tự lên làm chủ phòng, mọi người chơi tiếp bình thường.' : 'Bạn là chủ phòng — rời đi sẽ đóng phòng của mọi người. Tiếp tục?')) return;
    } else if (room && room.playing && !confirm('Rời phòng khi đang chơi? Máy sẽ tự đi thay bạn.')) return;
    await emit('room:leave');
    await Net.leave();
    room = null; gameState = null;
    closeModals();
    showScreen();
  };
  $('btn-leave').onclick = leave;
  $('room-code').onclick = () => {
    const link = inviteLink(room.code);
    navigator.clipboard && navigator.clipboard.writeText(link).then(() => UI.toast('Đã chép link mời vào bộ nhớ tạm!'));
  };

  // ---------- Trong game ----------
  const ctx = {
    me: playerId,
    // Giải đấu: chặng đã xong thì nút "ván mới" mở bảng điểm thay vì chia tiếp
    act: async (action) => (action.type === 'next' && Cup.idle(room) ? Cup.open() : emit('game:action', action)),
    hint: () => emit('game:hint'),
    isHost,
    toast: UI.toast,
    /** SVG nhân vật của người chơi theo id */
    avatar(id, size = 40, ring) {
      const p = room && room.players.find((x) => x.id === id);
      const emotion = size >= 34 && gameState ? Emo.get(id, gameState) : null;
      return Avatar.svg(p ? p.avatar : {}, { size, ring, emotion, lazy: true });
    },
    /** Nhân vật toàn thân (đầu to, thân nhỏ) */
    figure(id, size = 44) {
      const p = room && room.players.find((x) => x.id === id);
      const emotion = gameState ? Emo.get(id, gameState) : null;
      return Avatar.svg(p ? p.avatar : {}, { size, emotion, lazy: true, full: true });
    },
  };
  // Cảm xúc hết hạn → vẽ lại (gộp nhiều lần gọi trong cùng nhịp)
  let emoRedraw = 0;
  Emo.onChange(() => {
    if (emoRedraw) return;
    emoRedraw = requestAnimationFrame(() => { emoRedraw = 0; if (document.body.dataset.screen === 'game' && gameState) renderGame(); });
  });

  function renderGame() {
    const SHORT = { tienlen: 'Tiến Lên', samloc: 'Sâm Lốc', poker: 'Poker', cangua: 'Cá Ngựa', typhu: 'Tỷ Phú', baucua: 'Bầu Cua', xidach: 'Xì Dách', phom: 'Phỏm', oanquan: 'Ô Ăn Quan', loto: 'Lô Tô' };
    $('game-title').textContent = window.innerWidth < 600 ? SHORT[gameState.game] : GAME_NAMES[gameState.game];
    $('game-room-code').textContent = room.cup ? `🏆 ${room.cup.stage + 1}/${room.cup.stages.length}` : room.code;
    $('game-room-code').classList.toggle('cup', !!room.cup);
    const spectator = !room.gamePlayers.includes(playerId);
    $('spectator-bar').classList.toggle('hidden', !spectator);
    document.body.dataset.game = gameState.game;
    const view = window.GameViews[gameState.game];
    ctx.room = room;
    ctx.spectator = spectator;
    // Hết ván: hiện nút xem lại (đang xem lại thì để trình phát vẽ, không vẽ ván thật đè lên)
    $('replay-fab').classList.toggle('hidden', Replay.active || !Replay.has(gameState.game) || !Stats.outcome(gameState));
    if (Replay.active) { $('spectator-bar').classList.add('hidden'); return; }
    if (!view.uses3d && window.Table3D) Table3D.off();
    view.render($('game-root'), gameState, ctx);
    if (Cup.idle(room)) $('game-root').querySelectorAll('[data-act="next"]').forEach((b) => { b.disabled = false; b.textContent = room.cup.phase === 'done' ? '🏆 Xem trao cúp' : '🏆 Xem điểm giải đấu'; });
  }

  // ---------- Xem lại ván ----------
  function startReplay() {
    if (!gameState || !Replay.has(gameState.game)) return UI.toast('Chơi xong một ván rồi mới xem lại được nhé.');
    closeModals();
    Tour.close();
    const view = window.GameViews[gameState.game];
    const rctx = Object.assign({}, ctx, {
      spectator: true,
      act: async () => { UI.toast('Đang xem lại ván — bấm ✕ để quay về ván đang chơi.'); return { ok: false }; },
      hint: async () => ({ ok: false }),
    });
    $('replay-fab').classList.add('hidden');
    Replay.start({
      render: (s) => view.render($('game-root'), s, rctx),
      onExit: () => { if (gameState) renderGame(); },
      liveTurn: () => !!(gameState && gameState.turn === playerId && !Stats.outcome(gameState)),
    });
  }
  document.body.appendChild($('replay-fab')); // ra ngoài màn chơi để position: fixed bám đúng mép màn hình
  $('replay-fab').onclick = startReplay;

  // ---------- Tạo hình nhân vật ----------
  let draft = null;
  let aeTab = 'hair';
  const TAB_ORDER = ['figure', 'face', 'beard', 'skin', 'hair', 'hairColor', 'eyes', 'mouth', 'outfit', 'outfitColor', 'pose', 'prop', 'acc', 'bg'];
  const FULL_TABS = new Set(['outfit', 'outfitColor', 'pose', 'prop']);
  function openEditor() {
    draft = { ...myAvatar };
    $('ae-name').value = $('inp-name').value || store.get('vct-name') || '';
    renderEditor();
    openModal('avatar-modal');
  }
  function renderEditor() {
    $('ae-preview').innerHTML = Avatar.svg(draft, { size: 120, full: true });
    // Bộ đồ theo mùa: một chạm mặc cả bộ (bộ của mùa đang tới xếp trước)
    const now = Season.current();
    const sets = Object.entries(Season.SETS).sort((a, b) => (b[0] === now) - (a[0] === now));
    $('ae-sets').innerHTML = sets.map(([id, s]) => `<button class="ae-set ${id === now ? 'now' : ''}" data-set="${id}">${s.label}${id === now ? '<i>Đang tới mùa</i>' : ''}</button>`).join('');
    // râu chỉ có ở dáng nam: dáng nữ thì giấu mục này đi
    const lady = draft.figure ? draft.figure === 2 : draft.outfit === 5 || [2, 3, 5].includes(draft.hair) || [8, 11].includes(draft.acc);
    if (lady && aeTab === 'beard') aeTab = 'face';
    $('ae-tabs').innerHTML = TAB_ORDER.filter((k) => !(lady && k === 'beard')).map((k) => `<button class="ae-tab ${k === aeTab ? 'active' : ''}" data-tab="${k}">${Avatar.OPTIONS[k].label}</button>`).join('');
    const opt = Avatar.OPTIONS[aeTab];
    let html = '';
    for (let i = 0; i < opt.count; i++) {
      const active = draft[aeTab] === i ? 'active' : '';
      if (opt.colors) {
        // lựa chọn màu: hiện luôn nhân vật với màu đó để thấy ngay
        const hat = Avatar.HATS.includes(draft.acc) && aeTab === 'hairColor' ? { acc: 0 } : {};
        html += `<button class="ae-opt ${active}" data-val="${i}">${Avatar.svg({ ...draft, ...hat, [aeTab]: i }, FULL_TABS.has(aeTab) ? { size: 44, full: true } : { size: 56 })}<span class="swatch" style="background:${opt.colors[i]}"></span></button>`;
      } else {
        // Xem kiểu tóc: tạm bỏ mũ/nón để thấy rõ khác biệt
        const hat = Avatar.HATS.includes(draft.acc) && (aeTab === 'hair') ? { acc: 0 } : {};
        html += `<button class="ae-opt ${active}" data-val="${i}">${Avatar.svg({ ...draft, ...hat, [aeTab]: i }, FULL_TABS.has(aeTab) ? { size: 44, full: true } : { size: 56 })}<small>${opt.names[i]}</small></button>`;
      }
    }
    $('ae-options').innerHTML = html;
  }
  $('ae-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (b) { aeTab = b.dataset.tab; renderEditor(); }
  });
  $('ae-options').addEventListener('click', (e) => {
    const b = e.target.closest('[data-val]');
    if (!b) return;
    draft[aeTab] = Number(b.dataset.val);
    UI.sfx('step');
    renderEditor();
    $('ae-preview').firstElementChild.animate([{ transform: 'scale(.9) rotate(-4deg)' }, { transform: 'scale(1.05) rotate(2deg)' }, { transform: 'none' }], { duration: 300 });
  });
  $('ae-sets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-set]');
    if (!b) return;
    draft = { ...draft, ...Season.outfitFor(b.dataset.set) };
    UI.sfx('buy');
    renderEditor();
    $('ae-preview').firstElementChild.animate([{ transform: 'scale(.85) rotate(-6deg)' }, { transform: 'scale(1.08) rotate(3deg)' }, { transform: 'none' }], { duration: 380 });
  });
  $('ae-random').onclick = () => { draft = Avatar.random(); renderEditor(); UI.sfx('dice'); };
  $('ae-save').onclick = async () => {
    const name = $('ae-name').value.trim();
    if (!name) { UI.toast('Đặt tên cho nhân vật nhé!', 'error'); $('ae-name').focus(); return; }
    myAvatar = Avatar.normalize(draft);
    store.set('vct-avatar', JSON.stringify(myAvatar));
    store.set('vct-name', name);
    $('inp-name').value = name;
    closeModals();
    UI.sfx('buy');
    await emit('profile', { name, avatar: myAvatar });
    showScreen();
  };
  $('btn-avatar').onclick = openEditor;
  $('btn-edit-avatar').onclick = openEditor;
  $('btn-room-avatar').onclick = openEditor;
  $('inp-name').addEventListener('change', () => store.set('vct-name', $('inp-name').value.trim()));

  // ---------- Âm thanh ----------
  const soundBtn = $('btn-sound');
  const syncSound = () => { soundBtn.textContent = UI.muted ? '🔇' : '🔊'; };
  soundBtn.onclick = () => { UI.setMuted(!UI.muted); syncSound(); if (!UI.muted) UI.sfx('turn'); };
  syncSound();

  // ---------- Menu, luật chơi ----------
  function openModal(id) { $(id).classList.remove('hidden'); }
  function closeModals() { document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden')); }
  document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => {
    if (e.target === m || e.target.closest('[data-close]')) m.classList.add('hidden');
  }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModals(); });

  async function showRules(gameId) {
    $('rules-title').textContent = 'Luật chơi — ' + GAME_NAMES[gameId];
    $('rules-body').textContent = 'Đang tải…';
    openModal('rules-modal');
    try {
      const md = await (await fetch(P2P ? `rules/${gameId}.md` : `rules/${gameId}`)).text();
      $('rules-body').innerHTML = UI.markdown(md);
      $('rules-body').scrollTop = 0;
    } catch (e) {
      $('rules-body').textContent = 'Không tải được luật chơi.';
    }
  }
  window.showRules = showRules;
  $('btn-room-rules').onclick = () => showRules(room.gameId);
  $('btn-game-rules').onclick = () => showRules(gameState.game);

  $('btn-game-menu').onclick = () => {
    $('menu-stop').classList.toggle('hidden', !isHost());
    $('menu-stop').textContent = room.cup ? '⏹ Dừng giải đấu, về phòng chờ' : '⏹ Kết thúc ván, về phòng chờ';
    $('menu-cup').classList.toggle('hidden', !room.cup);
    $('menu-cut').classList.toggle('hidden', !room.cup || !isHost() || Cup.idle(room));
    $('menu-player-list').classList.add('hidden');
    openModal('menu-modal');
  };
  // Chế độ hiệu ứng: Tự động → Đẹp → Nhẹ
  const QUALITY_LABEL = { auto: 'Tự động', high: 'Đẹp', lite: 'Nhẹ (máy yếu)' };
  const syncQuality = () => {
    const now = UI.isLite() ? 'Nhẹ' : 'Đẹp';
    $('menu-quality').textContent = `✨ Hiệu ứng: ${QUALITY_LABEL[UI.qualityPref]}${UI.qualityPref === 'auto' ? ` (đang ${now})` : ''}`;
  };
  $('menu-quality').onclick = () => {
    const next = { auto: 'high', high: 'lite', lite: 'auto' }[UI.qualityPref] || 'auto';
    UI.setQuality(next);
    syncQuality();
    sync3d();
    if (gameState && !Replay.active) renderGame();
  };
  $('btn-game-menu').addEventListener('click', syncQuality);
  // Bàn 3D (Tiến Lên, Sâm Lốc): Tự động → Bật → Tắt
  const sync3d = () => { $('menu-3d').textContent = Table3D.label(); };
  $('menu-3d').onclick = () => {
    if (!Table3D.supported()) return UI.toast('Máy này chưa hỗ trợ đồ hoạ 3D (WebGL 2) — dùng bàn thường nhé.');
    Table3D.setPref({ auto: 'on', on: 'off', off: 'auto' }[Table3D.pref] || 'auto');
    sync3d();
    if (gameState && !Replay.active) renderGame();
  };
  $('btn-game-menu').addEventListener('click', sync3d);
  // Rung: bật/tắt riêng (máy không hỗ trợ rung thì ẩn nút)
  // ---------- Chữ to (ông bà) ----------
  const syncBig = () => {
    $('btn-big').setAttribute('aria-pressed', UI.big ? 'true' : 'false');
    $('btn-big').classList.toggle('on', UI.big);
    $('btn-big').querySelector('.bt-state').textContent = UI.big ? 'Bật' : 'Tắt';
    $('menu-big').textContent = `👓 Chữ to: ${UI.big ? 'Bật' : 'Tắt'}`;
  };
  const toggleBig = () => {
    UI.setBig(!UI.big);
    syncBig();
    syncQuality();
    if (gameState) renderGame();
    UI.toast(UI.big ? '👓 Đã bật chữ to — tắt lại ở cùng chỗ này' : 'Đã tắt chữ to');
  };
  $('btn-big').onclick = toggleBig;
  $('menu-big').onclick = toggleBig;
  syncBig();

  const syncHaptic = () => { $('menu-haptic').textContent = `📳 Rung: ${Sound.hapticOn ? 'Bật' : 'Tắt'}`; };
  if (!navigator.vibrate) $('menu-haptic').classList.add('hidden');
  $('menu-haptic').onclick = () => { Sound.setHaptic(!Sound.hapticOn); syncHaptic(); };
  $('btn-game-menu').addEventListener('click', syncHaptic);

  // ---------- Bảng xếp hạng gia đình ----------
  let lbGame = 'all';
  // ---------- Kiểm tra kết nối (chơi online P2P) ----------
  function netWarnHTML() {
    const r = P2P && Net.lastCheck && Net.lastCheck();
    if (!r || Net.isOffline() || r.level === 'open' || r.level === 'relay') return '';
    return `<span class="net-warn">${ICE.ADVICE[r.level].icon} ${ICE.ADVICE[r.level].title}: người ở mạng khác có thể không vào được. <button class="btn btn-ghost btn-small" data-net>Xem cách khắc phục</button></span>`;
  }
  function netResultHTML(r, note) {
    const a = ICE.ADVICE[r.level];
    const turnBad = r.turnTried && !r.relay;
    return `${note ? `<div class="net-note">${UI.esc(note)}</div>` : ''}
      <div class="net-verdict lv-${r.level}"><b>${a.icon} ${a.title}</b><p>${a.text}</p></div>
      ${turnBad ? '<div class="net-note">⚠️ Đã có máy chủ chuyển tiếp nhưng không dùng được — kiểm tra lại địa chỉ, tên đăng nhập và mật khẩu.</div>' : ''}
      <ul class="net-facts muted">
        <li>Hỏi đường qua Internet (STUN): ${r.srflx ? '✓ được' : '✗ không được'}${r.symmetric ? ' — cổng thay đổi (NAT đối xứng)' : ''}</li>
        <li>Máy chủ chuyển tiếp (TURN): ${r.relay ? '✓ hoạt động' : r.turnTried ? '✗ không kết nối được' : 'chưa có'}</li>
        <li>Chung Wi-Fi với nhau: luôn chơi được</li>
      </ul>`;
  }
  async function runNetCheck(note) {
    $('net-result').innerHTML = `${note ? `<div class="net-note">${UI.esc(note)}</div>` : ''}<div class="net-verdict"><b>⏳ Đang kiểm tra mạng…</b><p>Mất khoảng 5 giây.</p></div>`;
    $('net-recheck').disabled = true;
    try { $('net-result').innerHTML = netResultHTML(await Net.checkNetwork(), note); } catch (e) { $('net-result').innerHTML = '<div class="net-verdict"><b>Không kiểm tra được</b></div>'; }
    $('net-recheck').disabled = false;
    if (room) renderRoom();
  }
  function showNet(note) {
    const t = ICE.saved();
    $('turn-urls').value = t ? [].concat(t.urls).join(', ') : '';
    $('turn-user').value = t ? t.username : '';
    $('turn-pass').value = t ? t.credential : '';
    if (note) $('net-turn').open = true;
    openModal('net-modal');
    runNetCheck(note);
  }
  if (P2P) {
    $('btn-net').classList.remove('hidden');
    $('btn-net').onclick = () => showNet();
    $('net-recheck').onclick = () => runNetCheck();
    $('turn-save').onclick = () => {
      const t = ICE.save({ urls: $('turn-urls').value, username: $('turn-user').value.trim(), credential: $('turn-pass').value });
      if (!t) { UI.toast('Thông tin chưa đúng: địa chỉ phải bắt đầu bằng turn: hoặc turns:, và cần cả tên đăng nhập lẫn mật khẩu.', 'error', 6000); return; }
      UI.toast('Đã lưu máy chủ chuyển tiếp — đang kiểm tra…');
      runNetCheck();
    };
    $('turn-clear').onclick = () => { ICE.save(null); ['turn-urls', 'turn-user', 'turn-pass'].forEach((id) => ($(id).value = '')); runNetCheck(); };
    document.addEventListener('click', (e) => { if (e.target.closest('[data-net]')) showNet(); });
  }

  // ---------- Lì xì Tết (mỗi người mỗi ngày một bao, trong tuần giáp Tết tới hết mùng 15) ----------
  function renderLixi() {
    const box = $('lixi-box');
    const info = Season.tetInfo();
    if (!info || !info.active) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const name = $('inp-name').value.trim();
    const today = Season.vnDay();
    const got = name ? Stats.lixiOf(name, today) : 0;
    const board = '<button class="btn btn-ghost btn-small" data-tetboard>🏆 Bảng Tết</button>';
    if (!info.lixi) {
      box.className = 'lixi-box wait';
      box.innerHTML = `<span class="lx-mini">🧧</span><div class="grow"><b>Tết ${info.name} ${info.icon}</b><small>${Season.tetDayName(info.day)} · lì xì mở từ tuần giáp Tết</small></div>${board}`;
    } else if (got) {
      box.className = 'lixi-box done';
      box.innerHTML = `<span class="lx-mini">🧧</span><div class="grow"><b>Hôm nay ${UI.esc(name)} đã nhận lì xì +${got}</b><small>${Season.tetDayName(info.day)} · mai quay lại nhận tiếp nhé</small></div>${board}`;
    } else {
      box.className = 'lixi-box ready';
      box.innerHTML = `<button class="lx-open" data-lixi><span class="lx-env-mini"><i>福</i></span><span class="grow"><b>Lì xì hôm nay — chạm để mở!</b><small>${Season.tetDayName(info.day)}${info.day === 0 ? ' · mùng 1 được gấp đôi 🎉' : ''}</small></span></button>${board}`;
    }
  }
  function openLixi() {
    const name = $('inp-name').value.trim();
    if (!name) { UI.toast('Nhập tên nhân vật trước — lì xì ghi theo tên nhé!', 'error'); $('inp-name').focus(); return; }
    const info = Season.tetInfo();
    if (!info || !info.lixi) return;
    const today = Season.vnDay();
    if (Stats.lixiOf(name, today)) { renderLixi(); return; }
    const roll = Season.lixiRoll(Math.random, info.day);
    store.set('vct-name', name);
    Stats.addLixi(name, today, roll.amt, myAvatar);
    $('lixi-stage').innerHTML = `
      <div class="lx-env" data-key="env"><div class="lx-card"><small>Lộc của ${UI.esc(name)}</small><b>+${roll.amt}</b><span>điểm may mắn${roll.bonus > 1 ? ' (mùng 1 ×2)' : ''}</span></div>
        <div class="lx-front"><i>福</i></div><div class="lx-flap"></div></div>
      <p class="lx-wish">“${UI.esc(roll.wish)}”</p>
      <p class="muted lx-note">Lì xì được cộng vào <b>🏆 Bảng Tết</b> (danh hiệu 🧧 Lộc nhất nhà). Mai quay lại nhận bao mới!</p>
      <button class="btn btn-primary" data-tetboard>🏆 Xem Bảng Tết</button>`;
    openModal('lixi-modal');
    const env = $('lixi-stage').querySelector('.lx-env');
    UI.sfx('chip');
    setTimeout(() => {
      env.classList.add('open');
      UI.sfx(roll.base >= 8 ? 'fanfare' : 'coin');
      UI.buzz('win');
      if (window.FX) { FX.confetti(); if (roll.base >= 18) FX.banner('LỘC LỚN!', { sub: `+${roll.amt} điểm may mắn`, duration: 1600 }); }
    }, 650);
    renderLixi();
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-lixi]')) openLixi();
    else if (e.target.closest('[data-tetboard]')) { closeModals(); showBoard('tet'); }
  });
  $('inp-name').addEventListener('input', () => renderLixi());
  renderLixi();
  setInterval(renderLixi, 60 * 1000); // qua nửa đêm: bao lì xì mới

  let lbPerson = null; // đang xem thống kê cá nhân của ai (null = bảng xếp hạng)
  const myBoardName = () => ($('inp-name').value || store.get('vct-name') || '').trim();
  function showBoard(game) {
    if (game) { lbGame = game; lbPerson = null; }
    const body = $('board-body');
    body.innerHTML = lbPerson ? Stats.profileHTML(lbPerson, lbGame) : Stats.html(lbGame, myBoardName());
    body.classList.toggle('pf-mode', !!lbPerson);
    $('board-clear').classList.toggle('hidden', !!lbPerson);
    openModal('board-modal');
  }
  function showPerson(name) {
    lbPerson = name;
    showBoard();
    $('board-body').scrollTop = 0;
  }
  $('board-body').addEventListener('click', (e) => {
    const pr = e.target.closest('[data-person]');
    if (pr) { UI.sfx && UI.sfx('click'); showPerson(pr.dataset.person); return; }
    const t = e.target.closest('[data-lb]');
    if (t) showBoard(t.dataset.lb);
  });
  $('btn-board').onclick = () => { const t = Season.tetInfo(); showBoard(t && t.active ? 'tet' : 'all'); };
  $('menu-board').onclick = () => { closeModals(); showBoard(gameState ? gameState.game : 'all'); };
  $('menu-replay').onclick = startReplay;
  $('board-clear').onclick = () => {
    if (!confirm('Xoá toàn bộ bảng xếp hạng? Máy của mọi người khi vào chung phòng với bạn cũng sẽ xoá theo.')) return;
    Stats.clear();
    showBoard(lbGame);
  };

  $('menu-tour').onclick = () => { closeModals(); if (gameState) setTimeout(() => Tour.start(gameState.game), 250); };
  $('menu-players').onclick = () => {
    $('menu-player-list').innerHTML = playerListHTML(false);
    $('menu-player-list').classList.toggle('hidden');
  };
  $('menu-stop').onclick = async () => {
    if (!confirm(room.cup && room.cup.phase !== 'done' ? 'Dừng giải đấu? Điểm giải sẽ bị bỏ và không ai nhận cúp.' : 'Kết thúc ván này và quay về phòng chờ?')) return;
    await emit('room:stop');
    closeModals();
  };
  $('menu-leave').onclick = leave;
  $('menu-cup').onclick = () => { closeModals(); Cup.open(); };
  $('menu-cut').onclick = () => { closeModals(); Cup.cut(); };

  // ---------- Chat ----------
  /** Bong bóng chat/emoji bay lên từ nhân vật đang ngồi trên bàn */
  function chatBubble(m) {
    if (document.body.dataset.screen !== 'game' || !room || !m.text || m.text.length > 30) return;
    const p = room.players.find((x) => x.name === m.from);
    if (!p) return;
    const anchor = document.querySelector(`[data-anchor="seat-${p.id}"] .seat-av, [data-anchor="seat-${p.id}"], [data-pill="${p.id}"], [data-key="pl-${p.id}"]`);
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    if (!r.width) return;
    const b = document.createElement('div');
    const emojiOnly = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*$/u.test(m.text);
    b.className = 'fx-bubble' + (emojiOnly ? ' emoji' : '');
    b.textContent = m.text;
    b.style.left = r.left + r.width / 2 + 'px';
    const fig = anchor.querySelector('.c3d-cv'); // nhân vật 3D nhô cao hơn ô ghế: bong bóng nằm trên đầu
    b.style.top = (fig ? Math.min(r.top, anchor.querySelector('.c3d').getBoundingClientRect().top - 4) : r.top) + 'px';
    // Bong bóng cũ của cùng người đẩy lên trên, không chồng nhau
    document.querySelectorAll(`.fx-bubble[data-pid="${p.id}"]`).forEach((o) => { o.style.top = parseFloat(o.style.top) - (o.offsetHeight + 6) + 'px'; });
    b.dataset.pid = p.id;
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 2800);
    if (emojiOnly && /[😂🤣😄😁🎉👏]/u.test(m.text)) Emo.set(p.id, 'happy', 2000);
    else if (emojiOnly && /[😭😢😡😱]/u.test(m.text)) Emo.set(p.id, 'sad', 2000);
    else if (!emojiOnly) Emo.act(p.id, 'talk');
    if (gameState && document.body.dataset.screen === 'game' && Emo.get(p.id, gameState)) Emo.redraw();
  }
  function renderChat() {
    const list = $('chat-list');
    list.innerHTML = chat.map((m) => m.system
      ? `<div class="chat-msg system">${UI.esc(m.text)}</div>`
      : `<div class="chat-msg"><b>${UI.esc(m.from)}:</b> ${UI.esc(m.text)}</div>`).join('');
    list.scrollTop = list.scrollHeight;
  }
  $('btn-chat-toggle').onclick = () => {
    $('chat').classList.toggle('hidden');
    unread = 0;
    $('chat-badge').classList.add('hidden');
    renderChat();
    if (!$('chat').classList.contains('hidden') && window.innerWidth > 700) $('chat-input').focus();
  };
  $('btn-chat-close').onclick = () => $('chat').classList.add('hidden');
  $('chat-form').onsubmit = (e) => {
    e.preventDefault();
    const text = $('chat-input').value.trim();
    if (!text) return;
    socket.emit('chat', { text });
    $('chat-input').value = '';
  };
  document.querySelector('.quick-emoji').addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') socket.emit('chat', { text: e.target.textContent });
  });

  UI.detectQuality();
  showScreen();
})();
