// CardAnimationController: nhận ảnh chụp DOM + gợi ý từ giao diện game → chạy animation GSAP.
// Mỗi lá có MỘT đối tượng trạng thái riêng {x,y,z,rx,ry,rz,s,glow,bob,dim,pulse}; GSAP tween thẳng
// vào đối tượng đó (không dùng chung một "dummy" — nhiều lá bay cùng lúc không giẫm lên nhau),
// rồi mỗi khung hình CardInstancer ghi tất cả vào InstancedMesh một lượt.
import { MathUtils, Vector3 } from 'three';
import { plan } from './plan.js';
import { atlasIndex, BACK } from './atlas.js';

const rad = MathUtils.degToRad;
const lerp = (a, b, t) => a + (b - a) * t;
/** Bàn 3D nghiêng thêm một chút so với mặt nỉ CSS để lá có chiều sâu rõ hơn (vẫn nhẹ, không gắt). */
const EXTRA_TILT = 14;

// Thời gian (giây) — theo đặc tả, nghiêng về phía chậm cho ông bà dễ theo dõi
export const TIMING = {
  deal: 0.74, dealScale: 0.6, play: 0.44, lift: 0.13, land: 0.34, hover: 0.22,
  move: 0.42, handMove: 0.24, clear: 0.52, remove: 0.3, reveal: 0.5, win: 1.7,
};

/** Độ nhấc khỏi mặt bàn theo vùng (px) — vùng nằm trên phải cao hơn để không lẫn chiều sâu. */
const LIFT = { old: 1.5, pile: 8, stock: 2, pond: 3, meld: 3, eaten: 4, seat: 3, reveal: 3, board: 4 };
const sameTint = (a, b) => (!a && !b) || (a && b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2]);

export class CardAnimationController {
  constructor(scene, gsap) {
    this.scene = scene;
    this.gsap = gsap;
    this.cards = new Map();    // key → trạng thái lá đang hiện
    this.retired = new Set();  // lá đang bay đi / biến mất (chưa trả ô instance)
    this.active = new Set();   // timeline đang chạy (để biết còn cần vẽ hay không)
    this.hoverKey = null;
    this.snap = null;
    this.uid = 0;
    scene.isBusy = () => this.active.size > 0;
    scene.onFrame = (animating) => this._frame(animating);
  }

  // ---------- Đồng bộ với DOM ----------
  sync(snap, hints = {}) {
    if (!snap) return;
    const sc = this.scene;
    this.snap = snap;
    sc.resize(snap.W, snap.H);
    sc.setTable(snap.table.x, snap.table.y, snap.table.w, snap.table.h, rad(snap.table.tiltDeg + (snap.table.flat ? 0 : EXTRA_TILT)));
    // bàn phẳng (Xì Dách): tay bài nằm ngay trên nỉ, mặt bàn đã hứng bóng; thêm mặt thứ hai sẽ thành một ô tối
    if (snap.hand && !snap.table.flat) sc.setHand(snap.hand.x, snap.hand.y, snap.hand.w, snap.hand.h); else sc.setHand(0, 0, 0, 0);

    const byKey = new Map(snap.items.map((it) => [it.key, it]));
    const prev = new Map([...this.cards].map(([k, c]) => [k, { zone: c.zone }]));
    const ops = plan(prev, snap.items, hints);
    for (const op of ops) {
      const it = byKey.get(op.key);
      switch (op.type) {
        case 'gather': this._gather(this.cards.get(op.key)); break;
        case 'deal': this._deal(it, op.delay); break;
        case 'play': this._play(it, op.from, op.delay, hints.chop); break;
        case 'reveal': this._reveal(it, op.from, op.delay); break;
        case 'draw': this._draw(it, op.from, op.delay); break;
        case 'toss': this._toss(this.cards.get(op.key), it, op.delay); break;
        case 'appear': this._appear(it); break;
        case 'move': this._move(this.cards.get(op.key), it); break;
        case 'clear': this._clear(this.cards.get(op.key), op.to, op.delay); break;
        case 'remove': this._remove(this.cards.get(op.key)); break;
        default: break;
      }
    }
    for (const [key, c] of this.cards) {
      const it = byKey.get(key);
      if (!it) continue;
      c.item = it;
      // màu viền phỏm / lá đã ăn đổi theo bài trên tay (xếp lại phỏm khi bốc / ăn)
      if (!sameTint(c.tint, it.tint) || !!c.eaten !== !!it.eaten) { c.tint = it.tint; c.eaten = it.eaten; sc.cards.dirty = true; }
    }
    // người khác bốc bài: lá úp bay từ nọc về ghế
    for (const d of hints.flights || []) this.flight(d.from, d.to, d.delay || 0);
    if (hints.deal) this._deckStack();
    // hiệu ứng nền: viền sáng / nhấp nhô / làm mờ
    let ambient = false;
    for (const [key, c] of this.cards) {
      const it = byKey.get(key);
      if (!it) continue;
      const fx = this._fx(it);
      if (fx.pulse || fx.bob) ambient = true;
      if (c.glow !== fx.glow || c.dim !== fx.dim || c.bob !== fx.bob) this._tween(c, 'fx', { glow: fx.glow, dim: fx.dim, bob: fx.bob, duration: 0.22, ease: 'power2.out' });
      c.pulse = fx.pulse;
    }
    sc.ambient = ambient;
    sc.requestRender();
  }

