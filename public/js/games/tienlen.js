// Giao diện Tiến Lên Miền Nam — bàn oval, người ngồi quanh bàn, bài xòe hình quạt.
// Sâm Lốc dùng lại cùng giao diện này (window.makeShedView), thêm phần báo Sâm.
(function () {
 function makeShedView(cfg) {
  const isSam = cfg.game === 'samloc';
  let samSeen = null; // người báo Sâm đã hiện băng thông báo
  let selected = new Set();
  let autoPicked = false; // lựa chọn hiện tại do chạm nhanh tạo ra (chạm lá khác thì đổi bộ)
  let lastHandKey = '';
  let prev = null; // trạng thái lần vẽ trước để tạo hiệu ứng
  let pileOld = null; // bộ bài bị chặn ngay trước bộ hiện tại
  let dealUntil = 0; // trong lúc chia bài, lá trên tay bật 3D để lật lên
  let latest = null; // trạng thái mới nhất (cho lần vẽ lại hẹn giờ)

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const samPhase = s.phase === 'sam';
    const myTurn = s.turn === ctx.me && s.phase === 'playing';
    const handKey = s.myHand.join(',');
    if (handKey !== lastHandKey) {
      selected = new Set([...selected].filter((c) => s.myHand.includes(c)));
      lastHandKey = handKey;
    }
    const playKey = s.lastPlay ? s.lastPlay.by + s.lastPlay.cards.join('') : '';
    const newGame = prev && s.gameNo !== prev.gameNo;
    latest = { root, s, ctx };
    if (newGame || !prev) {
      dealUntil = Date.now() + 1400 + s.myHand.length * 60;
      // chia xong: vẽ lại bằng trạng thái MỚI NHẤT (không phải trạng thái lúc hẹn giờ) để tắt chế độ lật 3D
      setTimeout(() => { if (Date.now() >= dealUntil && latest) render(latest.root, latest.s, latest.ctx); }, dealUntil - Date.now() + 50);
    }
    const dealing = Date.now() < dealUntil;
    const newPlay = prev && playKey && playKey !== prev.playKey && !newGame;
    if (newGame || !s.lastPlay) pileOld = null;
    else if (newPlay && prev.lastPlay) pileOld = prev.lastPlay;

    // ---- Ghế quanh bàn (mình luôn ở dưới) ----
    const n = s.players.length;
    const myIdx = Math.max(0, s.players.findIndex((p) => p.id === ctx.me));
    const seats = s.players.map((p, i) => {
      const k = (i - myIdx + n) % n;
      const pos = UI.seatPos(k, n);
      const isMe = p.id === ctx.me;
      const turn = s.turn === p.id && s.phase === 'playing';
      let cards = '';
      if (s.phase === 'ended' && p.hand && p.hand.length && !isMe) {
        cards = `<div class="seat-cards reveal">${p.hand.map((c) => UI.card(c, { small: true })).join('')}</div>`;
      } else if (!isMe && p.count) {
        cards = `<div class="seat-cards fan">${Array.from({ length: Math.min(p.count, 5) }, (_, j) => UI.card(null, { back: true, small: true, key: `b${j}` })).join('')}</div>`;
      }
      const badges = [];
      if (isSam && s.sam && s.sam.id === p.id && s.phase !== 'ended') badges.push('<span class="mini-tag gold blink">📣 Báo Sâm</span>');
      if (samPhase) badges.push(p.answered ? '<span class="mini-tag">✔ Đã chọn</span>' : '<span class="mini-tag">🤔 Đang nghĩ…</span>');
      if (p.place) badges.push(`<span class="stamp gold">${p.place === 1 ? (isSam ? 'Thắng' : 'Nhất') : 'Hạng ' + p.place}</span>`);
      else if (p.passed) badges.push('<span class="stamp red">Bỏ lượt</span>');
      if (p.count === 1 && !p.finished) badges.push('<span class="mini-tag red blink">Báo 1 lá!</span>');
      return `<div class="seat ${isMe ? 'me' : ''} ${turn ? 'turn' : ''} ${p.finished ? 'done' : ''}" style="left:${pos.x}%;top:${pos.y}%"
          data-key="seat-${p.id}" data-anchor="seat-${p.id}">
        <div class="seat-av">${ctx.avatar(p.id, 58)}${!isMe && !p.finished ? `<span class="count-badge" data-bump="${p.count}">${p.count}</span>` : ''}</div>
        <div class="seat-plate"><span class="seat-name">${UI.esc(p.name)}${isMe ? ' (bạn)' : ''}</span>
          <span class="seat-sub" data-bump="${p.score}">${p.score >= 0 ? '+' : ''}${p.score} điểm</span></div>
        ${cards}
        <div class="seat-badges">${badges.join('')}</div>
      </div>`;
    }).join('');

    // ---- Giữa bàn: chồng bài ----
    const turnPlayer = s.players.find((p) => p.id === s.turn);
    let pile;
    if (s.lastPlay) {
      const fromOther = s.lastPlay.by !== ctx.me;
      pile = `<div class="pile" data-key="pile">
        ${pileOld ? `<div class="pile-old" data-key="old-${pileOld.cards.join('')}" style="transform:rotate(-9deg) translate(-14px,-8px)">${pileOld.cards.map((c) => UI.card(c)).join('')}</div>` : ''}
        <div class="pile-label" data-key="lbl-${playKey}">${UI.esc(s.lastPlay.byName)} · <b>${UI.esc(s.lastPlay.label)}</b></div>
        <div class="pile-cur" data-key="cur-${playKey}" style="transform:${pileJitter(playKey)}">${s.lastPlay.cards.map((c, k) => UI.card(c, {
          key: 't-' + c, flip: 'c-' + c, from: fromOther ? 'seat-' + s.lastPlay.by : null, arc: (k - s.lastPlay.cards.length / 2) * 9, delay: k * 45,
        })).join('')}</div>
      </div>`;
    } else {
      pile = `<div class="pile" data-key="pile-empty"><div class="pile-empty">${samPhase
        ? '📣 Ai báo Sâm không?<br><small>Báo Sâm = đánh hết bài không bị ai chặn</small>'
        : s.phase === 'playing' && turnPlayer
        ? `♠ Bàn trống ♥<br><small>${UI.esc(turnPlayer.name)} được đánh tự do</small>` : '♠ ♥ ♦ ♣'}</div></div>`;
    }

    let status;
    if (s.phase === 'ended') status = '🏁 Ván đã kết thúc';
    else if (samPhase) status = s.samAsk ? '📣 Bạn có báo Sâm không?' : '⏳ Chờ mọi người chọn có báo Sâm…';
    else if (myTurn) status = s.lastPlay ? '👉 Tới lượt bạn — chặn hoặc bỏ lượt' : '👉 Tới lượt bạn — đánh tự do';
    else status = `⏳ Chờ ${UI.esc(turnPlayer ? turnPlayer.name : '')}…`;

    // ---- Bảng của mình ----
    let panel = '';
    if (s.phase === 'ended' && s.result) {
      const medal = ['🥇', '🥈', '🥉', '🐢'];
      const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
      const ranking = s.result.ranking || [];
      const itemsHTML = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
      const rows = `
        ${s.result.sam ? `<p>${s.result.sam.ok ? `🎉 <b>${UI.esc(s.result.sam.player)}</b> ĂN SÂM!` : `🛑 <b>${UI.esc(s.result.sam.by)}</b> chặn được Sâm của <b>${UI.esc(s.result.sam.player)}</b>!`}</p>` : ''}
        ${s.result.instantWin ? `<p>🎉 <b>${UI.esc(s.result.instantWin.player)}</b> TỚI TRẮNG với <b>${UI.esc(s.result.instantWin.why)}</b>!</p>` : ''}
        <table class="score-table">
          <thead><tr><th></th><th>Người chơi</th><th class="items-d">Chi tiết</th><th>Ván này</th><th>Tổng</th></tr></thead>
          <tbody>${ranking.map((r) => `
            <tr class="${r.id === ctx.me ? 'me' : ''}">
              <td>${medal[r.place - 1] || r.place}</td>
              <td><b>${UI.esc(r.name)}</b>${r.burned ? ' <span class="mini-tag red">🔥 Cháy</span>' : ''}
                <div class="items items-m">${itemsHTML(r)}</div></td>
              <td class="items items-d">${itemsHTML(r)}</td>
              <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta || 0)}</td>
              <td class="pts">${sign(r.total)}</td>
            </tr>`).join('')}</tbody>
        </table>`;
      // bài mình chưa đánh hết: vẫn hiện một hàng nhỏ trong bảng kết quả
      const left = (me && me.hand) || [];
      const gapL = Math.min(24, 250 / Math.max(1, left.length - 1));
      const leftHTML = left.length ? `<div class="hand-left"><span>Bài còn lại</span><div class="hand-fan" data-key="left-${s.gameNo}">${left.map((c, i) => UI.card(c, {
        key: 'h-' + c, style: `--x:${((i - (left.length - 1) / 2) * gapL).toFixed(1)}px;--y:0px;--r:0deg;z-index:${i + 1}`,
      })).join('')}</div></div>` : '';
      panel = `<div class="result-box" data-key="result-${s.gameNo}"><h3>Kết quả ván ${s.gameNo}</h3>${leftHTML}${rows}
        ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Chia ván mới</button>'}</div>`;
    } else if (me) {
      const tap = myTurn ? s.tap : null;
      // không lá nào đè được thì để cả tay bài sáng như thường (cả tay sầm tối rồi sáng lại trông như chớp đen)
      const playable = tap && tap.playable.length ? new Set(tap.playable) : null;
      const nCards = s.myHand.length;
      const W = Math.min(root.clientWidth || 360, 1240) - 30;
      const cw = W < 560 ? (UI.big ? 66 : 58) : (UI.big ? 88 : 78);
      const spread = Math.min(W < 560 ? 30 : 44, nCards * 3.6);
      // Lá xoay quanh tâm nằm dưới (transform-origin 160%) nên 2 lá ngoài cùng dạt ra thêm một đoạn → trừ trước
      const swing = cw * 1.4 * 1.6 * Math.sin(((spread / 2) * Math.PI) / 180);
      const gap = nCards > 1 ? Math.max(14, Math.min(cw * 0.62, (W - cw - 2 * swing - 12) / (nCards - 1))) : 0;
      const fan = s.myHand.map((c, i) => {
        const t = nCards > 1 ? i / (nCards - 1) - 0.5 : 0;
        const x = (i - (nCards - 1) / 2) * gap;
        const arcY = (t * t * 4 - 1) * (cw * 0.22); // quạt cong parabol: nâng lá giữa lên, 2 mép giữ nguyên (không lấn xuống hàng nút)
        const style = `--x:${x.toFixed(1)}px;--y:${arcY.toFixed(1)}px;--r:${(t * spread).toFixed(1)}deg;z-index:${i + 1};--d:${newGame || !prev ? 300 + i * 60 : 0}ms`;
        let html = UI.card(c, { clickable: true, selected: selected.has(c), highlight: c === s.requiredCard, key: 'h-' + c, flip: 'c-' + c, style });
        // Lượt mình mà lá này không nằm trong bộ nào đè được → làm mờ
        if (playable && s.lastPlay && !playable.has(c) && !selected.has(c)) html = html.replace('class="playing-card', 'class="playing-card unplayable');
        return dealing ? html.replace('class="playing-card', 'class="playing-card flipping') : html;
      }).join('');
      panel = `
        <div class="mp-head">
          <span class="grow">${UI.esc(me.name)} — <span data-bump="${nCards}">${nCards}</span> lá</span>
          ${me.place ? `<span class="mini-tag gold">Hạng ${me.place}</span>` : ''}
          ${me.passed ? '<span class="mini-tag red">Đã bỏ lượt vòng này</span>' : ''}
        </div>
        <div class="hand-fan${tap && !tap.playable.length ? ' no-play' : ''}" id="tl-hand" data-key="hand-${s.gameNo}">${fan}</div>
        ${samPhase && s.samAsk ? `
        <div class="action-bar tl-actions sam-ask">
          <button class="btn btn-ghost" data-act="sam-no">Không báo</button>
          <button class="btn btn-primary" data-act="sam-yes">📣 Báo Sâm</button>
        </div>
        <p class="tl-guide">Báo Sâm nghĩa là bạn đi trước và <b>đánh hết 10 lá mà không ai chặn được lần nào</b>. Thành công mỗi người đền bạn ${cfg.samPay || 20} điểm; bị chặn thì bạn đền mỗi người ${cfg.samPay || 20} điểm.</p>` : ''}
        ${s.phase === 'playing' && !me.finished ? `
        <div class="action-bar tl-actions">
          <button class="btn btn-ghost btn-icon" data-act="hint" title="Gợi ý" ${myTurn ? '' : 'disabled'}>💡</button>
          <button class="btn btn-ghost btn-icon" data-act="clear" title="Bỏ chọn" ${selected.size ? '' : 'disabled'}>✕</button>
          <button class="btn btn-danger ${tap && s.lastPlay && !tap.playable.length ? 'pulse' : ''}" data-act="pass" ${myTurn && s.lastPlay ? '' : 'disabled'}>Bỏ lượt</button>
          <button class="btn btn-primary" data-act="play" ${myTurn && selected.size ? '' : 'disabled'}>Đánh${selected.size ? ` (${selected.size})` : ''}</button>
        </div>` : ''}
        ${s.phase === 'playing' ? `<p class="tl-guide">${tap ? guide(s, tap) : ''}</p>` : ''}
        ${s.mustTop ? `<p class="hint-line">⚠️ ${UI.esc(s.mustTop)} báo 1 lá: đánh rác thì phải đánh <b>lá lớn nhất</b> của bạn.</p>` : ''}
        ${s.requiredCard && myTurn ? `<p class="hint-line">Lượt đầu: phải đánh kèm lá <b>${UI.cardText(s.requiredCard)}</b> (viền vàng)</p>` : ''}`;
    }

    UI.render(root, `
      <div class="ct-wrap">
        <div class="status-banner ${myTurn ? 'my-turn' : ''}">${status}</div>
        <div class="ct-table tl" id="ct-table">
          <div class="ct-oval"><div class="ct-felt"><div class="ct-zone"></div><div class="ct-logo">${cfg.logo}</div></div></div>
          <div class="deck" data-anchor="deck"></div>
          <div class="ct-center">${pile}</div>
          ${seats}
        </div>
        <div class="my-panel ${myTurn ? 'active' : ''}">${panel}</div>
        <details class="log-box"><summary>📜 Diễn biến</summary>${UI.logHTML(s.log)}</details>
      </div>`);

    // ---- Hiệu ứng ----
    const table = root.querySelector('#ct-table');
    const dealNow = newGame || (!prev && s.log.length < 4);
    const lastLog = s.log[s.log.length - 1] || '';
    const isChop = !!newPlay && /CHẶT/.test(lastLog);
    // Bàn 3D (Three.js) vẽ lá bài nếu đang bật; trả về false thì dùng hiệu ứng DOM như cũ
    const g3d = !!(window.Table3D && Table3D.sync(root, {
      deal: dealNow,
      // hết vòng (mọi người bỏ lượt): bài giữa bàn thu về phía người đánh cuối
      clearTo: prev && !newGame && prev.lastPlay && !s.lastPlay ? 'seat-' + prev.lastPlay.by : null,
      chop: isChop,
    }));
    if (dealNow) {
      UI.sfx('shuffle');
      setTimeout(() => UI.sfx('deal'), 400);
      // Chia xong: lấp lánh nhẹ trên bài của mình
      setTimeout(() => FX.sparkle(root.querySelector('#tl-hand'), 8), 1900);
      const deck = root.querySelector('.deck');
      if (!g3d) FX.deckStack(deck, 1700);
      // Chia vòng quanh: mỗi vòng mỗi người 1 lá (hiển thị 4 vòng cho gọn)
      for (let r = 0; r < (g3d ? 0 : 4); r++) {
        s.players.forEach((p, i) => {
          const k = (i - myIdx + n) % n;
          const target = p.id === ctx.me ? root.querySelector('#tl-hand') : root.querySelector(`[data-anchor="seat-${p.id}"] .seat-av`);
          if (!target) return;
          FX.fly(UI.card(null, { back: true }), deck, target, {
            duration: 380, delay: 140 + (r * n + k) * 65, rotate: 180 + r * 30, scaleTo: p.id === ctx.me ? 1 : 0.5, fadeOut: true, cls: 'card-ghost',
          });
        });
      }
    }
    if (newPlay) {
      if (!isChop) setTimeout(() => { UI.sfx('land'); if (!g3d) FX.impact(root.querySelector('.pile-cur'), 0.35); }, 540); // lá chạm nỉ
      if (isChop) {
        // Bộ chặt đập xuống mạnh, nảy 2 lần, sóng lan trên nỉ, bụi bay
        setTimeout(() => {
          const cur = root.querySelector('.pile-cur');
          if (g3d) Table3D.fx('chop');
          if (cur && !UI.reducedMotion && !g3d) cur.animate([
            { translate: '0 0', scale: '1' }, { translate: '0 9px', scale: '1.12 .88', offset: 0.18 },
            { translate: '0 -18px', scale: '1.04', offset: 0.42 }, { translate: '0 2px', scale: '1.02 .98', offset: 0.62 },
            { translate: '0 -2px', offset: 0.8 }, { translate: '0 0', scale: '1' },
          ], { duration: 520, easing: 'ease-out' });
          if (!g3d) FX.impact(cur, 1, { red: true }); // 3D: tự bắn đúng lúc lá chạm bàn
          UI.sfx('chop');
          UI.buzz('hit');
        }, 560);
        setTimeout(() => {
          const paid = (s.log.slice().reverse().find((l) => /đền \d+ điểm/.test(l)) || '').match(/đền (\d+) điểm/);
          FX.banner('CHẶT!', { kind: 'red', sub: `${UI.esc(s.lastPlay.byName)} chặt bằng ${UI.esc(s.lastPlay.label)}${paid ? ` · +${paid[1]} điểm` : ''}` });
          FX.shake(table, 16);
        }, 580);
      }
    }
    if (prev) {
      s.players.forEach((p) => {
        const before = prev.places[p.id];
        if (p.place === 1 && !before) {
          setTimeout(() => {
            if (!(isSam && s.result && s.result.sam)) FX.banner(isSam ? 'THẮNG!' : 'VỀ NHẤT', { sub: UI.esc(p.name) });
            if (g3d) Table3D.fx('win', 'seat-' + p.id); else FX.zoom(table);
            if (p.id === ctx.me) { FX.confetti(); UI.sfx('fanfare'); UI.buzz('win'); } else UI.sfx('win');
          }, 850); // chờ lá cuối đập xuống bàn xong
        }
      });
      // về bét (hết ván, mình là người cuối): bài trên tay xỉu xuống
      const meP = s.players.find((q) => q.id === ctx.me);
      if (g3d && meP && prev.phase !== 'ended' && s.phase === 'ended' && meP.place === s.players.length && !meP.burned) setTimeout(() => Table3D.fx('lose', 'seat-' + ctx.me), 1100);
      if (isSam && s.result && s.result.sam && prev.phase !== 'ended' && s.phase === 'ended') {
        const r = s.result.sam;
        setTimeout(() => {
          FX.banner(r.ok ? 'ĂN SÂM!' : 'CHẶN SÂM!', { kind: r.ok ? 'gold' : 'red', sub: r.ok ? UI.esc(r.player) : `${UI.esc(r.by)} chặn ${UI.esc(r.player)}` });
          FX.shake(table, 14);
          if (r.ok) FX.confetti();
          UI.sfx(r.ok ? 'fanfare' : 'chop');
        }, 300);
      }
      if (prev.phase !== 'ended' && s.phase === 'ended' && s.result && s.result.instantWin) {
        FX.banner('TỚI TRẮNG!', { sub: `${UI.esc(s.result.instantWin.player)} · ${UI.esc(s.result.instantWin.why)}` });
        FX.zoom(table);
        FX.confetti();
        UI.sfx('fanfare');
      }
    }

    if (isSam && s.sam && s.phase === 'playing' && samSeen !== s.gameNo + s.sam.id) {
      samSeen = s.gameNo + s.sam.id;
      setTimeout(() => { FX.banner('BÁO SÂM!', { kind: 'red', sub: `${UI.esc(s.sam.name)} phải đánh hết bài không bị chặn`, duration: 1900 }); UI.sfx('chop'); UI.buzz('hit'); }, 200);
    }

    // Điểm thay đổi: số bay lên tại ghế
    if (prev && !newGame) {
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
        if (p.burned && !prev.burned[p.id]) setTimeout(() => { FX.banner('CHÁY BÀI!', { kind: 'red', sub: `${UI.esc(p.name)} chưa đánh được lá nào`, duration: 1600 }); UI.sfx('bad'); if (g3d && p.id === ctx.me) Table3D.fx('lose', 'seat-' + ctx.me); }, 900);
      });
    }

    prev = {
      gameNo: s.gameNo, playKey, phase: s.phase, lastPlay: s.lastPlay,
      places: Object.fromEntries(s.players.map((p) => [p.id, p.place])),
      scores: Object.fromEntries(s.players.map((p) => [p.id, p.score])),
      burned: Object.fromEntries(s.players.map((p) => [p.id, p.burned])),
    };

    // ---- Thao tác ----
    const hand = root.querySelector('#tl-hand');
    if (hand) hand.onclick = (e) => {
      const el = e.target.closest('[data-card]');
      if (!el) return;
      const c = el.dataset.card;
      const tap = s.turn === ctx.me && s.phase === 'playing' ? s.tap : null;
      const pick = tap && s.lastPlay && tap.picks[c];
      if (pick && !selected.has(c) && (!selected.size || autoPicked)) {
        // Chạm nhanh: chọn luôn bộ nhỏ nhất có lá này đè được bài trên bàn
        selected = new Set(pick);
        autoPicked = true;
      } else {
        if (selected.has(c)) selected.delete(c); else selected.add(c);
        autoPicked = false;
      }
      UI.sfx('step');
      render(root, s, ctx);
    };
    root.querySelectorAll('[data-act]').forEach((b) => (b.onclick = async () => {
      const act = b.dataset.act;
      if (act === 'play') {
        if (!selected.size) return UI.toast('Chạm vào lá bài để chọn trước nhé.', 'error');
        const res = await ctx.act({ type: 'play', cards: [...selected] });
        if (res.ok) selected.clear();
        else { UI.sfx('bad'); UI.buzz('error'); FX.shake(root.querySelector('#tl-hand'), 5); }
      } else if (act === 'pass') {
        selected.clear();
        await ctx.act({ type: 'pass' });
      } else if (act === 'hint') {
        const res = await ctx.hint();
        if (res.ok) {
          if (!res.cards) UI.toast('Không có bộ nào chặn được — hãy bỏ lượt.');
          else { selected = new Set(res.cards); autoPicked = true; render(root, s, ctx); }
        }
      } else if (act === 'clear') {
        selected.clear();
        render(root, s, ctx);
      } else if (act === 'sam-yes' || act === 'sam-no') {
        await ctx.act({ type: 'sam', yes: act === 'sam-yes' });
      } else if (act === 'next') {
        selected.clear();
        await ctx.act({ type: 'next' });
      }
    }));
  }

  /** Dòng hướng dẫn ngay trên tay bài: cần làm gì ở lượt này */
  function guide(s, tap) {
    if (!s.lastPlay) return '🃏 Bạn đi trước — đánh bộ nào cũng được. Chạm chọn lá rồi bấm <b>Đánh</b> (💡 gợi ý bộ nhỏ nhất).';
    const what = `<b>${UI.esc(s.lastPlay.label)}</b> của ${UI.esc(s.lastPlay.byName)}`;
    if (!tap.playable.length) return `✋ Không có bộ nào đè được ${what} → bấm <b>Bỏ lượt</b>.`;
    return `👆 Cần đè ${what}. Chạm một lá sáng là chọn nhanh cả bộ, rồi bấm <b>Đánh</b>.`;
  }

  /** Mỗi bộ bài đáp xuống lệch một chút (cố định theo bộ bài để không nhảy khi vẽ lại). */
  function pileJitter(key) {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
    const rot = ((h % 11) - 5) * 1.1;
    const ox = (((h >> 4) % 9) - 4) * 1.5;
    const oy = (((h >> 8) % 7) - 3) * 1.2;
    return `rotate(${rot.toFixed(1)}deg) translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
  }

  return { render, uses3d: true };
 }

  window.makeShedView = makeShedView;
  window.GameViews.tienlen = makeShedView({ game: 'tienlen', logo: 'Tiến Lên' });
})();
