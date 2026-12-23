// Giao diện Poker Texas Hold'em — bàn oval, chip cược, pot, chia bài bay
(function () {
  let raiseTo = 0;
  let raiseKey = '';
  let raiseOpen = false; // ngăn "Tố" đang mở
  let preAct = null; // { type: 'checkfold' | 'callany', hand } — chọn trước khi chưa tới lượt
  let nextTimer = 0;
  let latestHand = null;

  const RANKS = { J: 11, Q: 12, K: 13, A: 14 };
  const rankOf = (c) => RANKS[c.slice(0, -1)] || Number(c.slice(0, -1));
  /** Gợi ý độ mạnh bài rất đơn giản (cho người mới), không phải lời khuyên chính xác */
  function handTip(hole, best, nBoard) {
    if (!hole || hole.length < 2) return null;
    if (nBoard >= 3 && best) {
      if (/Mậu thầu/.test(best)) return { label: `${best} · yếu`, cls: 'weak' };
      if (/Một đôi/.test(best)) return { label: `${best} · khá`, cls: 'ok' };
      return { label: `${best} · mạnh`, cls: 'strong' };
    }
    const [a, b] = hole.map(rankOf).sort((x, y) => y - x);
    const suited = hole[0].slice(-1) === hole[1].slice(-1);
    if (a === b) return { label: a >= 10 ? `Đôi ${hole[0].slice(0, -1)} · mạnh` : `Đôi ${hole[0].slice(0, -1)} · khá`, cls: a >= 10 ? 'strong' : 'ok' };
    if (a >= 13 && b >= 10) return { label: 'Bài cao · mạnh', cls: 'strong' };
    if (a >= 12 && b >= 9 || (suited && a === 14) || (suited && a - b === 1 && b >= 7)) return { label: 'Bài khá', cls: 'ok' };
    return { label: 'Bài yếu', cls: 'weak' };
  }
  let prev = null;
  const STREET = { preflop: 'Trước Flop', flop: 'Flop', turn: 'Turn', river: 'River' };

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const o = s.options;
    const myTurn = !!o;
    const turnP = s.players.find((p) => p.id === s.turn);
    const winners = new Set();
    if (s.result) s.result.pots.forEach((pt) => pt.winners.forEach((w) => winners.add(w)));
    const highlight = new Set(s.result && s.result.pots[0] && s.result.pots[0].bestCards ? s.result.pots[0].bestCards : []);
    const potShown = s.result ? s.result.pots.reduce((t, p) => t + p.amount, 0) : s.pot;

    // Ghi lại vị trí chip cược & pot trước khi vẽ lại (để cho chip bay vào pot)
    const oldBets = {};
    root.querySelectorAll('[data-bet]').forEach((el) => { oldBets[el.dataset.bet] = el.getBoundingClientRect(); });

    const n = s.players.length;
    const myIdx = Math.max(0, s.players.findIndex((p) => p.id === ctx.me));
    const center = { x: 50, y: 50 };
    const seatPos = {};
    s.players.forEach((p, i) => { seatPos[p.id] = UI.seatPos((i - myIdx + n) % n, n); });

    const mid = (id) => Math.abs(seatPos[id].x - 50) < 15; // ngồi giữa phía trên / dưới bàn
    const seats = s.players.map((p) => {
      const pos = seatPos[p.id];
      const isMe = p.id === ctx.me;
      let cards = '';
      if (p.hole && !isMe) cards = `<div class="seat-cards reveal">${p.hole.map((c) => UI.card(c, { small: true, highlight: highlight.has(c), key: `h${s.handNo}-${c}` })).join('')}</div>`;
      else if (p.cardCount && !isMe) cards = `<div class="seat-cards">${[0, 1].map((k) => UI.card(null, { back: true, small: true, key: `b${s.handNo}-${k}` })).join('')}</div>`;
      const act = p.allIn && s.phase === 'betting' ? '<span class="stamp red">All-in</span>'
        : p.folded && s.phase === 'betting' && p.cardCount ? '<span class="stamp red">Úp</span>'
          : p.lastAction && !(p.bet > 0 && mid(p.id) && /\d$/.test(p.lastAction)) ? `<span class="mini-tag">${UI.esc(p.lastAction)}</span>` : '';
      return `<div class="seat ${isMe ? 'me' : ''} ${pos.y < 25 && mid(p.id) ? 'top' : ''} ${p.id === s.turn ? 'turn' : ''} ${p.folded && s.phase === 'betting' ? 'folded' : ''} ${winners.has(p.name) ? 'winner' : ''}"
          style="left:${pos.x}%;top:${pos.y}%" data-key="seat-${p.id}" data-anchor="seat-${p.id}">
        <div class="seat-av">${ctx.avatar(p.id, 58)}</div>
        <div class="seat-plate"><span class="seat-name">${winners.has(p.name) ? '🏆 ' : ''}${UI.esc(p.name)}</span>
          <span class="seat-sub" data-bump="${p.chips}">💰 ${UI.money(p.chips)}</span>
          <span class="seat-net ${p.net > 0 ? 'up' : p.net < 0 ? 'down' : ''}" title="Lãi/lỗ so với số chip đã nhận">${p.net > 0 ? '+' : ''}${UI.money(p.net)}</span></div>
        ${cards}
        <div class="seat-badges">${act}</div>
      </div>`;
    }).join('');

    // Chip cược trước mặt mỗi người
    const bets = s.players.filter((p) => p.bet > 0).map((p) => {
      const at = UI.lerp(seatPos[p.id], center, 0.42);
      // người ngồi trên / dưới: chip né hai lá úp, nồi tiền; bàn dẹt (màn ngang) thì để lệch sang trái
      if (mid(p.id)) { if (window.innerWidth > 700) { const up = seatPos[p.id].y < 50; at.x = up ? 25 : 35; at.y = up ? 27 : 76; } else if (seatPos[p.id].y < 25) at.y += 7; } else if (window.innerWidth <= 700 && Math.abs(at.y - 50) < 9) { at.y = 61; at.x = at.x < 50 ? 27 : 72.5; } // hai bên: nằm dưới hàng bài chung
      const blind = s.street === 'preflop' && (p.sb || p.bb) && /Mù/.test(p.lastAction || '') ? `<span class="blind-tag ${p.bb ? 'bb' : ''}">${p.bb ? 'BB' : 'SB'}</span>` : '';
      // hành động có số tiền ghi luôn cạnh chồng chip, khỏi thêm một nhãn đè lên
      const verb = mid(p.id) && !blind && !p.allIn && /\d$/.test(p.lastAction || '') ? `<small>${UI.esc(p.lastAction.replace(/\s*[\d.,]+$/, ''))}</small> ` : '';
      return `<div class="bet-spot" style="left:${at.x}%;top:${at.y}%" data-key="bet-${p.id}" data-bet="${p.id}">${FX.chipStack(p.bet)}<b data-bump="${p.bet}">${verb}${UI.money(p.bet)}</b>${mid(p.id) || window.innerWidth > 700 ? blind : ''}</div>`;
    }).join('');
    const dealer = s.players.find((p) => p.dealer);
    let dealerBtn = '';
    if (dealer) {
      const d = UI.lerp(seatPos[dealer.id], center, 0.24);
      dealerBtn = `<div class="dealer-btn" style="left:${d.x + 6}%;top:${d.y + (mid(dealer.id) ? 0 : window.innerWidth <= 700 ? 21 : 10)}%" data-key="dealer">D</div>`;
    }

    const board = [];
    for (let i = 0; i < 5; i++) {
      board.push(s.community[i]
        ? UI.card(s.community[i], { highlight: highlight.has(s.community[i]), key: `cc${s.handNo}-${s.community[i]}` })
        : `<div class="slot" data-key="slot${i}"></div>`);
    }

    let status;
    if (s.phase === 'waiting') status = 'Chờ thêm người có chip để chia bài';
    else if (s.phase === 'handover') status = `Ván ${s.handNo} kết thúc`;
    else if (myTurn) status = '👉 Tới lượt bạn';
    else status = `⏳ Chờ ${UI.esc(turnP ? turnP.name : '')} · ${STREET[s.street]}`;

    // ---- Bảng của mình ----
    let panel = '';
    if (s.result) {
      const sign = (x) => `${x > 0 ? '+' : ''}${UI.money(x)}`;
      const handOf = Object.fromEntries((s.result.hands || []).map((h) => [h.id, h]));
      const items = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
      panel += `<div class="result-box" data-key="res-${s.handNo}" style="width:100%">
        <h3>Kết quả ván ${s.handNo}</h3>
        ${s.result.pots.map((pt) => `<p style="margin:2px 0">🏆 <b>${pt.winners.map(UI.esc).join(', ')}</b> thắng ${pt.label ? UI.esc(pt.label) + ' ' : ''}<b>${UI.money(pt.amount)}</b>${pt.hand ? ` với <b>${UI.esc(pt.hand)}</b>` : ''}</p>`).join('')}
        ${(s.result.bonus || []).map((bn) => `<p class="bonus-line">🎁 Thưởng <b>${UI.esc(bn.hand)}</b> cho ${UI.esc(bn.name)}: mỗi người trả ${UI.money(bn.each)} → <b>+${UI.money(bn.total)}</b></p>`).join('')}
        <table class="score-table">
          <thead><tr><th>Người chơi</th><th class="items-d">Chi tiết</th><th>Ván này</th><th>Lãi/lỗ</th><th>Thắng</th></tr></thead>
          <tbody>${(s.result.ranking || []).map((r) => `
            <tr class="${r.id === ctx.me ? 'me' : ''}">
              <td><b>${UI.esc(r.name)}</b>${handOf[r.id] ? `<div class="hand-note">${handOf[r.id].hole.map(UI.cardText).join(' ')} · ${UI.esc(handOf[r.id].hand)}</div>` : ''}
                <div class="items items-m">${items(r)}</div></td>
              <td class="items items-d">${items(r)}</td>
              <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta)}</td>
              <td class="pts ${r.net > 0 ? 'up' : r.net < 0 ? 'down' : ''}">${sign(r.net)}</td>
              <td class="pts">${r.wins}</td>
            </tr>`).join('')}</tbody>
        </table>
      </div>`;
    }
    if (me) {
      const key = `${s.handNo}-${s.street}-${o ? o.currentBet : ''}`;
      if (o && key !== raiseKey) { raiseKey = key; raiseTo = o.minRaiseTo; raiseOpen = false; }
      if (o) raiseTo = Math.min(Math.max(raiseTo, o.minRaiseTo), o.maxRaiseTo);
      const potBtn = (label, amount) => (o && o.canRaise ? `<button class="btn btn-ghost btn-small" data-set="${Math.min(Math.max(amount, o.minRaiseTo), o.maxRaiseTo)}">${label}</button>` : '');
      const hole = me.hole && me.hole.length
        ? me.hole.map((c, k) => UI.card(c, { highlight: highlight.has(c), key: `my${s.handNo}-${c}`, style: `animation-delay:${450 + k * 160}ms` })).join('')
        : '<span class="muted">Bạn không tham gia ván này</span>';
      panel += `<div class="mp-head"><span class="grow">${s.myBest && s.phase === 'betting' ? `<span class="pk-best">${UI.esc(s.myBest)}</span>` : UI.esc(me.name)}</span>
        <span class="mini-tag gold" data-bump="${me.chips}">💰 ${UI.money(me.chips)}</span></div>
        `;
      let acts = '';
      const inHand = s.phase === 'betting' && me.hole && me.hole.length && !me.folded && !me.allIn;
      const tip = inHand ? handTip(me.hole, s.myBest, s.community.length) : null;
      const tipHTML = tip ? `<span class="pk-tip ${tip.cls}" title="Gợi ý đơn giản, chỉ để tham khảo">${tip.label}</span>` : '';
      if (o) {
        // Dòng hướng dẫn: cần làm gì, tốn bao nhiêu
        const guide = o.canCheck ? 'Chưa ai cược thêm — bạn được <b>Xem</b> miễn phí' : `Cần bỏ thêm <b>${UI.money(o.toCall)}</b> để chơi tiếp`;
        const allinAmt = me.chips + me.bet;
        const quick = [];
        if (o.canRaise && o.maxRaiseTo > o.minRaiseTo) {
          const clamp = (v) => Math.min(Math.max(v, o.minRaiseTo), o.maxRaiseTo);
          const seen = new Set();
          [['Tối thiểu', o.minRaiseTo], ['½ pot', o.currentBet + Math.floor(o.pot / 2)], ['Pot', o.currentBet + o.pot]].forEach(([l, v]) => {
            const x = clamp(v);
            if (x < o.maxRaiseTo && !seen.has(x)) { seen.add(x); quick.push(`<button class="btn btn-quick" data-raise="${x}">${l}<b>${UI.money(x)}</b></button>`); }
          });
        }
        if (o.canRaise) quick.push(`<button class="btn btn-quick allin" data-raise="${allinAmt}">ALL-IN<b>${UI.money(allinAmt)}</b></button>`);
        acts = `<div class="pk-guide"><span class="step">Tới lượt bạn</span> ${guide} ${tipHTML}</div>
        <div class="action-bar pk-main">
          <button class="btn btn-danger" data-act="fold">Úp</button>
          ${o.canCheck ? '<button class="btn btn-secondary" data-act="check">Xem</button>' : `<button class="btn btn-secondary" data-act="call">${o.toCall >= me.chips ? 'All-in' : 'Theo'} ${UI.money(o.toCall)}</button>`}
          ${quick.length ? `<button class="btn btn-primary ${raiseOpen ? 'on' : ''}" data-toggle-raise>${o.currentBet ? 'Tố' : 'Cược'} ${raiseOpen ? '▾' : '▸'}</button>` : ''}
        </div>
        ${quick.length && raiseOpen ? `
        <div class="pk-raise" data-key="raise-${s.handNo}-${s.street}">
          <div class="pk-quick">${quick.join('')}</div>
          ${o.canRaise && o.maxRaiseTo > o.minRaiseTo ? `<details class="pk-custom"><summary>Tuỳ chỉnh số tiền</summary><div class="row">
            <input type="range" id="pk-range" min="${o.minRaiseTo}" max="${o.maxRaiseTo}" step="${s.blinds[0]}" value="${raiseTo}">
            <input type="number" id="pk-num" min="${o.minRaiseTo}" max="${o.maxRaiseTo}" value="${raiseTo}">
            <button class="btn btn-primary" data-act="raise">Tố <span id="pk-raise-lbl">${UI.money(raiseTo)}</span></button>
          </div></details>` : ''}
        </div>` : ''}`;
      } else if (s.phase !== 'betting') {
        const auto = ctx.isHost() && !ctx.spectator && me.chips > 0;
        acts = `<div class="action-bar">
          ${me.chips === 0 ? '<button class="btn btn-secondary" data-act="rebuy">💵 Mua thêm chip</button>' : ''}
          ${ctx.spectator ? '' : `<button class="btn btn-primary ${auto ? 'autonext' : ''}" data-act="next" data-key="next-${s.handNo}">🃏 Chia ván mới${auto ? ' <small>(tự chia sau 6 giây)</small>' : ''}</button>`}
        </div>`;
      } else if (inHand) {
        // Chưa tới lượt: chọn trước, tới lượt sẽ tự làm → khỏi phải ngồi chờ để bấm
        const pre = preAct && preAct.hand === s.handNo ? preAct.type : null;
        acts = `<div class="pk-guide"><span class="step">Chờ</span> ${UI.esc(turnP ? turnP.name : '')} đang suy nghĩ… ${tipHTML}</div>
        <div class="pk-pre"><span class="muted">Chọn trước:</span>
          <button class="btn btn-ghost btn-small ${pre === 'checkfold' ? 'on' : ''}" data-pre="checkfold">${pre === 'checkfold' ? '☑' : '☐'} Xem / Úp</button>
          <button class="btn btn-ghost btn-small ${pre === 'callany' ? 'on' : ''}" data-pre="callany">${pre === 'callany' ? '☑' : '☐'} Theo mọi mức</button>
        </div>`;
      } else {
        acts = `<p class="wait-note">⏳ Chờ ${UI.esc(turnP ? turnP.name : '')}…</p>`;
      }
      panel += `<div class="pk-row"><div class="hole" data-key="hole-${s.handNo}">${hole}</div><div class="pk-acts">${acts}</div></div>`;
    }

    UI.render(root, `
      <div class="ct-wrap">
        <div class="status-banner ${myTurn ? 'my-turn' : ''}">${status} · Mù ${s.blinds[0]}/${s.blinds[1]}</div>
        <div class="ct-table pk" id="ct-table">
          <div class="ct-oval"><div class="ct-felt"><div class="ct-zone"></div><div class="ct-logo">Texas Hold'em</div></div></div>
          <div class="deck" data-anchor="deck"></div>
          <div class="ct-center">
            <div class="pk-board">${board.join('')}</div>
            <div class="pk-pot" id="pk-pot">${FX.chipStack(potShown, 5)}<small>Pot</small><b data-bump="${potShown}">${UI.money(potShown)}</b></div>
          </div>
          ${bets}${dealerBtn}${seats}
        </div>
        <div class="my-panel ${myTurn ? 'active' : ''}">${panel}</div>
        <details class="log-box"><summary>📜 Diễn biến</summary>${UI.logHTML(s.log)}</details>
      </div>`);

    // ---- Hiệu ứng ----
    const table = root.querySelector('#ct-table');
    const pot = root.querySelector('#pk-pot');
    const seatAv = (id) => root.querySelector(`[data-anchor="seat-${id}"] .seat-av`);
    // Bàn 3D (nếu bật): lá bài vẽ bằng WebGL — bỏ các lá bay DOM bên dưới
    const g3d = !!(window.Table3D && Table3D.sync(root, { deal: !prev || s.handNo !== prev.handNo }));
    if (prev) {
      if (s.handNo !== prev.handNo) {
        // Chia bài: 2 vòng, mỗi người 1 lá mỗi vòng
        UI.sfx('shuffle');
        const deck = root.querySelector('.deck');
        const inHand = s.players.filter((p) => p.cardCount);
        for (let r = 0; r < 2 && !g3d; r++) {
          inHand.forEach((p, i) => {
            const target = p.id === ctx.me ? root.querySelector('.hole') : seatAv(p.id);
            FX.fly(UI.card(null, { back: true }), deck, target, { duration: 380, delay: 150 + (r * inHand.length + i) * 90, rotate: 180 + 90 * r, scaleTo: p.id === ctx.me ? 1.2 : 0.55, fadeOut: true });
          });
        }
        setTimeout(() => UI.sfx('deal'), 300);
      } else {
        // Chip cược tăng: chip bay từ người chơi ra bàn
        s.players.forEach((p) => {
          const before = prev.bets[p.id] || 0;
          if (p.bet > before) {
            const spot = root.querySelector(`[data-bet="${p.id}"]`);
            FX.chips(seatAv(p.id), spot, { count: Math.min(5, 2 + Math.floor((p.bet - before) / 50)), seed: p.bet });
          }
          if (p.allIn && !prev.allIn[p.id] && s.phase === 'betting') {
            FX.banner('ALL-IN!', { kind: 'red', sub: UI.esc(p.name), duration: 1300 });
            UI.sfx('boom');
          }
        });
        // Hết vòng cược: gom chip vào pot
        const collected = Object.keys(oldBets).filter((id) => !root.querySelector(`[data-bet="${id}"]`) || s.street !== prev.street);
        if (collected.length && (s.street !== prev.street || s.result)) {
          collected.forEach((id, k) => FX.fly(FX.chipStack(prev.bets[id] || 1, 5), oldBets[id], pot, { duration: 500, delay: k * 60, arc: -20 }));
          setTimeout(() => UI.sfx('chips'), 380);
        }
        if (s.community.length > prev.community && s.handNo === prev.handNo) {
          // Bài chung: bay úp từ bộ bài, lật ngửa giữa không trung, lần lượt từng lá
          const deck = root.querySelector('[data-anchor="deck"]');
          const els = root.querySelectorAll('.pk-board .playing-card');
          const dr = deck && deck.getBoundingClientRect();
          for (let i = prev.community; i < s.community.length; i++) {
            if (g3d) { setTimeout(() => UI.sfx('land'), (i - prev.community) * 220 + 600); continue; }
            const el = els[i];
            if (!el || !dr) continue;
            const r = el.getBoundingClientRect();
            const k = i - prev.community;
            UI.throwCard(el, { dx: dr.left - r.left - r.width / 2, dy: dr.top - r.top - r.height / 2, sc: 0.7, rot: -12, delay: k * 200, flipOver: true, duration: 560 });
            setTimeout(() => UI.sfx('land'), k * 200 + 470);
          }
          UI.sfx('card');
        }
      }
      // Kết thúc ván: pot bay về người thắng
      if (s.result && !prev.result) {
        const delay = 700;
        s.players.filter((p) => winners.has(p.name)).forEach((p) => {
          FX.chips(pot, seatAv(p.id), { count: 6, delay });
        });
        const iWon = me && winners.has(me.name);
        const top = s.result.pots[0];
        (s.result.bonus || []).forEach((bn, k) => setTimeout(() => {
          FX.banner(`THƯỞNG ${UI.esc(bn.hand.toUpperCase())}!`, { sub: `${UI.esc(bn.name)} +${UI.money(bn.total)}`, duration: 1800 });
          UI.sfx('coin');
          const bp = s.players.find((q) => q.name === bn.name);
          if (bp) { FX.sparkle(seatAv(bp.id), 18); const r = FX.rectOf(seatAv(bp.id)); if (r) FX.confetti({ x: r.left + r.width / 2, y: r.top, count: 50 }); }
        }, delay + 2200 + k * 1900));
        setTimeout(() => {
          if (iWon) {
            FX.banner('THẮNG!', { sub: `+${UI.money(potShown)}${top.hand ? ' · ' + UI.esc(top.hand) : ''}` });
            if (g3d) Table3D.fx('win', 'seat-' + me.id); else FX.zoom(root.querySelector('#ct-table'));
            UI.buzz('win');
            FX.confetti();
            UI.sfx('fanfare');
          } else {
            FX.banner(`${UI.esc(top.winners.join(', '))} thắng`, { sub: top.hand ? UI.esc(top.hand) : 'Mọi người đã úp bài', duration: 1500 });
            UI.sfx('win');
            // mình theo tới lúc lật bài mà thua: bài tẩy xỉu xuống
            if (g3d && me && me.hole && me.hole.length && !me.folded) setTimeout(() => Table3D.fx('lose', 'seat-' + ctx.me), 400);
          }
          s.players.filter((p) => winners.has(p.name)).forEach((p) => FX.sparkle(seatAv(p.id), 14));
        }, delay + 300);
      }
    }
    void table;
    prev = {
      handNo: s.handNo, street: s.street, community: s.community.length, result: !!s.result,
      bets: Object.fromEntries(s.players.map((p) => [p.id, p.bet])),
      allIn: Object.fromEntries(s.players.map((p) => [p.id, p.allIn])),
    };

    // ---- Thao tác ----
    const range = root.querySelector('#pk-range');
    const num = root.querySelector('#pk-num');
    const setRaise = (v) => {
      raiseTo = Math.round(Number(v) || 0);
      if (range) range.value = raiseTo;
      if (num && document.activeElement !== num) num.value = raiseTo;
      const lbl = root.querySelector('#pk-raise-lbl');
      if (lbl) lbl.textContent = UI.money(raiseTo);
    };
    if (range) range.oninput = () => setRaise(range.value);
    if (num) num.oninput = () => setRaise(num.value);
    root.querySelectorAll('[data-raise]').forEach((b) => (b.onclick = () => {
      const amt = Number(b.dataset.raise);
      raiseOpen = false;
      ctx.act(b.classList.contains('allin') ? { type: 'allin' } : { type: 'raise', amount: amt });
    }));
    const tg = root.querySelector('[data-toggle-raise]');
    if (tg) tg.onclick = () => { raiseOpen = !raiseOpen; render(root, s, ctx); };
    root.querySelectorAll('[data-pre]').forEach((b) => (b.onclick = () => {
      const t = b.dataset.pre;
      preAct = preAct && preAct.type === t && preAct.hand === s.handNo ? null : { type: t, hand: s.handNo };
      render(root, s, ctx);
    }));
    // Tới lượt mà đã chọn trước → tự làm
    const o2 = s.options;
    if (o2 && preAct && preAct.hand === s.handNo) {
      const t = preAct.type;
      preAct = null;
      setTimeout(() => ctx.act(o2.canCheck ? { type: 'check' } : { type: t === 'callany' ? 'call' : 'fold' }), 350);
    }
    if (preAct && preAct.hand !== s.handNo) preAct = null;
    // Hết ván: chủ phòng tự chia ván mới sau 6 giây
    clearTimeout(nextTimer);
    if (root.querySelector('.autonext')) {
      const hand = s.handNo;
      nextTimer = setTimeout(() => { if (latestHand === hand) ctx.act({ type: 'next' }); }, 6000);
    }
    latestHand = s.handNo;
    root.querySelectorAll('[data-act]').forEach((b) => (b.onclick = () => {
      const t = b.dataset.act;
      if (t === 'raise') { raiseOpen = false; return ctx.act({ type: 'raise', amount: raiseTo }); }
      if (t === 'next') clearTimeout(nextTimer);
      ctx.act({ type: t });
    }));
  }

  window.GameViews.poker = { render, uses3d: true };
})();
