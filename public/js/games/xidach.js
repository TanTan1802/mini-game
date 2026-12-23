// Giao diện Xì Dách — nhà cái ở trên, các ghế người chơi ở giữa, bài của mình to ở dưới
(function () {
  const KIND_TXT = { xiban: 'Xì Bàn', xidach: 'Xì Dách', ngulinh: 'Ngũ Linh', quac: 'Quắc' };
  let lastDeal = null;
  let lastPhase = null;
  let lastTurn = null;
  let prevScores = null;
  let lastCounts = {};

  const sign = (x) => `${x > 0 ? '+' : ''}${x}`;

  /** Nhãn điểm của một bộ bài (chỉ khi được xem). */
  function badge(p, big) {
    if (!p.hand || !p.hand.length) return p.count ? `<span class="xd-pts hidden">${p.count} lá</span>` : '';
    const k = p.kind;
    const cls = k === 'quac' ? 'bust' : k && k !== 'normal' ? 'special' : '';
    const txt = k === 'quac' ? `Quắc · ${p.points}` : k && k !== 'normal' ? `${KIND_TXT[k]}${k === 'ngulinh' ? ` · ${p.points}` : '!'}` : `${p.points} điểm`;
    return `<span class="xd-pts ${cls} ${big ? 'big' : ''}" data-bump="${txt}">${txt}</span>`;
  }

  function handHTML(p, owner, opts = {}) {
    const n = p.hand ? p.hand.length : p.count;
    const fresh = lastCounts[p.id] ?? 0;
    let cards = '';
    for (let i = 0; i < n; i++) {
      const c = p.hand ? p.hand[i] : null;
      cards += UI.card(c, { back: !c, small: opts.small, key: `${owner}-${i}-${c ? 'f' : 'b'}`, style: i >= fresh ? `--d:${(i - fresh) * 90}ms` : '' });
    }
    return `<div class="xd-hand ${opts.cls || ''}" data-key="hand-${owner}">${cards}</div>`;
  }

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const dealer = s.players.find((p) => p.dealer);
    const iDeal = !!(me && me.dealer);
    const myTurn = !ctx.spectator && s.turn === ctx.me && !!s.options;
    const canBet = !!(me && !iDeal && s.phase === 'bet' && !me.bet && !ctx.spectator);
    const o = s.options || {};
    const newDeal = s.dealId !== lastDeal;
    if (newDeal) lastCounts = {};
    const ended = lastPhase && lastPhase !== 'result' && s.phase === 'result' && !newDeal;
    const cur = s.players.find((p) => p.id === s.turn);

    // ---- Dòng hướng dẫn ----
    let status;
    if (s.phase === 'bet') {
      const waiting = s.players.filter((p) => !p.dealer && !p.bet);
      if (canBet) status = '👉 Chọn mức cược <b>1 · 2 · 5</b> điểm — chạm là đặt luôn';
      else if (iDeal) status = `🎩 Bạn là <b>nhà cái</b> — chờ ${waiting.length} người đặt cược`;
      else status = `⏳ Đã cược ${me ? me.bet : ''} — chờ ${waiting.map((p) => UI.esc(p.name)).join(', ') || 'chia bài'}…`;
    } else if (s.phase === 'play') {
      if (myTurn) status = o.canStand ? `👉 Bạn <b>${me.points} điểm</b> — <b>Rút</b> thêm hay <b>Dằn</b>?` : `👉 Bạn <b>${me.points} điểm</b> — chưa đủ tuổi, cần thêm <b>${o.need}</b> điểm nữa mới được dằn`;
      else status = `⏳ ${UI.esc(cur ? cur.name : '')} đang rút bài…`;
    } else if (s.phase === 'dealer') {
      if (myTurn) status = o.canCheck ? `🎩 Bạn <b>${me.points} điểm</b> — <b>Xét</b> từng người, <b>Rút</b> thêm hoặc <b>Lật hết</b>` : `🎩 Bạn <b>${me.points} điểm</b> — nhà cái cần đủ ${s.dealerMin}, rút thêm <b>${o.need}</b> điểm nữa`;
      else status = `🎩 Nhà cái ${UI.esc(dealer.name)} đang rút / xét bài…`;
    } else {
      const d = me ? me.delta : 0;
      status = me ? `Hết ván — bạn ${d > 0 ? `thắng <b class="up">+${d}</b>` : d < 0 ? `thua <b class="down">${d}</b>` : 'hoà'}` : 'Hết ván';
    }

    // ---- Nhà cái ----
    const dealerBox = `<div class="xd-dealer ${s.turn === dealer.id ? 'turn' : ''}" data-key="dealer" data-anchor="seat-${dealer.id}">
      <div class="deck xd-deck" data-anchor="deck"></div>
      <div class="xd-dfig">${ctx.figure ? ctx.figure(dealer.id, 70) : ctx.avatar(dealer.id, 56)}<span>🎩 Nhà cái<br><b>${UI.esc(dealer.name)}</b>${dealer.id === ctx.me ? ' (bạn)' : ''}</span></div>
      <div class="xd-dcards">${dealer.id === ctx.me ? '' : handHTML(dealer, 'd', { cls: 'mid' })}${dealer.id === ctx.me ? '' : badge(dealer)}</div>
    </div>`;

    // ---- Ghế người chơi (trừ mình và nhà cái) ----
    const others = s.players.filter((p) => !p.dealer && p.id !== ctx.me);
    const seats = others.map((p) => {
      const target = myTurn && iDeal && o.canCheck && o.targets.includes(p.id);
      const oc = p.outcome;
      return `<div class="xd-seat ${s.turn === p.id ? 'turn' : ''} ${oc ? (oc.pts > 0 ? 'won' : oc.pts < 0 ? 'lost' : 'tie') : ''}" data-key="seat-${p.id}" data-anchor="seat-${p.id}">
        <div class="xd-shead"><span class="cn-av xd-av">${ctx.avatar(p.id, 30)}</span><b>${UI.esc(p.name)}</b>${p.bet ? `<span class="xd-bet"><i class="chip red solo"></i>${p.bet}</span>` : s.phase === 'bet' ? '<span class="mini-tag">⏳</span>' : ''}</div>
        ${handHTML(p, p.id, { small: true })}
        <div class="xd-sfoot">${badge(p)}${p.stood && !oc && s.phase !== 'result' ? '<span class="mini-tag">✋ dằn</span>' : ''}${oc ? `<span class="xd-oc">${oc.pts > 0 ? '+' : ''}${oc.pts}</span>` : ''}</div>
        ${target ? `<button class="btn btn-secondary btn-small xd-check" data-check="${p.id}">🔍 Xét</button>` : ''}
      </div>`;
    }).join('');

    // ---- Bài của mình ----
    let mine = '';
    if (me) {
      const oc = me.outcome;
      mine = `<div class="xd-me ${myTurn ? 'turn' : ''}" data-key="me">
        <div class="xd-mhead">${iDeal ? '' : `<span class="cn-av xd-av me">${ctx.avatar(me.id, 30)}</span>`}<b>${iDeal ? '🎩 Bài nhà cái (bạn)' : 'Bài của bạn'}</b>${me.bet ? `<span class="xd-bet"><i class="chip red solo"></i>cược ${me.bet}</span>` : ''}${badge(me, true)}${oc ? `<span class="xd-oc ${oc.pts > 0 ? 'up' : oc.pts < 0 ? 'down' : ''}">${UI.esc(oc.label)} ${oc.pts ? sign(oc.pts) : ''}</span>` : ''}</div>
        ${me.count || me.hand && me.hand.length ? handHTML(me, 'me', { cls: 'big' }) : '<div class="xd-hand big empty muted">Chưa chia bài</div>'}
      </div>`;
    }

    // ---- Nút ----
    let controls = '';
    if (canBet) {
      controls = `<div class="xd-controls" data-key="ctl-bet"><span class="muted">Cược:</span>${s.chips.map((v) => `<button class="bc-chip v${v} ${v === me.lastBet ? 'on' : ''}" data-bet="${v}" aria-label="Cược ${v} điểm">${v}</button>`).join('')}</div>`;
    } else if (myTurn) {
      const draw = `<button class="btn btn-primary btn-big" data-act="draw" ${o.canDraw ? '' : 'disabled'}>🃏 Rút</button>`;
      if (s.phase === 'play') controls = `<div class="xd-controls" data-key="ctl-play">${draw}<button class="btn btn-secondary btn-big ${o.canStand && me.points >= 18 ? 'pulse' : ''}" data-act="stand" ${o.canStand ? '' : 'disabled'}>✋ Dằn${o.canStand ? '' : `<small>cần ${s.playerMin} điểm</small>`}</button></div>`;
      else controls = `<div class="xd-controls" data-key="ctl-deal">${draw}<button class="btn btn-secondary btn-big" data-act="checkAll" ${o.canCheck ? '' : 'disabled'}>🂠 Lật hết${o.canCheck ? '' : `<small>cần ${s.dealerMin} điểm</small>`}</button></div>`;
    }

    UI.render(root, `
      <div class="status-banner ${canBet || myTurn ? 'my-turn' : ''}">${status}</div>
      <div class="bc-layout xd-layout">
        <div class="bc-main xd-main">
          ${dealerBox}
          <div class="xd-felt" data-key="felt" data-g3d-flat>
            ${seats ? `<div class="xd-seats" data-key="seats">${seats}</div>` : ''}
            ${mine}
          </div>
          ${controls}
        </div>
        <div class="bc-side">
          ${s.phase === 'result' && s.result ? resultHTML(s, ctx) : ''}
          <div class="cn-players bc-players">
            ${s.players.map((p) => `
              <div class="cn-player ${s.turn === p.id ? 'turn' : ''}" data-key="pl-${p.id}">
                <span class="cn-av">${ctx.avatar(p.id, 34)}</span>
                <b class="grow">${UI.esc(p.name)}${p.id === ctx.me ? ' (bạn)' : ''}</b>
                ${p.dealer ? '<span class="mini-tag gold">🎩 Nhà cái</span>' : p.bet ? `<span class="mini-tag">cược ${p.bet}</span>` : ''}
                <span class="cn-score ${p.score > 0 ? 'up' : p.score < 0 ? 'down' : ''}" data-bump="${p.score}">${sign(p.score)}đ</span>
              </div>`).join('')}
          </div>
          ${UI.logHTML(s.log)}
        </div>
      </div>
    `);

    // ---- Hiệu ứng ----
    const total = s.players.reduce((a, p) => a + (p.hand ? p.hand.length : p.count), 0);
    const before = Object.values(lastCounts).reduce((a, b) => a + b, 0);
    // Bàn 3D (nếu bật): chia bài = lúc bàn đang trống mà có bài; lá rút thêm tự bay từ bộ bài
    const g3d = !!(window.Table3D && Table3D.sync(root, { deal: before === 0 && total > 0 }));
    if (total > before) UI.sfx(total - before > 2 ? 'deal' : 'card');
    if (myTurn && lastTurn !== ctx.me) { UI.sfx('turn'); UI.buzz && UI.buzz('turn'); }
    if (me && me.hand && me.hand.length === 2 && newDeal === false && lastCounts[me.id] === 0 && ['xiban', 'xidach'].includes(me.kind)) {
      FX.banner(KIND_TXT[me.kind].toUpperCase() + '!', { sub: 'Bài đẹp ngay khi chia', duration: 1500 });
    }
    if (ended) {
      UI.sfx('land');
      setTimeout(() => {
        const dl = root.querySelector('[data-key="dealer"]');
        s.players.filter((p) => !p.dealer && p.delta).forEach((p, i) => {
          const row = root.querySelector(`[data-key="seat-${p.id}"]`) || root.querySelector('[data-key="me"]');
          if (!row || !dl) return;
          if (p.delta > 0) FX.coins(dl, row, { count: Math.min(6, 1 + p.delta), delay: i * 120 });
          else FX.coins(row, dl, { count: Math.min(6, 1 - p.delta), delay: i * 120 });
        });
        if (me && me.delta >= 4) { FX.banner('THẮNG ĐẬM!', { sub: `+${me.delta} điểm`, duration: 1600 }); FX.confetti(); if (g3d) Table3D.fx('win', 'hand'); UI.sfx('fanfare'); UI.buzz && UI.buzz('win'); }
        else if (me && me.delta > 0) { UI.sfx('win'); UI.buzz && UI.buzz('hit'); }
        else if (me && me.delta < 0) { UI.sfx('bad'); if (g3d) Table3D.fx('lose', 'seat-' + ctx.me); }
      }, 350);
    }
    if (ended && prevScores) {
      s.players.forEach((p) => {
        const d = p.score - (prevScores[p.id] ?? p.score);
        const row = root.querySelector(`[data-key="pl-${p.id}"]`);
        if (!d || !row) return;
        const f = document.createElement('div');
        f.className = 'money-float ' + (d > 0 ? 'up' : 'down');
        f.textContent = `${d > 0 ? '+' : ''}${d} điểm`;
        f.style.animationDelay = '650ms';
        f.style.opacity = '0';
        row.appendChild(f);
        setTimeout(() => f.remove(), 2600);
      });
    }
    prevScores = Object.fromEntries(s.players.map((p) => [p.id, p.score]));
    lastCounts = Object.fromEntries(s.players.map((p) => [p.id, p.hand ? p.hand.length : p.count]));
    lastDeal = s.dealId;
    lastPhase = s.phase;
    lastTurn = s.turn;

    // ---- Thao tác ----
    root.querySelectorAll('[data-bet]').forEach((b) => (b.onclick = () => {
      root.querySelectorAll('[data-bet]').forEach((x) => (x.disabled = true));
      UI.sfx('chip');
      ctx.act({ type: 'bet', amount: Number(b.dataset.bet) });
    }));
    ['draw', 'stand', 'checkAll', 'next'].forEach((t) => {
      const b = root.querySelector(`[data-act="${t}"]`);
      if (b) b.onclick = () => { b.disabled = true; ctx.act({ type: t }); };
    });
    root.querySelectorAll('[data-check]').forEach((b) => (b.onclick = () => { b.disabled = true; UI.sfx('card'); ctx.act({ type: 'check', target: b.dataset.check }); }));
  }

  function resultHTML(s, ctx) {
    const items = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
    return `<div class="result-box cn-result" data-key="res-${s.roundNo}">
      <h3>Kết quả ván ${s.roundNo}</h3>
      <table class="score-table">
        <thead><tr><th>Người chơi</th><th>Ván này</th><th>Tổng</th></tr></thead>
        <tbody>${s.result.ranking.map((r) => `
          <tr class="${r.id === ctx.me ? 'me' : ''}">
            <td>${r.dealer ? '🎩 ' : ''}<b>${UI.esc(r.name)}</b> <span class="muted">${r.dealer ? 'nhà cái' : `cược ${r.bet}`} · ${UI.esc(r.desc)}</span>
              <div class="xd-rcards">${r.hand.map((c) => `<span class="xd-mini ${/[HD]$/.test(c) ? 'red' : ''}">${UI.cardText(c)}</span>`).join('')}</div>
              ${r.dealer ? '' : `<div class="items" style="margin-top:4px">${items(r)}</div>`}</td>
            <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta)}</td>
            <td class="pts">${sign(r.total)}</td>
          </tr>`).join('')}</tbody>
      </table>
      ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Ván mới</button>'}
    </div>`;
  }

  window.GameViews.xidach = { render, uses3d: true };
})();
