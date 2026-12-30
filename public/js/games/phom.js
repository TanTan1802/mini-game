// Giao diện Phỏm (Tá lả) — bàn oval, bài đánh nằm trước mặt từng người, bài trên tay xếp theo phỏm
(function () {
  let selected = null; // lá đang chọn để đánh
  let prev = null;
  let dealUntil = 0;
  let latest = null;

  const SUIT_ORDER = { S: 0, C: 1, D: 2, H: 3 };
  const RANK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const rankOf = (c) => RANK.indexOf(c.slice(0, -1));
  const sortCards = (cs) => cs.slice().sort((a, b) => (rankOf(a) - rankOf(b)) || (SUIT_ORDER[a.slice(-1)] - SUIT_ORDER[b.slice(-1)]));

  /** Bài trên tay xếp thành nhóm: các phỏm trước (mỗi phỏm một màu), lá lẻ sau. */
  function groupHand(s) {
    const inMeld = new Set();
    const groups = s.myMelds.map((m, k) => { m.forEach((c) => inMeld.add(c)); return { cards: m, g: k }; });
    const rest = sortCards(s.myHand.filter((c) => !inMeld.has(c)));
    if (rest.length) groups.push({ cards: rest, g: -1 });
    return groups;
  }

  function miniRow(cards, cls = '', opts = {}) {
    if (!cards || !cards.length) return '';
    return `<div class="ph-row ${cls}">${cards.map((c) => UI.card(c, { small: true, key: 'p-' + c, flip: 'c-' + c, ...opts })).join('')}</div>`;
  }

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const myTurn = s.turn === ctx.me && s.phase === 'play';
    const o = myTurn ? s.options : null;
    if (selected && (!s.myHand.includes(selected) || !o || !o.canDiscard)) selected = null;
    const newDeal = !prev || s.dealId !== prev.dealId;
    latest = { root, s, ctx };
    if (newDeal) {
      dealUntil = Date.now() + 1300 + s.myHand.length * 60;
      setTimeout(() => { if (Date.now() >= dealUntil && latest) render(latest.root, latest.s, latest.ctx); }, dealUntil - Date.now() + 50);
    }
    const dealing = Date.now() < dealUntil;

    // ---- Ghế + bài đánh trước mặt ----
    const n = s.players.length;
    const myIdx = Math.max(0, s.players.findIndex((p) => p.id === ctx.me));
    let ponds = '';
    const seats = s.players.map((p, i) => {
      const k = (i - myIdx + n) % n;
      const pos = UI.seatPos(k, n);
      const isMe = p.id === ctx.me;
      const turn = s.turn === p.id && s.phase === 'play';
      // Bàn rộng (máy tính): người ngồi trên / dưới đặt bài đánh sang bên phải ghế cho khỏi đè nọc giữa bàn
      const wide = window.innerWidth > 700;
      const pp = wide && Math.abs(pos.x - 50) < 12 ? { x: pos.x + 17, y: pos.y + (pos.y > 50 ? -15 : 16) } : UI.lerp(pos, { x: 50, y: 50 }, isMe ? 0.36 : 0.44);
      const eatable = s.lastDiscard && s.lastDiscard.by === p.id && o && o.canEat ? s.lastDiscard.card : null;
      // bài đánh: lá mới nhất nổi lên; lá ăn được thì sáng viền
      const disc = p.discards.map((c, j) => UI.card(c, {
        small: true, key: 'p-' + c, flip: 'c-' + c, from: isMe ? null : 'seat-' + p.id,
        highlight: c === eatable, clickable: c === eatable, style: `z-index:${j + 1}`,
      }).replace('class="playing-card', `class="playing-card ${j === p.discards.length - 1 && s.lastDiscard && s.lastDiscard.card === c ? 'latest' : ''} ${c === eatable ? 'eatable' : ''}`)).join('');
      const melds = p.done || s.phase === 'result' ? p.melds.map((m, g) => miniRow(m, `meld g${g % 4}`)).join('') + miniRow(p.rest, 'rest') : '';
      ponds += `<div class="ph-pond ${isMe ? 'me' : ''} ${k === 0 ? 'bottom' : ''}" style="left:${pp.x}%;top:${pp.y}%" data-key="pond-${p.id}">
        ${melds ? (eatable ? `<div class="ph-row disc">${UI.card(eatable, { small: true, key: 'p-' + eatable, flip: 'c-' + eatable, highlight: true, clickable: true }).replace('class="playing-card', 'class="playing-card eatable latest')}</div>` : '') : `<div class="ph-row disc" data-anchor="pond-${p.id}">${disc}${Array.from({ length: Math.max(0, s.rounds - p.made) }, (_, j) => `<span class="ph-slot" data-key="sl${j}"></span>`).join('')}</div>`}
        ${melds ? `<div class="ph-melds">${melds}</div>` : ''}
      </div>`;
      const badges = [];
      if (p.u) badges.push('<span class="stamp gold">Ù!</span>');
      else if (p.mom) badges.push('<span class="stamp red">Móm</span>');
      else if (p.done) badges.push(`<span class="mini-tag gold">Hạ · ${p.points} điểm</span>`);
      if (p.place) badges.push(`<span class="mini-tag">${['Nhất', 'Nhì', 'Ba', 'Bét'][p.place - 1]}</span>`);
      let cards = '';
      if (!isMe && p.count && !p.done && s.phase !== 'result') cards = `<div class="seat-cards fan">${Array.from({ length: Math.min(p.count, 5) }, (_, j) => UI.card(null, { back: true, small: true, key: `b${j}` })).join('')}</div>`;
      return `<div class="seat ${isMe ? 'me' : ''} ${turn ? 'turn' : ''}" style="left:${pos.x}%;top:${pos.y}%" data-key="seat-${p.id}" data-anchor="seat-${p.id}">
        <div class="seat-av">${ctx.avatar(p.id, 58)}${!isMe && p.count && !p.done && s.phase !== 'result' ? `<span class="count-badge" data-bump="${p.count}">${p.count}</span>` : ''}</div>
        <div class="seat-plate"><span class="seat-name">${UI.esc(p.name)}${isMe ? ' (bạn)' : ''}</span>
          <span class="seat-sub" data-bump="${p.score}">${p.score >= 0 ? '+' : ''}${p.score} điểm</span></div>
        ${!isMe && p.eaten.length ? `<div class="ph-eaten" title="Lá đã ăn">${p.eaten.map((c) => UI.card(c, { small: true, key: 'e-' + c, flip: 'c-' + c })).join('')}</div>` : cards}
        <div class="seat-badges">${badges.join('')}</div>
      </div>`;
    }).join('');

    // ---- Giữa bàn: nọc ----
    const cur = s.players.find((p) => p.id === s.turn);
    const deckBtn = o && o.canDraw;
    const center = `<div class="ph-stock ${deckBtn ? 'can' : ''}" data-key="stock" ${deckBtn ? 'data-act="draw" role="button" aria-label="Bốc bài"' : ''} data-anchor="stock">
        ${s.deckCount ? `${UI.card(null, { back: true, key: 'st1' })}${s.deckCount > 1 ? UI.card(null, { back: true, key: 'st2' }) : ''}` : '<div class="ph-empty">Hết nọc</div>'}
        <span class="ph-count" data-bump="${s.deckCount}">${s.deckCount}</span>
      </div>
      <div class="ph-round" data-key="round">${s.phase === 'result' ? 'Hết ván' : cur ? `Lượt <b>${UI.esc(cur.name)}</b> · đánh ${Math.min(s.rounds, cur.made + 1)}/${s.rounds}` : ''}</div>`;

    // ---- Trạng thái ----
    let status;
    if (s.phase === 'result') status = s.result && s.result.u ? `🎉 ${UI.esc(s.result.u)} Ù!` : '🏁 Hết ván — xem kết quả';
    else if (myTurn) status = s.stage === 'take' ? (o.canEat ? '👉 Tới lượt bạn — <b>Ăn</b> lá vừa đánh hoặc <b>Bốc</b>' : '👉 Tới lượt bạn — <b>Bốc bài</b>') : `👉 Chọn một lá để <b>đánh</b>${o.lastRound ? ' (lá cuối — đánh xong là hạ phỏm)' : ''}`;
    else status = `⏳ Chờ ${UI.esc(cur ? cur.name : '')}…`;

    // ---- Bảng của mình ----
    let panel = '';
    if (s.phase === 'result' && s.result) {
      const medal = ['🥇', '🥈', '🥉', '🐢'];
      const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
      const itemsHTML = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
      panel = `<div class="result-box" data-key="result-${s.roundNo}"><h3>Kết quả ván ${s.roundNo}</h3>
        ${s.result.u ? `<p>🎉 <b>${UI.esc(s.result.u)}</b> Ù — mọi người đền ${5} điểm!</p>` : ''}
        <table class="score-table">
          <thead><tr><th></th><th>Người chơi</th><th class="items-d">Chi tiết</th><th>Ván này</th><th>Tổng</th></tr></thead>
          <tbody>${s.result.ranking.map((r) => `
            <tr class="${r.id === ctx.me ? 'me' : ''}">
              <td>${medal[r.place - 1] || r.place}</td>
              <td><b>${UI.esc(r.name)}</b> <span class="mini-tag ${r.u ? 'gold' : r.mom ? 'red' : ''}">${r.u ? 'Ù' : r.mom ? 'Móm' : `${r.points} điểm`}</span>
                <div class="items items-m">${itemsHTML(r)}</div></td>
              <td class="items items-d">${itemsHTML(r)}</td>
              <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta || 0)}</td>
              <td class="pts">${sign(r.total)}</td>
            </tr>`).join('')}</tbody>
        </table>
        ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Chia ván mới</button>'}</div>`;
    } else if (me) {
      const groups = groupHand(s);
      const nCards = s.myHand.length;
      const W = Math.min(root.clientWidth || 360, 1240) - 30;
      const cw = W < 560 ? (UI.big ? 66 : 58) : (UI.big ? 88 : 78);
      const spread = Math.min(W < 560 ? 26 : 38, nCards * 3.2);
      const swing = cw * 1.4 * 1.6 * Math.sin(((spread / 2) * Math.PI) / 180);
      const gapsN = groups.length - 1;
      const gap = nCards > 1 ? Math.max(14, Math.min(cw * 0.6, (W - cw - 2 * swing - 12 - gapsN * 12) / (nCards - 1))) : 0;
      const extra = Math.min(16, gap * 0.45); // khoảng hở giữa các nhóm phỏm
      const totalW = (nCards - 1) * gap + gapsN * extra;
      const locked = new Set(o ? o.locked : []);
      let idx = 0;
      let x0 = -totalW / 2;
      const fan = groups.map((grp, gi) => {
        const html = grp.cards.map((c) => {
          const t = nCards > 1 ? idx / (nCards - 1) - 0.5 : 0;
          const x = x0;
          x0 += gap;
          const arcY = (t * t * 4 - 1) * (cw * 0.2);
          const style = `--x:${x.toFixed(1)}px;--y:${arcY.toFixed(1)}px;--r:${(t * spread).toFixed(1)}deg;z-index:${idx + 1};--d:${newDeal ? 300 + idx * 60 : 0}ms`;
          idx++;
          let h = UI.card(c, { clickable: true, selected: selected === c, highlight: o && o.canDiscard && o.hint === c && !selected, key: 'h-' + c, flip: 'c-' + c, style });
          const cls = [grp.g >= 0 ? `ph-in g${grp.g % 4}` : '', me.eaten.includes(c) ? 'ph-ate' : '', o && o.canDiscard && locked.has(c) ? 'unplayable' : '', dealing ? 'flipping' : ''].filter(Boolean).join(' ');
          if (cls) h = h.replace('class="playing-card', `class="playing-card ${cls}`);
          return h;
        }).join('');
        x0 += gi < gapsN ? extra : 0;
        return html;
      }).join('');
      const take = o && s.stage === 'take';
      panel = `
        <div class="mp-head">
          <span class="grow">${UI.esc(me.name)} — <span data-bump="${nCards}">${nCards}</span> lá</span>
          ${s.myMelds.length ? `<span class="mini-tag gold">${s.myMelds.length} phỏm</span>` : '<span class="mini-tag">chưa có phỏm</span>'}
          <span class="mini-tag" data-bump="${s.myPoints}">lẻ ${s.myPoints ?? 0} điểm</span>
          ${me.eaten.length ? `<span class="mini-tag gold">đã ăn ${me.eaten.length}</span>` : ''}
        </div>
        <div class="hand-fan" id="ph-hand" data-key="hand-${s.dealId}">${fan}</div>
        ${me.done ? '' : `<div class="action-bar tl-actions">
          ${take ? `${o.canEat ? `<button class="btn btn-gold pulse" data-act="eat">🍽️ Ăn ${UI.cardText(o.eatCard)}</button>` : ''}
            <button class="btn ${o.canEat ? 'btn-secondary' : 'btn-primary pulse'}" data-act="draw" ${o.canDraw ? '' : 'disabled'}>🂠 Bốc bài</button>`
          : `<button class="btn btn-ghost btn-icon" data-act="hint" title="Gợi ý lá nên đánh" ${o && o.canDiscard ? '' : 'disabled'}>💡</button>
            <button class="btn btn-primary" data-act="discard" ${o && o.canDiscard && (selected || o.hint) ? '' : 'disabled'}>Đánh ${selected ? UI.cardText(selected) : o && o.hint ? UI.cardText(o.hint) : ''}</button>`}
        </div>`}
        ${me.done ? '' : `<p class="tl-guide">${o ? guide(s, o) : ''}</p>`}`;
    }

    UI.render(root, `
      <div class="ct-wrap">
        <div class="status-banner ${myTurn ? 'my-turn' : ''}">${status}</div>
        <div class="ct-table ph" id="ct-table">
          <div class="ct-oval"><div class="ct-felt"><div class="ct-zone"></div><div class="ct-logo">Phỏm</div></div></div>
          <div class="deck" data-anchor="deck"></div>
          <div class="ct-center">${center}</div>
          ${ponds}
          ${seats}
        </div>
        <div class="my-panel ${myTurn ? 'active' : ''}">${panel}</div>
        <details class="log-box"><summary>📜 Diễn biến</summary>${UI.logHTML(s.log)}</details>
      </div>`);

    // ---- Hiệu ứng ----
    const table = root.querySelector('#ct-table');
    const stock = root.querySelector('.ph-stock');
    // Bàn 3D (nếu bật): lá bài vẽ bằng WebGL, các hiệu ứng bay bài DOM bên dưới được bỏ qua
    const lt0 = s.lastTake;
    const drewNow = prev && !newDeal && lt0 && !lt0.eat && (!prev.lastTake || lt0.n !== prev.lastTake.n);
    const g3d = !!(window.Table3D && Table3D.sync(root, {
      deal: newDeal && s.phase === 'play',
      flights: drewNow && lt0.id !== ctx.me ? [{ from: 'stock', to: 'seat-' + lt0.id }] : null,
    }));
    if (newDeal && s.phase === 'play') {
      UI.sfx('shuffle');
      setTimeout(() => UI.sfx('deal'), 400);
      if (!g3d) FX.deckStack(root.querySelector('.deck'), 1600);
      for (let r = 0; r < 3 && !g3d; r++) {
        s.players.forEach((p, i) => {
          const k = (i - myIdx + n) % n;
          const target = p.id === ctx.me ? root.querySelector('#ph-hand') : root.querySelector(`[data-anchor="seat-${p.id}"] .seat-av`);
          if (target) FX.fly(UI.card(null, { back: true }), root.querySelector('.deck'), target, { duration: 380, delay: 140 + (r * n + k) * 70, rotate: 180 + r * 30, scaleTo: p.id === ctx.me ? 1 : 0.5, fadeOut: true, cls: 'card-ghost' });
        });
      }
    }
    if (prev && !newDeal) {
      // Người khác bốc bài: lá úp bay từ nọc về ghế
      const lt = s.lastTake;
      if (lt && (!prev.lastTake || lt.n !== prev.lastTake.n)) {
        if (!lt.eat) {
          const target = lt.id === ctx.me ? root.querySelector('#ph-hand') : root.querySelector(`[data-anchor="seat-${lt.id}"] .seat-av`);
          if (target && stock && !g3d) FX.fly(UI.card(null, { back: true }), stock, target, { duration: 420, rotate: 20, scaleTo: lt.id === ctx.me ? 1 : 0.5, fadeOut: true, cls: 'card-ghost' });
          UI.sfx('deal');
        } else {
          const eater = s.players.find((p) => p.id === lt.id);
          setTimeout(() => {
            UI.sfx('chop');
            FX.banner(lt.chot ? 'ĂN CHỐT!' : 'ĂN!', { kind: lt.chot ? 'red' : undefined, sub: `${UI.esc(eater.name)} ăn ${UI.cardText(lt.card)}`, duration: 1100 });
            if (lt.id === ctx.me) UI.buzz('win'); else if (lt.from === ctx.me) UI.buzz('hit');
          }, 250);
        }
      }
      if (s.lastDiscard && (!prev.lastDiscard || s.lastDiscard.id !== prev.lastDiscard.id)) setTimeout(() => UI.sfx('land'), 380);
      // vừa hạ phỏm
      s.players.forEach((p) => {
        if (p.done && !prev.done[p.id] && !p.u) {
          setTimeout(() => {
            if (p.mom) { FX.banner('MÓM', { kind: 'red', sub: `${UI.esc(p.name)} không có phỏm nào`, duration: 1300 }); UI.sfx('bad'); if (g3d && p.id === ctx.me) setTimeout(() => Table3D.fx('lose', 'seat-' + ctx.me), 650); } // chờ bài hạ xuống bàn xong
            else UI.sfx('land');
            const pond = root.querySelector(`[data-key="pond-${p.id}"]`);
            if (pond && !p.mom) FX.sparkle(pond, 8);
          }, 450);
        }
      });
      if (prev.phase === 'play' && s.phase === 'result') {
        const win = s.result.ranking[0];
        setTimeout(() => {
          if (s.result.u) { FX.banner('Ù!', { sub: UI.esc(s.result.u), duration: 2200 }); FX.confetti(); UI.sfx('fanfare'); }
          else { FX.banner('VỀ NHẤT', { sub: `${UI.esc(win.name)} · ${win.points} điểm`, duration: 1800 }); UI.sfx(win.id === ctx.me ? 'fanfare' : 'win'); if (win.id === ctx.me) FX.confetti(); }
          if (g3d) Table3D.fx('win', 'seat-' + win.id); else FX.zoom(table);
          const lastR = s.result.ranking[s.result.ranking.length - 1];
          if (g3d && lastR && lastR.id === ctx.me && !lastR.mom) setTimeout(() => Table3D.fx('lose', 'seat-' + ctx.me), 500);
        }, 850);
      }
      // điểm thay đổi
      s.players.forEach((p) => {
        const d = p.score - (prev.scores[p.id] ?? p.score);
        if (!d) return;
        const plate = root.querySelector(`[data-anchor="seat-${p.id}"] .seat-plate`);
        if (!plate) return;
        const f = document.createElement('div');
        f.className = 'money-float ' + (d > 0 ? 'up' : 'down');
        f.textContent = `${d > 0 ? '+' : ''}${d} điểm`;
        plate.appendChild(f);
        setTimeout(() => f.remove(), 1700);
      });
    }
    if (myTurn && (!prev || prev.turn !== s.turn || prev.stage !== s.stage) && s.stage === 'take') UI.buzz('turn');

    prev = {
      dealId: s.dealId, phase: s.phase, turn: s.turn, stage: s.stage, lastTake: s.lastTake, lastDiscard: s.lastDiscard,
      done: Object.fromEntries(s.players.map((p) => [p.id, p.done])),
      scores: Object.fromEntries(s.players.map((p) => [p.id, p.score])),
    };

    // ---- Thao tác ----
    const hand = root.querySelector('#ph-hand');
    if (hand) hand.onclick = (e) => {
      const el = e.target.closest('[data-card]');
      if (!el) return;
      const c = el.dataset.card;
      const op = s.turn === ctx.me ? s.options : null;
      if (!op || !op.canDiscard) { UI.sfx('step'); return; }
      if (op.locked.includes(c)) { UI.toast(s.players.find((p) => p.id === ctx.me).eaten.includes(c) ? 'Lá đã ăn không được đánh.' : 'Đánh lá này sẽ phá phỏm có lá đã ăn.', 'error'); return; }
      if (selected === c) { selected = null; ctx.act({ type: 'discard', card: c }); return; } // chạm lần hai: đánh luôn
      selected = c;
      UI.sfx('step');
      render(root, s, ctx);
    };
    root.querySelectorAll('.eatable').forEach((el) => (el.onclick = () => ctx.act({ type: 'eat' })));
    root.querySelectorAll('[data-act]').forEach((b) => (b.onclick = async () => {
      const act = b.dataset.act;
      if (act === 'discard') {
        const c = selected || (s.options && s.options.hint);
        if (!c) return;
        selected = null;
        const res = await ctx.act({ type: 'discard', card: c });
        if (!res.ok) { UI.sfx('bad'); FX.shake(root.querySelector('#ph-hand'), 5); }
      } else if (act === 'hint') {
        selected = s.options && s.options.hint;
        render(root, s, ctx);
      } else {
        selected = null;
        b.disabled = true;
        await ctx.act({ type: act });
      }
    }));
  }

  function guide(s, o) {
    if (s.stage === 'take') {
      if (o.canEat) return `🍽️ Lá <b>${UI.cardText(o.eatCard)}</b> ghép được phỏm với bài của bạn — chạm lá đó trên bàn hoặc bấm <b>Ăn</b> (người đánh trả điểm cho bạn). Không thì <b>Bốc</b>.`;
      return '🂠 Chạm vào <b>nọc bài</b> giữa bàn hoặc bấm <b>Bốc bài</b>.';
    }
    if (o.lastRound) return '🏁 Lá đánh cuối: đánh xong máy tự <b>hạ phỏm</b> và gửi lá lẻ giúp bạn. Bỏ lá lẻ <b>to nhất</b> để ít điểm.';
    return '👆 Chạm một lá để chọn, chạm lần nữa (hoặc bấm <b>Đánh</b>) là đánh. Lá viền vàng là gợi ý; phỏm được tô màu viền, lá nền vàng là lá đã ăn, lá mờ thì không đánh được.';
  }

  window.GameViews.phom = { render, uses3d: true };
})();