  /** Di chuột lên lá trên tay (chỉ chuột — chạm thì không có hover). */
  hover(key) {
    if (key === this.hoverKey) return;
    const old = this.hoverKey;
    this.hoverKey = key;
    for (const k of [old, key]) {
      const c = k && this.cards.get(k);
      const it = c && this.snap && this.snap.items.find((x) => x.key === k);
      if (c && it && it.zone === 'hand' && (!this._busyCard(c) || c.tw.pos.sliding)) {
        const t = this._target(it);
        this._slide(c, t, TIMING.hover);
      }
    }
  }

  // ---------- Hiệu ứng đặc biệt ----------
  /** Thắng ván: bài giữa bàn xoay + phóng nhẹ, camera zoom nhẹ, hạt vàng. */
  win(anchor) {
    const sc = this.scene;
    // Tiến Lên: bộ bài vừa đánh · Phỏm: các phỏm người thắng vừa hạ
    let pile = [...this.cards.values()].filter((c) => c.zone === 'pile');
    if (!pile.length) pile = [...this.cards.values()].filter((c) => c.zone === 'meld' && c.item && c.item.seat === anchor).slice(0, 12);
    // Poker: các lá làm nên bộ thắng (đang sáng viền)
    if (!pile.length) pile = [...this.cards.values()].filter((c) => c.item && c.item.highlight && c.zone !== 'hand');
    // Xì Dách: bài trên tay mình
    if (!pile.length && anchor === 'hand') pile = [...this.cards.values()].filter((c) => c.zone === 'hand');
    pile.forEach((c, k) => {
      const base = c.item ? this._target(c.item) : { x: c.x, y: c.y, z: c.z, rx: c.rx, ry: c.ry, s: c.s, rz: c.rz }; // đích thật: lá có thể còn đang bay dở
      const tl = this._timeline(c, 'pos', { delay: k * 0.05 });
      tl.to(c, { z: base.z + 130, s: base.s * 1.3, duration: TIMING.win * 0.55, ease: 'elastic.out(1, 0.55)' }, 0)
        .to(c, { x: base.x, y: base.y, rx: base.rx, ry: base.ry, duration: 0.25, ease: 'power2.out' }, 0)
        .to(c, { rz: base.rz + Math.PI * 4, duration: TIMING.win * 0.8, ease: 'power3.out' }, 0)
        .to(c, { z: base.z, s: base.s, duration: TIMING.win * 0.25, ease: 'power3.in' }, TIMING.win * 0.75)
        .add(() => { c.rz = base.rz; if (k === pile.length - 1) this._impact(c, 0.6); });
    });
    const cam = sc.camera;
    const zt = this.gsap.timeline({ onUpdate: () => cam.updateProjectionMatrix() });
    zt.to(cam, { zoom: 1.035, duration: 0.42, ease: 'power2.out' }).to(cam, { zoom: 1, duration: 1, ease: 'elastic.out(1, 0.5)' });
    this._track(zt);
    const at = (anchor && this.snap && this.snap.anchors[anchor]) || (this.snap && this.snap.table) || { x: sc.W / 2, y: sc.H / 2 };
    const src = pile.length ? new Vector3(pile[0].x, pile[0].y, pile[0].z) : sc.onTable(at.x, at.y, 20);
    sc.burst.fire(src, 240);
    // vệt sáng vàng quét qua từng lá thắng (lần lượt), đèn treo loé sáng ấm rồi dịu lại
    // (đồng hồ GSAP, không phải uTime: uTime đứng lại khi cảnh nghỉ vẽ)
    const t0 = this.gsap.ticker.time + 0.25;
    pile.forEach((c, k) => { c.shineAt = t0 + k * 0.07; });
    sc.cards.dirty = true;
    this.lampFlash(2.2, 1.5);
    sc.keepAlive(1900 + pile.length * 70);
    sc.requestRender();
  }

