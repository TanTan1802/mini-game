// Giao diện Cá Ngựa — bàn 17x17, đường đua 60 ô, mỗi màu 6 ô chuồng
(function () {
  // Toạ độ (hàng, cột) của 60 ô đường đua theo chiều kim đồng hồ
  const TRACK = [];
  for (let c = 0; c <= 6; c++) TRACK.push([7, c]);
  for (let r = 6; r >= 0; r--) TRACK.push([r, 7]);
  TRACK.push([0, 8]);
  for (let r = 0; r <= 6; r++) TRACK.push([r, 9]);
  for (let c = 10; c <= 16; c++) TRACK.push([7, c]);
  TRACK.push([8, 16]);
  for (let c = 16; c >= 10; c--) TRACK.push([9, c]);
  for (let r = 10; r <= 16; r++) TRACK.push([r, 9]);
  TRACK.push([16, 8]);
  for (let r = 16; r >= 10; r--) TRACK.push([r, 7]);
  for (let c = 6; c >= 0; c--) TRACK.push([9, c]);
  TRACK.push([8, 0]);

  const HOME = [(s) => [8, s], (s) => [s, 8], (s) => [8, 16 - s], (s) => [16 - s, 8]];
  const BASE = [[0, 0], [0, 10], [10, 10], [10, 0]];
  const START = [0, 15, 30, 45];
  const GATE = [59, 14, 29, 44];
  const STEP_MS = 190;
  const ROLL_MS = 1100;
  const HORSE_COLORS = ['#e2574c', '#4f8ee6', '#f2c94c', '#43b77a'];
  // Hình ngựa vẽ bằng ảnh nền CSS (.hz) thay cho SVG nội tuyến: bớt ~8KB HTML mỗi lần vẽ lại bàn
  const absPos = (color, rel) => (color * 15 + rel) % 60;

  let lastRollId = null;
  let lastMoveKey = null;
  let prevHorses = null; // { "color-h": horseState }
  let lastPhase = null;
  let lastRound = null;
  let prevScores = null;
  let autoRoll = null; // lượt đổ đã hẹn tự đi ngựa
  let autoTimer = 0;
  let latest = null;

  // Danh sách ô (data-cell) mà ngựa đi qua
  function pathCells(color, from, to) {
    const cells = [];
    if (from >= 0 && from < 60 && to < 60) {
      for (let k = from; k <= to; k++) cells.push('t' + absPos(color, k));
    } else if (from === 59 && to > 100) {
      cells.push('t' + absPos(color, 59));
      for (let st = 1; st <= to - 100; st++) cells.push(`h${color}-${st}`);
    } else if (from > 100 && to > 100) {
      cells.push(`h${color}-${from - 100}`, `h${color}-${to - 100}`);
    }
    return cells;
  }

  function render(root, s, ctx) {
    const myTurn = s.turn === ctx.me && s.phase !== 'ended';
    const movable = new Map(s.movable.map((m) => [m.h, m]));
    const me = s.players.find((p) => p.id === ctx.me);

    // ---- Phân tích thay đổi để tạo animation ----
    const rolled = lastRollId !== null && s.rollId !== lastRollId;
    const lm = s.lastMove;
    const moveKey = lm ? (lm.id !== undefined ? `m${lm.id}` : `${lm.player}-${lm.h}-${lm.from}-${lm.to}-${s.rollId}`) : '';
    const newMove = lastMoveKey !== null && lm && moveKey !== lastMoveKey;
    let walk = null;
    if (newMove) {
      const mover = s.players.find((p) => p.id === lm.player);
      const cells = pathCells(mover.color, lm.from, lm.to);
      if (cells.length >= 2) walk = { key: `horse-${mover.color}-${lm.h}`, cells, delay: rolled ? ROLL_MS : 0 };
    }
    const walkMs = walk ? walk.delay + UI.walkPlan(walk.cells.length - 1, STEP_MS).total : rolled ? ROLL_MS : 0;
    const kicked = new Set();
    const newRound = lastRound !== null && s.roundNo !== lastRound;
    if (newRound) prevHorses = null; // ván mới: ngựa về chuồng không phải bị đá
    if (prevHorses) {
      s.players.forEach((p) => p.horses.forEach((h, i) => {
        const before = prevHorses[`${p.color}-${i}`];
        if (before && before.state === 'track' && h.state === 'base') kicked.add(`${p.color}-${i}`);
      }));
    }
    if (rolled) UI.sfx('dice');
    if (kicked.size) {
      const before = prevHorses;
      setTimeout(() => {
        UI.sfx('kick');
        UI.buzz('hit');
        FX.banner('ĐÁ NGỰA!', { kind: 'red', duration: 1200 });
        const board = root.querySelector('#cn-board');
        const hit = [...kicked][0];
        FX.impact(root.querySelector(`[data-cell="t${before[hit].abs}"]`) || board, 1, { red: true, flat: 0.7 });
        FX.shake(board, 15);
      }, walkMs);
    }
    if (lastPhase && lastPhase !== 'ended' && s.phase === 'ended') {
      const w = s.players.find((p) => p.id === s.winner);
      setTimeout(() => {
        FX.banner('CHIẾN THẮNG', { sub: `${UI.esc(w.name)} đưa đủ 4 ngựa về chuồng` , duration: 2600 });
        FX.zoom(root.querySelector('#cn-board'));
        if (w.id === ctx.me) UI.buzz('win');
        FX.confetti();
        UI.sfx('fanfare');
      }, walkMs + 200);
    }
    if (rolled && s.dice === 6 && s.phase !== 'ended') setTimeout(() => FX.banner('RA 6!', { sub: 'Được đổ thêm lượt', duration: 1100 }), ROLL_MS);

    // ---- Vẽ bàn ----
    const cells = [];
    const at = (r, c, cls, inner, cellId) =>
      cells.push(`<div class="${cls}" style="grid-row:${r + 1};grid-column:${c + 1}" data-key="${cellId}" data-cell="${cellId}">${inner}</div>`);

    const onTrack = {};
    const onHome = {};
    const inBase = { 0: {}, 1: {}, 2: {}, 3: {} };
    s.players.forEach((p) => p.horses.forEach((h, i) => {
      const id = `${p.color}-${i}`;
      const isLast = lm && lm.player === p.id && lm.h === i;
      const canMove = p.id === ctx.me && movable.has(i);
      const delay = kicked.has(id) ? walkMs : walk && walk.key === `horse-${id}` ? 0 : (rolled ? ROLL_MS : 0);
      const el = `<div class="horse c${p.color} ${canMove ? 'movable' : ''} ${isLast ? 'last' : ''}" data-key="horse-${id}" data-flip="horse-${id}" data-flip-delay="${delay}" data-shadow
        ${canMove ? `data-h="${i}" title="${UI.esc(movable.get(i).label)}"` : ''}><i class="hz" data-lift></i><small>${i + 1}</small></div>`;
      if (h.state === 'track') onTrack[h.abs] = el;
      else if (h.state === 'home') onHome[`${p.color}-${h.step}`] = el;
      else inBase[p.color][i] = el;
    }));
    const targets = {};
    s.movable.forEach((m) => {
      const key = m.target.state === 'home' ? `h${me.color}-${m.target.step}` : 't' + m.target.abs;
      targets[key] = `<span class="target-mark ${m.kick ? 'kick' : ''}" data-key="tgt">${m.kick ? '💥' : m.h + 1}</span>`;
    });

    const usedColors = new Set(s.players.map((p) => p.color));
    BASE.forEach(([r, c], color) => {
      const used = usedColors.has(color);
      const owner = s.players.find((p) => p.color === color);
      const slots = [0, 1, 2, 3].map((k) => `<div class="slot" data-key="slot${k}">${inBase[color][k] || ''}</div>`).join('');
      cells.push(`<div class="cn-base c${color}${used ? '' : '-soft'} ${owner && owner.id === s.turn ? 'turn' : ''}" data-key="base${color}" style="grid-row:${r + 1}/span 7;grid-column:${c + 1}/span 7">
        ${used ? `<div class="base-name">${UI.esc(owner.name)}</div><div class="base-av">${ctx.avatar(owner.id, 64)}</div>${slots}` : ''}</div>`);
    });
    cells.push('<div class="cn-center" data-key="center" style="grid-row:8/span 3;grid-column:8/span 3"><span>🏆</span></div>');
    TRACK.forEach(([r, c], i) => {
      const sc = START.indexOf(i);
      const gc = GATE.indexOf(i);
      const cls = ['cn-cell', 'track'];
      if (sc >= 0) cls.push('start', `c${sc}-soft`);
      if (gc >= 0) cls.push('gate', `c${gc}-soft`);
      if (targets['t' + i]) cls.push('is-target');
      at(r, c, cls.join(' '), (onTrack[i] || '') + (targets['t' + i] || ''), 't' + i);
    });
    for (let color = 0; color < 4; color++) {
      for (let st = 1; st <= 6; st++) {
        const [r, c] = HOME[color](st);
        const id = `h${color}-${st}`;
        at(r, c, `cn-cell home c${color} ${targets[id] ? 'is-target' : ''}`, onHome[`${color}-${st}`] || targets[id] || `<span data-key="n">${st}</span>`, id);
      }
    }

    const turnP = s.players.find((p) => p.id === s.turn);
    const winner = s.players.find((p) => p.id === s.winner);
    let status;
    // Mọi nước đi đều tới cùng một ô (vd. xuất quân con nào cũng như nhau) → không cần chọn, tự đi
    const sameTarget = s.movable.length > 0 && new Set(s.movable.map((m) => JSON.stringify(m.target))).size === 1;
    const autoMove = myTurn && s.phase === 'move' && sameTarget;
    if (s.phase === 'ended') status = `🏆 ${UI.esc(winner.name)} chiến thắng!`;
    else if (myTurn) {
      status = s.phase === 'roll' ? '👉 Tới lượt bạn — chạm xúc xắc hoặc nút <b>Đổ xúc xắc</b>'
        : autoMove ? `🎲 Đổ được <b>${s.dice}</b> — chỉ có một cách đi, tự đi cho bạn…`
          : `🎲 Đổ được <b>${s.dice}</b> — chạm con ngựa đang nhún (số trên bàn là ô sẽ tới)`;
    }
    else status = `⏳ Lượt của ${UI.esc(turnP.name)} (${UI.esc(turnP.colorName)})`;

    const th = ISO.theme();
    const st = ISO.stageAttrs('cangua');
    UI.render(root, `
      <div class="status-banner ${myTurn ? 'my-turn' : ''}">${status}</div>
      <div class="cn-layout">
        <div class="cn-stage iso-stage ${st.cls}" style="${st.style}" data-key="stage-${st.cls}">
          ${ISO.controlsHTML('cangua')}
          <div class="iso-scroll"><div class="iso-space"><div class="iso-slab">
            ${ISO.rimDecor(th, 7)}
            <div class="cn-board" id="cn-board" data-space>${cells.join('')}</div>
          </div></div></div>
          ${ISO.fallHTML(th)}
        </div>
        <div class="cn-side">
          <div class="cn-dice-wrap">
            <div class="${myTurn && s.phase === 'roll' ? 'dice-tap' : ''}" data-key="dice-box" ${myTurn && s.phase === 'roll' ? 'data-act="roll" role="button" aria-label="Đổ xúc xắc"' : ''}>${FX.diceHTML(s.dice || 6, 'cn-dice')}</div>
            ${myTurn && s.phase === 'roll' ? '<button class="btn btn-primary btn-big roll-btn" data-act="roll" data-key="roll">🎲 Đổ xúc xắc</button>'
              : `<div data-key="roll-ph" class="roll-ph">${s.phase === 'ended' ? 'Ván đã kết thúc' : myTurn ? 'Chọn ngựa để đi' : `${UI.esc(turnP.name)} đang chơi…`}</div>`}
          </div>
          ${s.phase === 'ended' && s.result ? resultHTML(s, ctx) : ''}
          ${myTurn && s.phase === 'move' && !autoMove ? `<div class="action-bar cn-moves" data-key="moves">${s.movable.map((m) => `<button class="btn btn-secondary btn-small" data-h="${m.h}">Ngựa ${m.h + 1}: ${UI.esc(m.label)}</button>`).join('')}</div>` : ''}
          <div class="cn-players">
            ${s.players.map((p) => `
              <div class="cn-player ${p.id === s.turn ? 'turn' : ''}" data-key="pl-${p.id}">
                <span class="cn-av c${p.color}">${ctx.avatar(p.id, 34)}</span>
                <b class="grow">${UI.esc(p.name)}${p.id === ctx.me ? ' (bạn)' : ''}</b>
                <span class="mini-tag">${UI.esc(p.colorName)}</span>
                <span class="mini-tag gold" data-bump="${p.homeCount}">🏠 ${p.homeCount}/4</span>
                <span class="cn-score ${p.score > 0 ? 'up' : p.score < 0 ? 'down' : ''}" data-bump="${p.score}">${p.score > 0 ? '+' : ''}${p.score}đ</span>
              </div>`).join('')}
          </div>
          ${me ? `<p class="side-note">Bạn là màu <b>${UI.esc(me.colorName)}</b>. Ô ★ là ô xuất quân, ô viền đậm là cửa chuồng.</p>` : ''}
          ${UI.logHTML(s.log)}
        </div>
      </div>
    `);

    // ---- Chạy animation ----
    const dice = root.querySelector('[data-key="cn-dice"]');
    if (rolled && s.dice) FX.rollDie(dice, s.dice, { duration: ROLL_MS });
    else FX.syncDice(root);
    // Ngựa bị đá: văng lên theo đường parabol, xoáy tròn, rơi về chuồng
    kicked.forEach((id) => {
      const el = root.querySelector(`[data-key="horse-${id}"]`);
      const fromCell = root.querySelector(`[data-cell="t${prevHorses[id].abs}"]`);
      if (!el || !fromCell || UI.reducedMotion) return;
      el.getAnimations().forEach((a) => a.cancel());
      const a = UI.centerIn(fromCell), b = UI.centerIn(el);
      const dx = a.x - b.x, dy = a.y - b.y;
      const lift = -Math.min(260, 120 + Math.hypot(dx, dy) * 0.45);
      const N = 14, frames = [];
      for (let k = 0; k <= N; k++) {
        const t = k / N, e = 1 - t;
        frames.push({ transform: `translate(${dx * e}px, ${dy * e + 4 * lift * t * e}px) rotate(${t * 1080}deg) scale(${1 + 1.1 * Math.sin(t * Math.PI)})` });
      }
      frames[N].transform = 'translate(0, 0) rotate(1080deg) scale(1)';
      el.animate(frames, { duration: 900, delay: walkMs, easing: 'cubic-bezier(.3,.5,.5,1)', fill: 'backwards' });
      setTimeout(() => { UI.sfx('land'); FX.impact(el, 0.45); }, walkMs + 900);
    });

    if (walk) {
      const horse = root.querySelector(`[data-key="${walk.key}"]`);
      const pts = walk.cells.map((id) => root.querySelector(`[data-cell="${id}"]`)).filter(Boolean).map(UI.centerIn);
      if (horse && pts.length >= 2) {
        const mover = s.players.find((p) => p.id === lm.player);
        const col = HORSE_COLORS[mover.color];
        const n = pts.length - 1;
        UI.walk(horse, pts, {
          stepMs: STEP_MS, delay: walk.delay, hop: horse.closest('.iso-iso') ? 24 : 15,
          // Ô vừa đáp xuống nảy lên và sáng màu đội; ô cuối sáng lâu hơn, có bụi
          onLand: (k, at) => {
            const last = k === n;
            setTimeout(() => UI.sfx(last ? 'land' : 'step'), at);
            const cell = root.querySelector(`[data-cell="${walk.cells[k]}"]`);
            if (!cell || kicked.size && last) return;
            cell.animate([{ transform: 'translateZ(0) scale(1)' }, { transform: 'translateZ(2px) scale(1.2)', offset: 0.3 }, { transform: 'translateZ(0) scale(1)' }],
              { duration: last ? 480 : 300, delay: at, easing: 'ease-out' });
            cell.animate(last
              ? [{ boxShadow: `inset 0 0 0 0 ${col}, 0 0 0 0 ${col}` }, { boxShadow: `inset 0 0 0 3px ${col}, 0 0 14px 3px ${col}`, offset: 0.15 }, { boxShadow: `inset 0 0 0 2px ${col}, 0 0 8px 1px ${col}`, offset: 0.6 }, { boxShadow: `inset 0 0 0 0 transparent, 0 0 0 0 transparent` }]
              : [{ boxShadow: `inset 0 0 0 0 ${col}` }, { boxShadow: `inset 0 0 0 3px ${col}, 0 0 8px 1px ${col}`, offset: 0.25 }, { boxShadow: 'inset 0 0 0 0 transparent' }],
              { duration: last ? 1300 : 380, delay: at, easing: 'ease-out' });
            if (last) setTimeout(() => FX.impact(cell, 0.3), at);
          },
        });
        // Đang phóng to: cuộn khung theo con ngựa
        const sc = root.querySelector('.iso-scroll');
        if (sc && sc.scrollWidth > sc.clientWidth + 4) {
          const follow = () => {
            const r = horse.getBoundingClientRect(), b = sc.getBoundingClientRect();
            sc.scrollBy({ left: r.left - (b.left + b.width / 2), top: r.top - (b.top + b.height / 2), behavior: 'smooth' });
          };
          setTimeout(follow, walkMs - (walkMs - walk.delay) / 2);
          setTimeout(follow, walkMs + 60);
        }
      }
    }

    // Điểm thay đổi (đá ngựa, về đích): số bay lên ở dòng người chơi
    if (prevScores && !newRound) {
      s.players.forEach((p) => {
        const d = p.score - (prevScores[p.id] ?? p.score);
        if (!d) return;
        const row = root.querySelector(`[data-key="pl-${p.id}"]`);
        if (!row) return;
        const f = document.createElement('div');
        f.className = 'money-float ' + (d > 0 ? 'up' : 'down');
        f.textContent = `${d > 0 ? '+' : ''}${d} điểm`;
        f.style.animationDelay = `${walkMs}ms`;
        f.style.opacity = '0';
        row.appendChild(f);
        setTimeout(() => f.remove(), walkMs + 1800);
      });
    }
    prevScores = Object.fromEntries(s.players.map((p) => [p.id, p.score]));
    lastRound = s.roundNo;
    lastRollId = s.rollId;
    lastMoveKey = moveKey;
    lastPhase = s.phase;
    prevHorses = {};
    s.players.forEach((p) => p.horses.forEach((h, i) => { prevHorses[`${p.color}-${i}`] = h; }));

    ISO.bind(root, 'cangua', () => { lastRollId = null; lastMoveKey = null; prevHorses = null; prevScores = null; render(root, s, ctx); });
    root.querySelectorAll('[data-h]').forEach((el) => (el.onclick = () => ctx.act({ type: 'move', horse: Number(el.dataset.h) })));
    const nb = root.querySelector('[data-act="next"]');
    if (nb) nb.onclick = () => { nb.disabled = true; ctx.act({ type: 'next' }); };
    root.querySelectorAll('[data-act="roll"]').forEach((rb) => (rb.onclick = () => {
      root.querySelectorAll('[data-act="roll"]').forEach((x) => { x.disabled = true; x.removeAttribute('data-act'); });
      ctx.act({ type: 'roll' });
    }));
    latest = s;
    if (autoMove && autoRoll !== s.rollId) {
      autoRoll = s.rollId;
      const rid = s.rollId;
      const h = s.movable[0].h;
      clearTimeout(autoTimer);
      autoTimer = setTimeout(() => {
        if (latest && latest.rollId === rid && latest.phase === 'move' && latest.turn === ctx.me) ctx.act({ type: 'move', horse: h });
      }, (rolled ? ROLL_MS : 0) + 700);
    }
  }

  function resultHTML(s, ctx) {
    const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
    const items = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
    return `<div class="result-box cn-result" data-key="res-${s.roundNo}">
      <h3>Kết quả ván ${s.roundNo}</h3>
      <table class="score-table">
        <thead><tr><th>Người chơi</th><th>Ván này</th><th>Tổng</th></tr></thead>
        <tbody>${s.result.ranking.map((r) => `
          <tr class="${r.id === ctx.me ? 'me' : ''}">
            <td>${r.winner ? '🏆 ' : ''}<b>${UI.esc(r.name)}</b> <span class="muted">🏠 ${r.home}/4</span><div class="items" style="margin-top:4px">${items(r)}</div></td>
            <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta)}</td>
            <td class="pts">${sign(r.total)}</td>
          </tr>`).join('')}</tbody>
      </table>
      ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Ván mới</button>'}
    </div>`;
  }

  window.GameViews.cangua = { render };
})();
