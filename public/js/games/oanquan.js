// Giao diện Ô ăn quan — bàn gỗ trên khối đất nhìn chéo 3D, sỏi rải từng ô có bàn tay đi theo
(function () {
  let selected = null; // ô đang chọn (chỉ số thật)
  let showHint = false;
  let prev = null; // trạng thái đã vẽ xong lần trước
  let anim = null; // { timer, until } nước đang diễn
  let queued = null; // trạng thái tới trong lúc đang diễn

  // Thời gian mỗi bước rải: nước dài thì nhanh hơn, cả nước tối đa ~4,4 giây (khớp botDelay ở server/rooms.js)
  const stepMs = (n) => Math.max(80, Math.min(220, 4400 / Math.max(1, n)));

  // Vị trí hiển thị d (0 = quan trái, 1–5 hàng dưới trái→phải, 6 = quan phải, 7–11 hàng trên phải→trái); mình luôn ở hàng dưới
  const actualOf = (d, side) => (d + side * 6) % 12;
  const displayOf = (i, side) => (i - side * 6 + 12) % 12;
  function gridOf(d) {
    if (d === 0) return 'grid-column:1;grid-row:1/3';
    if (d === 6) return 'grid-column:7;grid-row:1/3';
    if (d <= 5) return `grid-column:${d + 1};grid-row:2`;
    return `grid-column:${13 - d};grid-row:1`;
  }
  // Tâm ô theo % lưới (cột quan rộng 1.4, ô dân 1; tổng 7.8)
  function centerOf(d) {
    const colX = (col) => (col === 1 ? 0.7 : col === 7 ? 7.1 : 1.4 + (col - 2) + 0.5) / 7.8 * 100;
    if (d === 0) return { x: colX(1), y: 50 };
    if (d === 6) return { x: colX(7), y: 50 };
    if (d <= 5) return { x: colX(d + 1), y: 75 };
    return { x: colX(13 - d), y: 25 };
  }

  // Sỏi rải ngẫu nhiên nhưng cố định theo ô + thứ tự (không nhảy lung tung khi vẽ lại)
  function hash(a, b) { let h = (a * 73856093) ^ (b * 19349663); h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  const PEBBLE_COLORS = ['#cfd6dc', '#b8c2ca', '#e0d2b8', '#a9b7a0', '#d8c3a5', '#9fb3c8', '#c9b8d8'];
  function pebblesHTML(i, cell, isQuan) {
    const n = Math.min(cell.dan, 22);
    let h = '';
    for (let k = 0; k < n; k++) {
      const a = hash(i + 1, k + 1) * Math.PI * 2;
      const r = Math.sqrt(hash(k + 7, i + 3)) * (isQuan ? 30 : 34);
      const x = 50 + Math.cos(a) * r;
      const y = 50 + Math.sin(a) * r * (isQuan ? 1.3 : 1);
      h += `<i class="pb" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--pc:${PEBBLE_COLORS[(i * 3 + k) % PEBBLE_COLORS.length]}"></i>`;
    }
    if (cell.quan) h += '<b class="oq-quanstone"></b>';
    return h;
  }
  function cellInner(i, cell, isQuan) {
    const v = cell.dan + (cell.quan ? 10 : 0);
    return `<div class="oq-stones">${pebblesHTML(i, cell, isQuan)}</div>
      <span class="oq-num ${v ? '' : 'zero'}">${cell.quan ? `👑${cell.dan ? `+${cell.dan}` : ''}` : cell.dan}</span>`;
  }

  function boardHTML(s, cells, ctx, interactive) {
    const side = s.mySide;
    const myTurn = interactive && s.turn === ctx.me && s.phase === 'play';
    const movable = new Set(myTurn ? s.moves.map((m) => m.from) : []);
    const best = showHint && myTurn && s.moves.length ? s.moves.slice().sort((a, b) => b.gain - a.gain)[0] : null;
    let html = '';
    for (let d = 0; d < 12; d++) {
      const i = actualOf(d, side);
      const isQuan = d === 0 || d === 6;
      const mine = !isQuan && d <= 5;
      const can = movable.has(i);
      const sel = selected === i && can;
      let arrows = '';
      if (sel) {
        const g = (dir) => { const m = s.moves.find((x) => x.from === i && x.dir === dir); return m && m.gain ? `<small>+${m.gain}</small>` : ''; };
        arrows = `<div class="oq-arrows" data-key="arr">
          <button class="oq-dir ${best && best.from === i && best.dir === -1 ? 'best' : ''}" data-dir="-1" aria-label="Rải sang trái">◀${g(-1)}</button>
          <button class="oq-dir ${best && best.from === i && best.dir === 1 ? 'best' : ''}" data-dir="1" aria-label="Rải sang phải">▶${g(1)}</button></div>`;
      }
      html += `<div class="oq-cell ${isQuan ? 'oq-quan ' + (d === 0 ? 'left' : 'right') : ''} ${mine ? 'mine' : isQuan ? '' : 'theirs'} ${can ? 'can' : ''} ${sel ? 'sel' : ''} ${best && best.from === i ? 'hint' : ''}"
        style="${gridOf(d)}" data-cell="${i}" data-key="cell${d}">${cellInner(i, cells[i], isQuan)}${arrows}<i class="oq-flash" data-key="fl"></i></div>`;
    }
    return html;
  }

  const cntText = (x) => `🪨 ${x.dan} · 👑 ${x.quan}`;
  const statsOf = (s) => Object.fromEntries(s.players.map((p) => [p.id, { score: p.score, dan: p.dan, quan: p.quan }]));
  function hudHTML(s, ctx, scores) {
    const me = s.players.find((p) => p.id === ctx.me) || s.players[0];
    const opp = s.players.find((p) => p !== me);
    const pill = (p, cls) => `<div class="oq-pill ${cls} ${s.turn === p.id ? 'turn' : ''}" data-key="pill-${p.id}" data-pill="${p.id}">
        <span class="pill-av">${ctx.avatar(p.id, 44)}</span>
        <span class="oq-pinfo"><b>${UI.esc(p.name)}${p.id === ctx.me ? ' <span class="you">BẠN</span>' : ''}</b>
          <small class="oq-cnt" title="dân đã ăn · quan đã ăn">${cntText(scores[p.id])}</small></span>
        <span class="oq-score">${scores[p.id].score}</span>
      </div>`;
    return `<div class="oq-hud">${pill(opp, 'opp')}<div class="oq-vs">VS</div>${pill(me, 'me')}</div>`;
  }

  function render(root, s, ctx) {
    if (anim) { queued = { root, s, ctx }; return; }
    const newDeal = !prev || s.dealId !== prev.dealId;
    const lm = s.lastMove;
    // chỉ diễn nước kế tiếp (tua lại ván thì nhảy thẳng, không diễn ngược)
    const newMove = !newDeal && prev && lm && lm.id === (prev.moveId || 0) + 1 && lm.trace && lm.trace.length;
    if (selected !== null && !(s.moves || []).some((m) => m.from === selected)) selected = null;
    if (s.turn !== ctx.me) showHint = false;
    if (newMove && !UI.reducedMotion) return play(root, s, ctx);
    draw(root, s, ctx, s.cells, statsOf(s), true);
    if (newDeal && s.phase === 'play') { UI.sfx('shuffle'); setTimeout(() => FX.sparkle(root.querySelector('.oq-board'), 10), 300); }
    if (newMove && UI.reducedMotion) finishFx(root, s, ctx);
    afterDraw(root, s, ctx);
  }

  function draw(root, s, ctx, cells, scores, interactive) {
    const th = ISO.theme();
    const st = ISO.stageAttrs('oanquan');
    const myTurn = interactive && s.turn === ctx.me && s.phase === 'play';
    const turnP = s.players.find((p) => p.id === s.turn);
    let status;
    if (s.phase === 'ended') status = s.winner ? `🏆 ${UI.esc(s.players.find((p) => p.id === s.winner).name)} thắng!` : '🤝 Hoà!';
    else if (!interactive) status = `🪨 ${UI.esc((s.players.find((p) => p.id === s.lastMove.by) || turnP).name)} đang rải sỏi…`;
    else if (myTurn) status = selected !== null ? '👉 Chọn chiều rải: <b>◀</b> hoặc <b>▶</b>' : '👉 Tới lượt bạn — chạm một <b>ô dân</b> phía dưới';
    else status = `⏳ Lượt của ${UI.esc(turnP ? turnP.name : '')}…`;

    let panel = '';
    if (s.phase === 'ended' && s.result && interactive) {
      const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
      panel = `<div class="result-box oq-result" data-key="res-${s.roundNo}"><h3>Kết quả ván ${s.roundNo}</h3>
        <table class="score-table"><thead><tr><th></th><th>Người chơi</th><th>Điểm</th><th>Tổng</th></tr></thead><tbody>
        ${s.result.ranking.map((r) => `<tr class="${r.id === ctx.me ? 'me' : ''}"><td>${s.result.winner === r.id ? '🥇' : s.result.winner ? '🥈' : '🤝'}</td>
          <td><b>${UI.esc(r.name)}</b><div class="items"><span>👑 ${r.quan} quan</span><span>🪨 ăn ${r.dan} dân</span><span>thu quân ${r.collected}</span></div></td>
          <td class="pts"><b>${r.score}</b></td><td class="pts ${r.total > 0 ? 'up' : r.total < 0 ? 'down' : ''}">${sign(r.total)}</td></tr>`).join('')}
        </tbody></table>
        ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Chơi ván mới</button>'}</div>`;
    } else if (myTurn) {
      panel = `<div class="action-bar oq-actions" data-key="acts">
        <button class="btn btn-ghost" data-act="hint">💡 Gợi ý nước ăn nhiều</button></div>
        <p class="tl-guide">Rải hết mà <b>ô kế còn sỏi</b> thì bốc rải tiếp; gặp <b>ô trống rồi ô có sỏi</b> thì ăn. Gặp ô quan hoặc hai ô trống là mất lượt.</p>`;
    }

    UI.render(root, `
      <div class="oq-wrap">
        <div class="status-banner ${myTurn ? 'my-turn' : ''}">${status}</div>
        ${hudHTML(s, ctx, scores)}
        <div class="oq-stage iso-stage ${st.cls}" style="${st.style}" data-key="stage-${st.cls}">
          ${ISO.controlsHTML('oanquan')}
          <div class="iso-scroll"><div class="iso-space"><div class="iso-slab">
            ${ISO.rimDecor(th, 9)}
            <div class="oq-board"><div class="oq-grid" id="oq-grid">${boardHTML(s, cells, ctx, interactive)}</div></div>
            <div class="oq-over"><div class="oq-over-in"><div class="oq-hand" data-key="hand"><span class="oq-hand-ico">✋</span><b class="oq-hand-n"></b></div></div></div>
          </div></div></div>
          ${ISO.fallHTML(th)}
        </div>
        ${panel}
        <details class="log-box"><summary>📜 Diễn biến</summary>${UI.logHTML(s.log)}</details>
      </div>`);
  }

  function afterDraw(root, s, ctx) {
    prev = { dealId: s.dealId, moveId: s.lastMove ? s.lastMove.id : null, cells: s.cells.map((c) => ({ ...c })), scores: statsOf(s), phase: s.phase };
    ISO.bind(root, 'oanquan', () => render(root, s, ctx));
    const grid = root.querySelector('#oq-grid');
    if (grid) grid.onclick = (e) => {
      if (anim) return;
      const dirB = e.target.closest('[data-dir]');
      if (dirB && selected !== null) {
        const from = selected;
        selected = null;
        showHint = false;
        UI.sfx('step');
        ctx.act({ type: 'move', from, dir: Number(dirB.dataset.dir) });
        return;
      }
      const cell = e.target.closest('[data-cell]');
      if (!cell || s.turn !== ctx.me || s.phase !== 'play') return;
      const i = Number(cell.dataset.cell);
      if (!s.moves.some((m) => m.from === i)) {
        if (cell.classList.contains('mine')) UI.toast('Ô này trống rồi — chọn ô khác có sỏi.');
        else UI.toast('Chỉ được bốc ô dân phía bạn (hàng dưới).');
        return;
      }
      selected = selected === i ? null : i;
      UI.sfx('step');
      render(root, s, ctx);
    };
    root.querySelectorAll('[data-act]').forEach((b) => (b.onclick = () => {
      if (anim) return;
      if (b.dataset.act === 'hint') {
        const best = s.moves.slice().sort((a, c) => c.gain - a.gain)[0];
        showHint = true;
        selected = best ? best.from : null;
        if (best && !best.gain) UI.toast('Nước nào cũng chưa ăn được ngay — thử ô sáng xem sao.');
        render(root, s, ctx);
      } else ctx.act({ type: b.dataset.act });
    }));
  }

  /** Diễn lại nước vừa đi từ bàn cũ: bốc → rải từng viên → ăn → dừng. */
  function play(root, s, ctx) {
    const lm = s.lastMove;
    const cells = prev.cells.map((c) => ({ ...c }));
    const scores = JSON.parse(JSON.stringify(prev.scores));
    draw(root, s, ctx, cells, scores, false);
    const side = s.mySide;
    const grid = root.querySelector('#oq-grid');
    const hand = root.querySelector('.oq-hand');
    const handN = hand.querySelector('.oq-hand-n');
    const cellEl = (i) => grid.querySelector(`[data-cell="${i}"]`);
    const moveHand = (i) => { const c = centerOf(displayOf(i, side)); hand.style.left = c.x + '%'; hand.style.top = c.y + '%'; };
    const paint = (i) => {
      const el = cellEl(i);
      const isQuan = i === 0 || i === 6;
      const st = el.querySelector('.oq-stones');
      const num = el.querySelector('.oq-num');
      const tmp = document.createElement('div');
      tmp.innerHTML = cellInner(i, cells[i], isQuan);
      st.replaceWith(tmp.firstElementChild);
      num.replaceWith(tmp.lastElementChild);
    };
    const flash = (i, cls) => {
      const f = cellEl(i).querySelector('.oq-flash');
      f.className = 'oq-flash ' + cls;
      f.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: cls === 'cap' ? 900 : 360, easing: 'ease-out' });
    };
    const bounce = (i) => cellEl(i).animate([{ transform: 'translateZ(0) scale(1)' }, { transform: 'translateZ(2px) scale(1.14)', offset: 0.3 }, { transform: 'translateZ(0) scale(1)' }], { duration: 260, easing: 'ease-out' });
    const trace = lm.trace;
    const T = stepMs(trace.length);
    hand.style.setProperty('--oq-t', Math.round(T * 0.8) + 'ms');
    let inHand = 0;
    let k = 0;
    hand.classList.add('on');
    moveHand(trace[0].i);
    const mover = lm.by;
    const pill = root.querySelector(`[data-pill="${mover}"]`);
    const tick = () => {
      if (k >= trace.length) return end();
      const e = trace[k++];
      let wait = T;
      if (e.t === 'pick') {
        moveHand(e.i);
        inHand = e.n;
        cells[e.i].dan = 0;
        paint(e.i);
        flash(e.i, 'pick');
        UI.sfx('deal');
        wait = T * 1.8;
      } else if (e.t === 'drop') {
        moveHand(e.i);
        inHand--;
        setTimeout(() => { cells[e.i].dan++; paint(e.i); bounce(e.i); }, T * 0.55);
        if (k % 2) UI.sfx('step');
      } else if (e.t === 'cap') {
        moveHand(e.i);
        const el = cellEl(e.i);
        const v = e.dan + (e.quan ? 10 : 0);
        setTimeout(() => {
          cells[e.i].dan = 0; cells[e.i].quan = false; paint(e.i); flash(e.i, 'cap');
          if (pill) for (let q = 0; q < Math.min(6, e.dan); q++) FX.fly('<i class="pb solo"></i>', el, pill, { duration: 520, delay: q * 50, arc: -110, rotate: 360, pop: 1.5, cls: 'pb-ghost' });
          if (e.quan && pill) FX.fly('<b class="oq-quanstone solo"></b>', el, pill, { duration: 850, arc: -160, rotate: 540, pop: 1.9, cls: 'pb-ghost' });
          const st = scores[mover];
          st.score += v; st.dan += e.dan; if (e.quan) st.quan++;
          const sc = pill && pill.querySelector('.oq-score');
          if (sc) { sc.textContent = st.score; UI.bump(sc); }
          const cn = pill && pill.querySelector('.oq-cnt');
          if (cn) cn.textContent = cntText(st);
          UI.sfx('coin');
          if (e.quan) { FX.banner('ĂN QUAN!', { sub: `+${v} điểm`, duration: 1300 }); FX.impact(el, 0.9); FX.shake(root.querySelector('.oq-board'), 13); UI.sfx('win'); }
          else FX.impact(el, Math.min(0.6, 0.25 + e.dan * 0.04));
        }, T * 0.4);
        wait = Math.max(560, T * 2.4);
      } else {
        moveHand(e.i);
        flash(e.i, 'stop');
        wait = T * 2;
      }
      handN.textContent = inHand > 0 ? inHand : '';
      anim.timer = setTimeout(tick, wait);
    };
    const end = () => {
      hand.classList.remove('on');
      anim = null;
      const q = queued;
      queued = null;
      if (lm.gain && !s.result && window.Emo) { // rải xong mới lộ cảm xúc: ăn quan hoặc ăn đậm thì ăn mừng, bên kia tiếc
        const big = lm.quan || lm.gain >= 8;
        Emo.set(mover, big ? 'happy' : 'smug', 2600);
        if (big) s.players.forEach((p) => { if (p.id !== mover) Emo.set(p.id, 'sad', 2600); });
      }
      // vẽ trạng thái thật của nước này (đã gồm rải lại 5 sỏi nếu có), rồi diễn tiếp nước mới nếu đã tới
      draw(root, s, ctx, s.cells, statsOf(s), true);
      finishFx(root, s, ctx);
      afterDraw(root, s, ctx);
      if (q) render(q.root, q.s, q.ctx);
    };
    anim = { timer: setTimeout(tick, 200) };
  }

  function finishFx(root, s, ctx) {
    const lm = s.lastMove;
    if (lm && lm.refill && (!prev || prev.moveId !== lm.id)) {
      const who = s.players.find((p) => p.id === lm.refill.by);
      if (!lm.refill.ended) setTimeout(() => FX.banner('RẢI LẠI', { sub: `${UI.esc(who.name)} hết dân, lấy 5 sỏi rải lại`, duration: 1300 }), 200);
    }
    if (s.phase === 'ended' && prev && prev.phase !== 'ended') {
      const w = s.players.find((p) => p.id === s.winner);
      setTimeout(() => {
        FX.banner(w ? 'CHIẾN THẮNG' : 'HOÀ', { sub: w ? `${UI.esc(w.name)} · ${w.score} điểm` : '35 – 35', duration: 2200 });
        if (w && w.id === ctx.me) { FX.confetti(); UI.sfx('fanfare'); UI.buzz('win'); } else UI.sfx('win');
      }, 300);
    }
    if (s.phase === 'play' && s.turn === ctx.me && (!prev || prev.phase === 'play')) UI.buzz('turn');
  }

  window.GameViews.oanquan = { render };
})();