  /** Đèn treo loé sáng (thắng / chặt). */
  lampFlash(peak, dur, color) {
    const sc = this.scene;
    const lamp = sc.lamp;
    if (!lamp) return;
    if (color) lamp.color.set(color);
    const tl = this.gsap.timeline({ onComplete: () => lamp.color.set(0xffe1ac) });
    tl.to(lamp, { intensity: peak, duration: dur * 0.18, ease: 'power2.out' })
      .to(lamp, { intensity: sc.lampBase, duration: dur * 0.82, ease: 'power2.inOut' });
    this._track(tl);
  }

  /**
   * Thua (về bét, móm, quắc…): bài của mình xỉu xuống, ngả ra sau và tối đi một lúc.
   * Hết ván mà tay bài đã nhường chỗ cho bảng kết quả → dùng các lá đang ngửa trước ghế mình (`anchor`).
   */
  lose(anchor, tries = 8) {
    const idle = (c) => c.item && (!this._busyCard(c) || c.tw.pos.sliding);
    let mine = [...this.cards.values()].filter((c) => c.zone === 'hand' && idle(c));
    if (!mine.length && anchor) mine = [...this.cards.values()].filter((c) => c.item && c.item.seat === anchor && c.card && idle(c));
    // bài còn đang bay (vừa hạ xuống bàn) → chờ đáp xong, tối đa ~2 giây
    const flying = [...this.cards.values()].some((c) => c.item && c.card && (c.zone === 'hand' || c.item.seat === anchor) && !idle(c));
    if (flying && tries > 0) { setTimeout(() => this.lose(anchor, tries - 1), 250); return; }
    mine.forEach((c, k) => {
      const t = this._target(c.item); // đích thật, không phải chỗ đang trượt dở
      const dim = this._fx(c.item).dim;
      const drop = Math.max(14, t.s * 0.4);
      const tl = this._timeline(c, 'pos', { delay: k * 0.04 });
      tl.to(c, { x: t.x, y: t.y - drop, z: t.z, rx: t.rx - 0.7, rz: t.rz + (k % 2 ? -0.16 : 0.16), s: t.s, dim: 1, duration: 0.6, ease: 'bounce.out' })
        .to(c, { ...t, dim, duration: 0.6, ease: 'power2.inOut' }, '+=1.1');
    });
    this.scene.requestRender();
  }

