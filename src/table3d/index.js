// Bàn chơi 3D (Three.js + GSAP) cho Tiến Lên / Sâm Lốc — điểm vào của gói js/table3d-engine.js.
// Gói này chỉ được tải khi bật "Bàn 3D" (public/js/table3d.js lo việc tải, bật/tắt, dự phòng DOM).
import { gsap } from 'gsap/gsap-core.js';
import { TableScene, TIERS } from './table-scene.js';
import { CardAnimationController } from './animator.js';
import { readSnapshot } from './dom-snapshot.js';
import { DiceRoller } from './dice.js';
import { CharStage } from './chars.js';

/**
 * @param host     phần tử chứa canvas (phủ lên #game-root)
 * @param opts     { tier: 0..2, slow: hệ số chậm (ông bà), onSlow(reason) }
 */
function create(host, opts = {}) {
  const scene = new TableScene(host, { tier: opts.tier || 0, onSlow: opts.onSlow });
  scene.useTicker(gsap);
  const anim = new CardAnimationController(scene, gsap);
  // lá đập xuống bàn → sóng + tia lửa của lớp hiệu ứng chung, đúng chỗ lá trên màn hình
  anim.onImpact = (it, power) => {
    if (!window.FX || !window.FX.impact) return;
    const r = host.getBoundingClientRect();
    window.FX.impact({ left: r.left + it.x - it.w / 2, top: r.top + it.y - it.w * 0.7, width: it.w, height: it.w * 1.4 }, power, { red: power > 0.7 });
  };
  gsap.globalTimeline.timeScale(opts.slow ? 1 / opts.slow : 1);
  // Phông chữ (Playfair Display) tải xong sau → vẽ lại atlas cho chữ trên lá đẹp như bản DOM
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load('800 40px "Playfair Display"'), document.fonts.load('40px "Playfair Display"')])
      .then(() => scene.redrawAtlas()).catch(() => {});
  }
  return {
    /** Đọc DOM trong root và chuyển động tới bố cục mới. Trả về false nếu root không phải bàn bài. */
    sync(root, hints) {
      const snap = readSnapshot(root);
      if (!snap) return false;
      const big = document.documentElement.classList.contains('big-mode');
      if (big !== scene.big) { scene.big = big; scene.redrawAtlas(); }
      anim.sync(snap, hints || {});
      scene.repaint();
      return true;
    },
    hover(key) { anim.hover(key); },
    fx(name, arg) {
      if (name === 'win') anim.win(arg);
      else if (name === 'chop') anim.chop();
      else if (name === 'lose') anim.lose(arg);
      else if (name === 'fly' && arg) anim.flight(arg.from, arg.to, arg.delay);
    },
    setSlow(f) { gsap.globalTimeline.timeScale(f ? 1 / f : 1); },
    /** Xoá hết lá (rời bàn) — giữ renderer để mở lại nhanh. */
    clear() { anim.clearAll(); scene.ambient = false; scene.requestRender(); },
    tier() { return TIERS[scene.tierIdx].name; },
    /** Hạ một bậc chất lượng ngay (dùng khi thử trên máy yếu). */
    degrade() { const ok = scene.degrade(); scene.requestRender(); return ok; },
    debug() { return anim.debug(); },
    destroy() { anim.clearAll(); scene.dispose(); },
  };
}

/** Bộ đổ xúc xắc 3D (dùng chung cho mọi game có xúc xắc). */
function createDice(opts = {}) {
  return new DiceRoller(gsap, { dpr: opts.lite ? 1.25 : 1.75, shadows: !opts.lite, onLost: opts.onLost });
}

/** Nhân vật 3D trên cả trang (ghế ngồi, phòng chờ, quân cờ, khung tạo nhân vật…). */
function createChars(opts) { return new CharStage(opts); }

window.Table3DEngine = { create, createDice, createChars, version: 3 };