  /** Chặt: camera chồm vào rồi rung mạnh khi bộ chặt đập xuống. */
  chop() {
    const sc = this.scene;
    // sóng hạt đỏ cam toả ra từ bộ vừa chặt + đèn loé đỏ
    const pile = [...this.cards.values()].filter((c) => c.zone === 'pile');
    if (pile.length) {
      const c = pile[Math.floor(pile.length / 2)];
      setTimeout(() => sc.burst.fire(new Vector3(c.x, c.y, c.z), 220, { ring: true, red: true }), 60);
    }
    this.lampFlash(2.2, 0.9, 0xff7a4a);
    sc.keepAlive(1200);
    const sh = this.scene.shake;
    const cam = this.scene.camera;
    const tl = this.gsap.timeline({ onUpdate: () => { cam.position.x = sh.x; cam.position.y = sh.y; } });
    const N = 9;
    for (let i = 0; i < N; i++) tl.to(sh, { x: (i % 2 ? -1 : 1) * (12 + Math.random() * 8) * (1 - i / N), y: (Math.random() - 0.5) * 26 * (1 - i / N), duration: 0.045, ease: 'none' });
    tl.to(sh, { x: 0, y: 0, duration: 0.06 });
    this._track(tl);
    const zt = this.gsap.timeline({ onUpdate: () => cam.updateProjectionMatrix() });
    zt.to(cam, { zoom: 1.05, duration: 0.09, ease: 'power3.out' }).to(cam, { zoom: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    this._track(zt);
  }

  /**
   * Lá vừa đập xuống bàn: camera giật nhẹ, các lá cũ quanh đó nảy lên, báo ra ngoài để vẽ sóng / tia lửa.
   * Cả bộ nhiều lá đáp gần như cùng lúc → chỉ tính một cú.
   */
  _impact(c, power) {
    const now = this.gsap.ticker.time;
    if (now - (this.hitAt || -1) < 0.18) return;
    this.hitAt = now;
    for (const o of this.cards.values()) {
      if (o === c || !o.item || (o.zone !== 'pile' && o.zone !== 'old' && o.zone !== 'pond') || this._busyCard(o)) continue;
      const t = this._target(o.item);
      const tl = this._timeline(o, 'pos');
      tl.sliding = true; // bố cục đổi giữa chừng thì được ngắt ngay
      tl.to(o, { z: t.z + 16 + 22 * power, rz: t.rz + (Math.random() - 0.5) * 0.3 * power, duration: 0.1, ease: 'power2.out' })
        .to(o, { ...t, duration: 0.24, ease: 'bounce.out' });
    }
    if (this.onImpact && c.item) this.onImpact(c.item, power);
  }

  // ---------- Từng loại animation ----------
  _deal(it, delayMs) {
    const t = this._target(it);
    const c = this._create(it, this._fromAnchor('deck', t.s * 0.3, true, 6 + Math.random() * 3));
    c.rz += (Math.random() - 0.5) * 0.9;
    this._fly(c, t, {
      delay: delayMs / 1000, duration: TIMING.deal, ease: 'power2.out', arc: t.s * 1.7, turns: Math.random() < 0.5 ? 1 : -1,
      scaleEase: 'back.out(1.5)', scaleDuration: TIMING.dealScale,
    });
  }

  _play(it, from, delayMs, chop) {
    const t = this._target(it);
    let c = this.cards.get(it.key);
    const fromHand = !!c;
    if (!c) c = this._create(it, this._fromAnchor(from, t.s * 0.55, true, 10));
    c.zone = it.zone;
    this._fly(c, t, {
      delay: (delayMs || 0) / 1000 + (fromHand ? 0 : 0.04),
      // lấy đà → vút lên cao, xoay một vòng → tăng tốc đập xuống mặt bàn
      lift: fromHand ? 40 : 0,
      duration: TIMING.play * (chop ? 1.05 : 1),
      ease: 'power1.in',
      arc: t.s * (chop ? 3.6 : 2.6),
      wobble: 0.5,
      turns: this._turn(it),
      bump: chop ? 1.24 : 1.13,
      flash: true,
      impact: chop ? 0.9 : 0.35,
    });
  }

  /** Cả bộ xoay cùng một chiều để các lá không cắt nhau trên đường bay */
  _turn(it) {
    if (it.order === 0 || !this.turnDir) this.turnDir = Math.random() < 0.5 ? 1 : -1;
    return this.turnDir;
  }

  _reveal(it, from, delayMs) {
    const t = this._target(it);
    const c = this._create(it, this._fromAnchor(from, t.s * 0.6, true, 6));
    this._fly(c, t, { delay: delayMs / 1000, duration: TIMING.reveal, ease: 'power2.out', arc: t.s * 0.8 });
  }

  /** Bốc bài: lá mới trên tay bay úp từ nọc, lật lên giữa đường. */
  _draw(it, from, delayMs) {
    const t = this._target(it);
    const c = this._create(it, this._fromAnchor(this.snap && this.snap.anchors[from] ? from : 'deck', t.s * 0.55, true, 8));
    if (delayMs) c.s = 0.0001; // chưa tới lượt bay: ẩn tại bộ bài
    this._fly(c, t, { delay: (delayMs || 0) / 1000, duration: TIMING.deal, ease: 'power2.out', arc: t.s * 1.3, wobble: 0.3, scaleEase: 'back.out(1.4)', scaleDuration: TIMING.dealScale });
  }

  /** Lá đổi vùng trên bàn (ăn bài: từ bài đánh về tay / ghế người ăn). */
  _toss(c, it, delayMs) {
    if (!c) { this._appear(it); return; }
    c.zone = it.zone;
    c.item = it;
    const t = this._target(it);
    this._fly(c, t, { delay: (delayMs || 0) / 1000, lift: 14, duration: TIMING.play, ease: 'power1.inOut', arc: Math.max(t.s, c.s) * 2.4, wobble: 0.4, turns: 1, bump: 1.15, flash: true });
  }

  /** Lá úp bay từ mốc này sang mốc kia rồi biến mất (bốc bài của đối thủ). */
  flight(from, to, delayMs) {
    const sn = this.snap;
    const a = sn && sn.anchors[to];
    if (!a) return;
    const st = this._fromAnchor(from, this.scene.sizeAt(46, 8), true, 8);
    const c = this._create({ key: 'FLY:' + this.uid++, card: null, zone: 'deck' }, st);
    this._retire(c);
    const p = this.scene.onTable(a.x, a.y, 16);
    const tl = this._fly(c, { x: p.x, y: p.y, z: p.z, rx: st.rx, ry: Math.PI, rz: (Math.random() - 0.5) * 0.8, s: st.s * 0.55 }, {
      delay: (delayMs || 0) / 1000, duration: TIMING.deal * 0.8, ease: 'power2.inOut', arc: st.s * 1.2,
    });
    tl.to(c, { s: 0.0001, duration: 0.12, ease: 'power2.in' }).add(() => this._free(c));
  }

  _appear(it) {
    const t = this._target(it);
    const c = this._create(it, { ...t, s: 0.0001 });
    this._tween(c, 'pos', { s: t.s, duration: 0.32, ease: 'back.out(1.6)' });
  }

  _move(c, it) {
    if (!c) return;
    c.zone = it.zone;
    c.item = it;
    const t = this._target(it);
    // đang bay theo quỹ đạo: tới nơi _settle() sẽ trượt nốt về chỗ mới. Đang trượt thường: đổi đích ngay.
    if (this._busyCard(c) && !c.tw.pos.sliding) return;
    const d = Math.abs(c.x - t.x) + Math.abs(c.y - t.y) + Math.abs(c.z - t.z) + Math.abs(c.s - t.s) * 2 + (Math.abs(c.rx - t.rx) + Math.abs(c.ry - t.ry) + Math.abs(c.rz - t.rz)) * 40;
    if (d < 0.5) return;
    this._slide(c, t, it.zone === 'hand' ? TIMING.handMove : TIMING.move);
  }

  /** Trượt thẳng tới đích (có thể đổi đích giữa chừng). */
  _slide(c, t, duration) {
    this._tween(c, 'pos', { ...t, duration, ease: 'power2.out' }).sliding = true;
  }

  /** Chuyển động vị trí vừa xong: nếu bố cục đã đổi trong lúc bay thì trượt nốt về đúng chỗ của lá DOM. */
  _settle(c) {
    if (this.cards.get(c.key) === c && c.item) this._move(c, c.item);
  }

  _clear(c, to, delayMs) {
    if (!c) return;
    this._retire(c);
    const a = (this.snap && this.snap.anchors[to]) || null;
    const dest = a ? this.scene.onTable(a.x, a.y, 14) : new Vector3(c.x, c.y, c.z);
    const tl = this._timeline(c, 'pos', { delay: delayMs / 1000, onComplete: () => this._free(c) });
    tl.to(c, { z: c.z + 60, rz: c.rz + (Math.random() - 0.5) * 0.8, duration: 0.16, ease: 'power2.out' })
      .to(c, { x: dest.x, y: dest.y, z: dest.z, s: c.s * 0.22, rz: c.rz + (Math.random() < 0.5 ? -1 : 1) * Math.PI * 1.5, duration: TIMING.clear, ease: 'power2.in' })
      .to(c, { s: 0.0001, duration: 0.08 });
  }

  _remove(c) {
    if (!c) return;
    this._retire(c);
    this._tween(c, 'pos', { s: 0.0001, z: c.z + 8, duration: TIMING.remove, ease: 'power2.in', onComplete: () => this._free(c) });
  }

  _gather(c) {
    if (!c) return;
    this._retire(c);
    const a = this.snap && this.snap.anchors.deck;
    const dest = a ? this.scene.onTable(a.x, a.y, 4) : new Vector3(c.x, c.y, c.z);
    const tl = this._timeline(c, 'pos', { delay: Math.random() * 0.12, onComplete: () => this._free(c) });
    tl.to(c, { x: dest.x, y: dest.y, z: dest.z, s: c.s * 0.3, ry: Math.PI, rx: -this.scene.table.tilt, duration: 0.42, ease: 'power2.in' })
      .to(c, { s: 0.0001, duration: 0.08 });
  }

  /** Bộ bài úp giữa bàn trong lúc chia: vơi dần rồi biến mất. */
  _deckStack() {
    const a = this.snap && this.snap.anchors.deck;
    if (!a) return;
    const total = Math.min(1.6, Math.max(0.6, this.snap.items.length * 0.05));
    for (let k = 0; k < 6; k++) {
      const p = this.scene.onTable(a.x, a.y, 2 + k * 1.6);
      const c = this._create({ key: 'DECK:' + this.uid++, card: null, zone: 'deck' }, {
        x: p.x + k * 0.6, y: p.y + k * 0.8, z: p.z, rx: -this.scene.table.tilt, ry: Math.PI, rz: (k % 2 ? 0.03 : -0.02), s: 0.0001,
      });
      this._retire(c);
      const w = this.scene.sizeAt(46, p.z);
      const tl = this._timeline(c, 'pos', { onComplete: () => this._free(c) });
      tl.to(c, { s: w, duration: 0.2, ease: 'power2.out', delay: k * 0.02 })
        .to(c, { s: 0.0001, z: c.z + 12, duration: 0.16, ease: 'power2.in' }, 0.15 + (total * (5 - k)) / 6);
    }
  }

  // ---------- Bay theo quỹ đạo cong ----------
  /**
   * Bay từ trạng thái hiện tại tới `to`: vị trí nội suy theo `ease`, độ cao (về phía camera) theo
   * hình cung sin, xoay 3D (lật mặt nếu cần), có thể nhấc lên trước và nảy nhẹ khi đáp.
   */
  _fly(c, to, o) {
    const tl = this._timeline(c, 'pos', { delay: o.delay || 0 });
    if (o.lift) tl.to(c, { z: c.z + o.lift, duration: TIMING.lift, ease: 'power2.out' });
    const from = {};
    const pr = { t: 0 };
    const wob = o.wobble ? (Math.random() - 0.5) * o.wobble : 0;
    const spinZ = (Math.random() - 0.5) * 0.5;
    const turn = (o.turns || 0) * Math.PI * 2; // số vòng xoay trọn: tới nơi vẫn đúng góc
    // lật mặt: ry đi đường ngắn nhất (π → 0 hoặc 0 → π)
    tl.add(() => {
      Object.assign(from, { x: c.x, y: c.y, z: c.z, rx: c.rx, ry: c.ry, rz: c.rz, s: c.s });
      if (Math.abs(from.ry - to.ry) > Math.PI) from.ry += from.ry > to.ry ? -Math.PI * 2 : Math.PI * 2;
    });
    tl.to(pr, {
      t: 1, duration: o.duration, ease: o.ease,
      onUpdate: () => {
        const t = pr.t;
        const hump = Math.sin(t * Math.PI);
        c.x = lerp(from.x, to.x, t);
        c.y = lerp(from.y, to.y, t);
        c.z = lerp(from.z, to.z, t) + hump * (o.arc || 0);
        c.rx = lerp(from.rx, to.rx, t) + hump * -0.32 * (o.arc ? 1 : 0);
        c.ry = lerp(from.ry, to.ry, t) + hump * wob;
        c.rz = lerp(from.rz, to.rz, t) + hump * spinZ - turn * (1 - t);
        if (!o.scaleEase) c.s = lerp(from.s, to.s, t);
      },
    });
    if (o.scaleEase) tl.fromTo(c, { s: c.s }, { s: to.s, duration: o.scaleDuration || o.duration, ease: o.scaleEase, immediateRender: false }, '<');
    if (o.impact) tl.add(() => this._impact(c, o.impact));
    if (o.bump) {
      // dội lên khỏi mặt bàn rồi đáp lại
      tl.to(c, { s: to.s * o.bump, z: to.z + to.s * (o.bump - 1) * 2, duration: TIMING.land * 0.35, ease: 'power2.out' })
        .to(c, { s: to.s, z: to.z, duration: TIMING.land * 0.65, ease: 'bounce.out' });
    }
    if (o.flash) tl.fromTo(c, { glow: 1 }, { glow: () => this._fx(c.item || {}).glow, duration: 0.8, ease: 'power2.out' }, '<');
    return tl;
  }

  // ---------- Vị trí đích từ ảnh chụp DOM ----------
  _target(it) {
    const sc = this.scene;
    const face = !!it.card;
    if (it.zone === 'hand') {
      const hover = this.hoverKey === it.key;
      const z = it.order * 3 + (it.selected ? 12 : 0) + (hover ? 22 : 0);
      const p = sc.flat(it.x, it.y - (hover ? 11 : 0), z);
      return { x: p.x, y: p.y, z: p.z, rx: hover ? 0.16 : 0, ry: 0, rz: -rad(it.rot), s: sc.sizeAt(it.w, z) };
    }
    const lift = (LIFT[it.zone] || 3) + it.order * (it.zone === 'stock' ? 1.6 : 2.5);
    const p = sc.onTable(it.x, it.y, lift);
    return { x: p.x, y: p.y, z: p.z, rx: -sc.table.tilt, ry: face ? 0 : Math.PI, rz: (face ? -1 : 1) * rad(it.rot), s: sc.sizeAt(it.w, p.z) };
  }

  _fx(it) {
    const s = this.snap || {};
    const playable = it.zone === 'hand' && s.myTurn && s.hasPlay && !it.unplayable && !it.selected;
    return {
      glow: it.selected ? 1 : it.highlight ? 0.9 : playable ? 0.4 : 0,
      pulse: it.highlight || playable ? 1 : 0,
      bob: it.highlight ? 1 : playable ? 0.5 : 0,
      dim: it.unplayable ? 0.5 : 0,
    };
  }

  /** Trạng thái xuất phát tại một mốc (bộ bài / ghế) — lá úp nằm trên mặt bàn. */
  _fromAnchor(anchor, s, faceDown, lift) {
    const sc = this.scene;
    const a = (anchor && this.snap && this.snap.anchors[anchor]) || (this.snap && this.snap.anchors.deck) || { x: sc.W / 2, y: sc.H / 3 };
    const p = sc.onTable(a.x, a.y, lift || 4);
    return { x: p.x, y: p.y, z: p.z, rx: -sc.table.tilt, ry: faceDown ? Math.PI : 0, rz: 0, s };
  }

  // ---------- Quản lý lá / timeline ----------
  _create(it, st) {
    const c = {
      key: it.key, card: it.card, zone: it.zone, item: it, atlas: it.card ? atlasIndex(it.card) : BACK, tint: it.tint || null, eaten: !!it.eaten,
      x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, glow: 0, bob: 0, dim: 0, pulse: 0, idx: -1, tw: {},
      ...st,
    };
    if (!this.scene.cards.alloc(c)) return c; // quá nhiều lá (không xảy ra với 52 lá) → bỏ qua vẽ
    if (it.zone !== 'deck') this.cards.set(it.key, c);
    return c;
  }

  _retire(c) {
    if (this.cards.get(c.key) === c) this.cards.delete(c.key);
    c.retiredAs = this.uid++;
    this.retired.add(c);
  }

  _free(c) {
    for (const k in c.tw) if (c.tw[k]) c.tw[k].kill();
    this.retired.delete(c);
    if (this.cards.get(c.key) === c) this.cards.delete(c.key);
    this.scene.cards.free(c);
    this.scene.requestRender();
  }

  _busyCard(c) { return !!(c.tw.pos && this.active.has(c.tw.pos)); }

  /** Một kênh tween cho mỗi lá ('pos' = vị trí/xoay/cỡ, 'fx' = hiệu ứng): tween mới thay tween cũ. */
  _tween(c, ch, vars) {
    if (c.tw[ch]) c.tw[ch].kill();
    const tw = this.gsap.to(c, vars);
    c.tw[ch] = tw;
    return this._track(tw, ch === 'pos' ? c : null);
  }

  _timeline(c, ch, vars = {}) {
    if (c.tw[ch]) c.tw[ch].kill();
    const tl = this.gsap.timeline(vars);
    c.tw[ch] = tl;
    return this._track(tl, ch === 'pos' ? c : null);
  }

  _track(tw, card) {
    this.active.add(tw);
    const done = () => { this.active.delete(tw); this.scene.requestRender(); };
    const prevDone = tw.eventCallback('onComplete');
    tw.eventCallback('onComplete', () => { if (prevDone) prevDone(); done(); if (card && card.tw.pos === tw) this._settle(card); });
    tw.eventCallback('onInterrupt', done);
    this.scene.start();
    return tw;
  }

  _frame(animating) {
    if (!animating && !this.scene.cards.dirty) return;
    const inst = this.scene.cards;
    for (const c of this.cards.values()) inst.write(c);
    for (const c of this.retired) inst.write(c);
  }

  /** Lá nào đang ở đâu (dùng cho test trên trình duyệt). */
  debug() {
    return {
      cards: this.cards.size, retired: this.retired.size, instances: this.scene.cards.count, active: this.active.size,
      tier: this.scene.tierIdx,
      list: [...this.cards.values()].map((c) => ({ key: c.key, zone: c.zone, x: Math.round(c.x), y: Math.round(c.y), z: Math.round(c.z), s: Math.round(c.s), idx: c.idx })),
      gpu: (() => { // dữ liệu đang nằm trên GPU cho từng ô instance (để soát lệch)
        const inst = this.scene.cards;
        const r = (a, i, n) => Array.from(a.array.slice(i * n, i * n + n), (v) => Math.round(v * 100) / 100);
        return Array.from({ length: inst.count }, (_, i) => ({ i, atlas: inst.atlasAttr.array[i], fx: r(inst.fxAttr, i, 4), tint: r(inst.tintAttr, i, 4), m: r(inst.mesh.instanceMatrix, i, 16).filter((_, k) => k >= 12 && k < 15) }));
      })(),
    };
  }

  clearAll() {
    for (const c of [...this.cards.values(), ...this.retired]) this._free(c);
    this.cards.clear();
    this.retired.clear();
  }
}
