// Người ngồi quanh bàn được vẽ trực tiếp (chars-live.js); phần còn lại (phòng chờ, quân cờ, máy yếu) dùng cách dưới đây.
// "Phim trường" nhân vật 3D: tìm các ô nhân vật (.c3d) trên trang, dựng mô hình bằng MỘT renderer ẩn,
// quay sẵn từng màn diễn thành dải khung hình (sprite sheet) rồi phát lại bằng canvas 2D.
// Nhờ vậy khi đang chơi không phải dựng 3D liên tục cho 4–6 nhân vật; điện thoại chỉ việc chép ảnh nhỏ.
// Riêng khung "Tạo nhân vật" vẽ trực tiếp để vuốt xoay được.
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, PMREMGenerator, PCFShadowMap, NeutralToneMapping } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Character, ONCE } from './char-model.js';
import { parseHuman } from './human.js';
import { Live, Governor, MAX_SLOTS } from './chars-live.js';

/** Màn diễn: số khung hình, thời lượng một vòng (ms) */
export const CLIPS = {
  idle: { n: 30, ms: 4600 }, happy: { n: 26, ms: 1700, in: 7 }, sad: { n: 18, ms: 3400, in: 7 }, smug: { n: 16, ms: 3400, in: 7 }, nervous: { n: 18, ms: 1000, in: 6 }, thinking: { n: 20, ms: 3600, in: 7 },
  play: { n: 20, ms: 950, once: true }, put: { n: 18, ms: 900, once: true }, roll: { n: 26, ms: 1250, once: true }, pass: { n: 20, ms: 1500, once: true }, fidget: { n: 22, ms: 2800, once: true }, talk: { n: 24, ms: 2200, once: true },
  lookL: { n: 16, ms: 2300, once: true }, lookR: { n: 16, ms: 2300, once: true },
};
const IN_MS = 300; const OUT_MS = 260; // đoạn vào / ra của màn cảm xúc
const DEED = { tienlen: ['play', 'pass'], samloc: ['play', 'pass'], phom: ['play', 'put'], poker: ['put', 'pass'], xidach: ['put', 'pass'], cangua: ['roll'], typhu: ['roll'], oanquan: ['put'] };
/** Màn diễn quay sẵn lúc rảnh, tuỳ game, để tới lúc cần là có ngay */
const warmList = () => { const d = DEED[document.body.dataset.game] || []; return LOW ? ['thinking', ...d] : ['thinking', ...d, 'happy', 'sad', 'lookL', 'lookR', 'talk', 'fidget', 'smug']; };
const LOW = typeof navigator !== 'undefined' && navigator.deviceMemory && navigator.deviceMemory <= 4;
const SHEET_MAX = LOW ? 8e6 : 14e6;    // byte tối đa cho một dải
const TOTAL_MAX = LOW ? 80e6 : typeof navigator !== 'undefined' && navigator.deviceMemory >= 8 ? 220e6 : 140e6;  // tổng bộ nhớ dải khung hình
const FOV = 20;
const TAN = Math.tan((FOV / 2) * Math.PI / 180);
/**
 * Khung nhìn. ar: cao/rộng của ô; unit: số đơn vị thế giới trên chiều rộng ô; cy: độ cao tâm Ô (tâm đầu = 0, chân = -6.6);
 * l, t, r, b: phần canvas thò ra ngoài ô (tính theo bề rộng / cao ô) để mũ, tay giơ lên không bị cắt.
 */
const VIEW = {
  bust: { ar: 1, unit: 1.95, cy: -0.2, l: 0.12, r: 0.12, t: 0.42, b: 0, disc: true },                       // ảnh chân dung khung tròn (danh sách, hồ sơ)
  half: { ar: 1.12, unit: 2.08, cy: -0.46, l: 0.24, r: 0.24, t: 0.26, b: 0, fade: 0.08, wide: { l: 0.36, r: 0.36, t: 0.38 } }, // nửa người sau bàn
  three: { ar: 198 / 112, unit: 3.05, cy: -1.62, l: 0.12, r: 0.12, t: 0.14, b: 0, fade: 0.07 },              // tới gối: nhà cái, khung tạo hình
  full: { ar: 198 / 112, unit: 4.5, cy: -2.95, l: 0.1, r: 0.1, t: 0.1, b: 0.03 },                             // cả người: phòng chờ
  pawn: { ar: 198 / 112, unit: 4.7, cy: -2.75, l: 0.1, r: 0.1, t: 0.1, b: 0.03, chibi: 1.75 },                // quân cờ: đầu to cho dễ nhận
};
const viewOf = (kind, emo) => { const V = VIEW[kind]; return V.wide && !['idle', 'thinking', 'sad', 'nervous', 'lookL', 'lookR'].includes(emo) ? { ...V, ...V.wide } : V; };
/** Nơi nhân vật cử động; chỗ khác (danh sách, bảng điểm, ô chọn đồ) là ảnh 3D tĩnh. */
const ANIM = '.seat-av, .pill-av, .cn-av, .dock-av, .base-av, .lu-fig, .profile-avatar, .pawn, .bc-dealer, .xd-dfig, .tl-me-av, .pk-me-av';

const HALF = '.seat-av, .pill-av, .cn-av, .oq-hud, .tl-me-av, .pk-me-av'; // trong ván: nửa người, không khung tròn
const BLEND = { idle: 1, sad: 1, smug: 1, thinking: 1, pass: 1, fidget: 1, talk: 1, lookL: 1, lookR: 1 }; // màn diễn chậm: hoà hai khung liền nhau cho mượt

/** Số khung hình thật sự quay: vừa đủ mượt, không quá trần bộ nhớ. */
export function frameCount(n, bytes, max = SHEET_MAX) { return Math.max(12, Math.min(n, Math.floor(max / bytes))); }

/** Ánh sáng phim trường: đèn chính ấm phía trước-trái, đèn viền sau, môi trường dịu. */
export function setupLook(r, sc) {
  r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1;
  const pm = new PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.42; pm.dispose();
  sc.add(new HemisphereLight(0xfff4ea, 0x8a6a72, 0.62));
  const key = new DirectionalLight(0xfff0e2, 1.6); key.position.set(-3.2, 4.6, 7.5); key.castShadow = true; key.shadow.mapSize.set(640, 640); key.shadow.bias = -0.001; key.shadow.normalBias = 0.045; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -7, near: 1, far: 22 }); sc.add(key);
  sc.userData.key = key;
  const rim = new DirectionalLight(0xffc89a, 1.9); rim.position.set(4, 2.8, -4); sc.add(rim);
  const rim2 = new DirectionalLight(0xa9caff, 0.8); rim2.position.set(-4, 1.5, -3.5); sc.add(rim2);
}

/** Thời điểm t (0..1) rơi vào khung thứ mấy (có phần lẻ), khi các khung không cách đều nhau. */
export function frameAt(at, t) { let i = at.length - 1; while (i > 0 && at[i] > t) i--; const b = i + 1 < at.length ? at[i + 1] : 1; return i + Math.min(0.999, (t - at[i]) / ((b - at[i]) || 1)); }

export class CharStage {
  constructor(o) {
    this.o = o;
    this.A = o.Avatar;
    const r = this.renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'default' });
    r.setPixelRatio(1);
    r.setClearColor(0, 0);
    r.autoClear = false;
    r.domElement.addEventListener('webglcontextlost', () => { this.stop(); if (o.onLost) o.onLost(); });
    this.gw = 0; this.gh = 0;
    const sc = this.scene = new Scene(); setupLook(r, sc);
    this.turn = new Group(); sc.add(this.turn);
    this.cam = new PerspectiveCamera(FOV, 1, 0.5, 60);
    this.chars = new Map();   // mã nhân vật → Character
    this.sheets = new Map();
    this.jobs = [];
    this.on = new Map();      // phần tử → trạng thái
    this.live = document.getElementsByClassName('c3d');
    this.raf = 0; this.gap = 0; this.nextBake = 0; this.gone = new Set(); this.sumDt = 0; this.cntDt = 0; this.ema = 16; this.last = 0; this.calm = false;
    this._tick = this._tick.bind(this);
    // dựng trực tiếp (chars-live.js); C3D_LIVE = 0/1 để ép khi thử
    this.lv = window.C3D_LIVE !== 0 && !/[?&]nv=quay\b/.test(location.search); this.gov = new Governor(LOW || matchMedia('(pointer: coarse)').matches ? 1 : 0); this.slots = []; this.maxSlots = MAX_SLOTS; this.nextSlot = this.shots = 0; this.setupLook = setupLook; this.clips = CLIPS; this.viewOf = viewOf;
    this.make = []; this.gid = this.scanNo = this.quiet = this.js = this.wt = this.wn = 0;
    this.io = new IntersectionObserver((es) => { for (const e of es) { const st = this.on.get(e.target); if (st) st.away = !e.isIntersecting; } this.wake(); }, { rootMargin: '60px' });
    fetch(o.model || 'models/human.bin').then((x) => { if (!x.ok) throw new Error('HTTP ' + x.status); return x.arrayBuffer(); }).then((b) => { this.H = parseHuman(b); this.wake(); }).catch((e) => { if (!this.dead) { console.warn('Không tải được lưới nhân vật:', e); if (o.onLost) o.onLost(); } });
    this.mo = new MutationObserver((ms) => { for (const m of ms) if (m.type === 'attributes') this._swap(m.target); this.scan(); });
    this.mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-av3'] });
    this.scan();
  }

  stop() {
    this.mo.disconnect(); this.io.disconnect();
    cancelAnimationFrame(this.raf); this.raf = 0; this.dead = true;
    for (const s of this.sheets.values()) s.canvas.width = 0;
    for (const c of this.chars.values()) c.dispose();
    this.on.clear(); this.sheets.clear(); this.chars.clear(); this.jobs = [];
    for (const p of this.slots) p.dispose(); this.slots = [];
    this.renderer.dispose();
  }

  // ---------- Theo dõi trang ----------
  scan() {
    if (this.dead) return;
    let fresh = false; this.scanNo++;
    for (let i = 0; i < this.live.length; i++) { const el = this.live[i]; if (!this.on.has(el)) { this._mount(el); fresh = true; } }
    if (fresh) this.wake();
  }

  wake() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this._tick); }

  /** Ô vẫn ở nguyên chỗ, chỉ đổi cảm xúc: giữ canvas đang hiện, đổi màn diễn trên chính nó */
  _swap(el) {
    const st = this.on.get(el); const inf = st && this.A.info(el.dataset.av3); if (!inf || inf === st.inf) return;
    if (!st.inf || inf.id !== st.inf.id || !st.L) { this.on.delete(el); this._mount(el, st.inf && inf.id === st.inf.id && st.cv ? st : null); this.wake(); return; }
    const was = st.emo; st.inf = inf; st.emo = inf.emotion || 'idle'; st.t0 = performance.now();
    if (st.kind !== 'half' && st.kind !== 'three' && ONCE.includes(st.emo)) st.emo = 'idle';
    if (st.L.emo !== st.emo) { if ([...this.on.values()].some((o) => o !== st && o.L === st.L)) st.L = { ...st.L, gid: 0 }; this._go(st.L, st.emo, st.t0); }
    if (st.kind === 'half' && st.emo === 'thinking' && was !== 'thinking') this.upNow = { st, at: st.t0 + 350 };
    if (inf.emotion && this.o.onEmote) this.o.onEmote(el, inf.emotion);
    this.wake();
  }

  _mount(el, prev) {
    const inf = this.A.info(el.dataset.av3);
    const st = { el, inf, emo: (inf && inf.emotion) || 'idle', t0: performance.now(), frame: '', sheet: null, cv: null };
    // cùng nhân vật vừa đứng đúng chỗ này (trang vẽ lại, đổi cảm xúc): nối tiếp cử động, không bắt đầu lại từ đầu
    let old = prev || null; if (prev && !prev.liveView) { st.cv = prev.cv; st.g = prev.g; st.noLive = prev.noLive; }
    if (inf && !old) for (const o of this.on.values()) if (!o.el.isConnected && o.cv && o.inf.id === inf.id && !o.liveView && !!o.inf.full === !!inf.full) old = o;
    this.on.set(el, st);
    if (!inf) return;
    st.anim = !!el.closest(ANIM);
    st.liveView = !!el.closest('.ae-preview');
    st.kind = !inf.full ? (el.closest(HALF) ? 'half' : 'bust') : el.closest('.pawn') ? 'pawn' : st.liveView || el.closest('.bc-dealer, .xd-dfig') ? 'three' : 'full';
    if (st.kind !== 'half' && !(this.lv && st.kind === 'three') && ONCE.includes(st.emo)) st.emo = 'idle'; // động tác tay chỉ dành cho người ngồi quanh bàn
    st.fid = st.t0 + 7000 + Math.random() * 16000;
    if (old && (old.kind !== st.kind || !st.anim)) old = null;
    if (this._isLive(st)) this._liveMount(st);
    else if (st.liveView || !this._ready(st, old)) {
      if (st.liveView && this.lastLive) { el.appendChild(this.lastLive); st.ghost = this.lastLive; this.lastLive = null; } else if (!st.cv) el.replaceChildren(this.A.node(el.dataset.av3)); // hình phẳng giữ chỗ
    }
    if (st.kind === 'half' && st.emo === 'thinking' && !(old && old.emo === 'thinking')) this.upNow = { st, at: st.t0 + 350 }; // có người mới tới lượt
    if (inf.emotion && this.o.onEmote) this.o.onEmote(el, inf.emotion);
  }

  /** Có người khác ngồi lệch về phía dir (-1 trái, 1 phải) của ô này không */
  _beside(st, dir) {
    const x = st.el.getBoundingClientRect().left;
    for (const o of this.on.values()) if (o !== st && o.kind === 'half' && o.vis && (o.el.getBoundingClientRect().left - x) * dir >= 40) return true;
    return false;
  }

  /** Người mới tới lượt: vài người đang rảnh quanh bàn liếc sang phía họ */
  _glance(now) {
    const { st } = this.upNow; this.upNow = null; if (this.calm || !st.el.isConnected) return;
    const x = st.el.getBoundingClientRect().left;
    for (const o of this.on.values()) {
      if (o === st || o.kind !== 'half' || !o.vis || !(o.cur || o.L) || o.emo !== 'idle' || (o.L ? o.L.emo : o.cur.s.emo) !== 'idle' || Math.random() < 0.3) continue;
      const d = x - o.el.getBoundingClientRect().left; if (Math.abs(d) < 40) continue;
      if (o.L) { o.L.look = { emo: d < 0 ? 'lookL' : 'lookR', at: now + Math.random() * 500 }; continue; }
      const s = this._sheet(o, d < 0 ? 'lookL' : 'lookR', true); if (s && s.done >= s.tot) o.look = { s, at: now + Math.random() * 500 };
    }
  }

  /** Dải khung hình của một màn diễn cho ô này (chưa có thì tạo việc quay). peek: chỉ xem, không tạo. */
  _sheet(st, emo, peek) {
    if (!st.w) st.w = st.el.offsetWidth;
    const w = st.w; if (!w) return null; // đang ẩn
    const V = viewOf(st.kind, emo);
    const dpr = Math.min(window.devicePixelRatio || 1, LOW || w > 130 ? 2 : 3); // đúng từng điểm ảnh của màn hình: phóng to/thu nhỏ là nhoè
    const px = Math.max(24, Math.round(w * dpr));
    const fw = Math.round(px * (1 + V.l + V.r)); const fh = Math.round(px * V.ar * (1 + V.t + V.b));
    const inf = st.inf;
    const base = [inf.id, st.kind, px, inf.ring || '', inf.noBg ? 1 : 0, st.anim ? 'a' : 's'].join('|'); const id = base + '|' + emo;
    let s = this.sheets.get(id);
    if (!s && !peek) {
      const clip = CLIPS[emo] || CLIPS.idle;
      const ni = st.anim && clip.in ? (LOW ? 5 : clip.in) : 0; // khung chuyển từ đứng chơi sang màn này
      const n = st.anim ? frameCount(clip.n, fw * fh * 4) : 1; const tot = n + ni;
      const cols = Math.min(tot, Math.max(1, Math.floor(4096 / fw)), Math.ceil(Math.sqrt(tot * fh / fw)));
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1; // chỉ cấp bộ nhớ khi thật sự quay
      s = { id, base, inf, kind: st.kind, emo, px, fw, fh, n, ni, tot, cols, ms: clip.ms, once: !!clip.once, canvas, g: canvas.getContext('2d'), done: 0, bytes: 0, est: cols * fw * Math.ceil(tot / cols) * fh * 4, seen: true };
      this.sheets.set(id, s);
      this.jobs.push(s);
    }
    return s;
  }

  /** Bắt đầu phát khi đã có hình. old: ô cũ của cùng nhân vật để nối cử động. */
  _ready(st, old) {
    const s = st.sheet || (st.sheet = this._sheet(st, st.emo)); if (!s) return false;
    const now = s.used = performance.now(); if (old) st.old = old; old = st.old;
    const full = s.done >= s.tot;
    if (old && old.cur && old.cur.s === s && !s.once) { st.cur = old.cur; st.fid = old.fid; st.look = old.look; st.old = null; this._paint(st, now); return true; } // cùng màn diễn: chạy tiếp
    const urgent = s.ni && s.emo !== 'thinking' && s.done; // vui, buồn...: có hình đầu tiên là đổi dáng ngay, cử động tiếp khi quay xong
    if (old && !full && old.cur && !urgent) { // màn mới chưa quay xong: giữ màn cũ (hoặc đứng chơi) cho tới khi xong
      if (!st.cur) { const idle = this._sheet(st, 'idle', true); st.cur = !old.cur.s.once || !idle || idle.done < idle.tot ? old.cur : { s: idle, t0: now, seg: 'loop' }; }
      if (st.cur.s.emo !== st.emo) { this._paint(st, now); return false; }
    }
    if (!s.done) return false;
    if (st.cur && st.cur.s === s) return true;
    const from = st.cur && st.cv ? st : old && old.cv && old.cur ? old : null; st.old = null;
    if (from && (full || urgent)) {
      const c = from.cur; const F = c.s;
      if (st.emo === 'idle' && F.ni && F.done >= F.tot && c.seg !== 'out') { st.cur = { s: F, t0: now, seg: 'out', next: s }; if (c.seg !== 'in') this._ghost(st, from, now, 110); } else { st.cur = { s, t0: now, seg: s.ni && full ? 'in' : 'loop' }; this._ghost(st, from, now, 130); }
    } else st.cur = { s, t0: s.emo === 'idle' ? now - this._phase(st) * s.ms : now, seg: 'loop' };
    this._paint(st, now);
    return true;
  }

  /** Giữ lại hình cuối của màn cũ, mờ dần trong lúc màn mới bắt đầu */
  _ghost(st, from, now, ms) {
    const cv = document.createElement('canvas'); cv.width = from.cv.width; cv.height = from.cv.height; cv.getContext('2d').drawImage(from.cv, 0, 0);
    st.gh = { cv, V: from.view, t0: now, ms };
  }

  /** Khung hình (có phần lẻ) của ô tại thời điểm now; tự chuyển đoạn vào → lặp → ra → đứng chơi */
  _frame(st, now) {
    let c = st.cur; let e = now - c.t0;
    if (c.seg === 'in') { if (e < IN_MS) return { s: c.s, a: c.s.n + e / IN_MS * c.s.ni }; c.seg = 'loop'; c.t0 += IN_MS; e = now - c.t0; }
    if (c.seg === 'out') { if (e < OUT_MS) return { s: c.s, a: c.s.n + (1 - e / OUT_MS) * (c.s.ni - 0.01) }; c = st.cur = { s: c.next, t0: c.t0 + OUT_MS, seg: 'loop' }; e = now - c.t0; }
    const s = c.s; if (s.n === 1) return { s, a: 0 }; if (s.done < s.tot) { if (s.emo !== 'idle') c.t0 = now; return { s, a: 0 }; }
    if (s.once && e >= s.ms) { // làm xong một lần → về đứng chơi (đầu vòng: đúng tư thế kết thúc)
      const idle = this._sheet(st, 'idle'); if (!idle || idle.done < idle.tot) { if (idle) idle.used = now; return { s, a: s.n - 0.01 }; }
      st.cur = { s: idle, t0: now, seg: 'loop' }; st.fid = now + 9000 + Math.random() * 18000; return { s: idle, a: 0 };
    }
    if (st.look && now > st.look.at) {
      const l = st.look.s; st.look = null;
      if (s.emo === 'idle' && st.emo === 'idle' && st.cv && this.sheets.has(l.id)) { l.used = now; this._ghost(st, st, now, 160); st.cur = { s: l, t0: now, seg: 'loop' }; return { s: l, a: 0 }; }
    }
    if (s.emo === 'idle' && st.emo === 'idle' && now > st.fid && !this.calm) { // rảnh lâu: đúng lúc về đầu vòng thì gãi đầu, ngáp, đẩy kính...
      const lap = Math.floor(e / s.ms); if (c.lap !== undefined && lap > c.lap) { const f = this._sheet(st, 'fidget', true); c.lap = lap; if (f && f.done >= f.tot) { f.used = now; st.cur = { s: f, t0: now, seg: 'loop' }; return { s: f, a: 0 }; } st.fid = now + 5000; } c.lap = lap;
    } else if (s.emo === 'idle') c.lap = Math.floor(e / s.ms);
    return { s, a: frameAt(s.at, s.once ? Math.min(0.999, e / s.ms) : (e / s.ms) % 1) };
  }

  /** Vẽ hình hiện tại của ô. Màn chậm thì hoà khung sau đè lên khung trước theo phần lẻ. */
  _paint(st, now) {
    const { s, a: f } = this._frame(st, now); s.used = now;
    if (!st.cv) { st.cv = document.createElement('canvas'); st.g = st.cv.getContext('2d'); st.el.replaceChildren(st.cv); }
    if (st.shown !== s.id) { st.shown = s.id; st.view = viewOf(s.kind, s.emo); st.px = s.px; if (st.cv.width !== s.fw || st.cv.height !== s.fh) { st.cv.width = s.fw; st.cv.height = s.fh; } this._place(st.cv, s.kind, s.emo); st.frame = ''; }
    const a = Math.min(s.tot - 1, Math.floor(f)); const mix = (BLEND[s.emo] || a >= s.n) && s.done >= s.tot && s.n > 1 ? Math.round((f - Math.floor(f)) * 4) / 4 : 0;
    const gh = st.gh; const ga = gh ? 1 - (now - gh.t0) / gh.ms : 0; if (gh && ga <= 0) { st.gh = null; st.frame = ''; }
    const key = `${a}:${mix}`; if (key === st.frame && !st.gh) return;
    st.frame = key;
    const g = st.g; const put = (i) => g.drawImage(s.canvas, (i % s.cols) * s.fw, Math.floor(i / s.cols) * s.fh, s.fw, s.fh, 0, 0, s.fw, s.fh);
    g.clearRect(0, 0, s.fw, s.fh); put(a);
    if (mix) { g.globalAlpha = mix; put(a >= s.n - 1 && (a === s.tot - 1 || a === s.n - 1) ? (s.once ? a : 0) : a + 1); g.globalAlpha = 1; }
    if (st.gh) { const V = st.view; const W = gh.V; const ar = V.ar; g.globalAlpha = Math.min(1, ga); g.drawImage(gh.cv, (V.l - W.l) * s.px, (V.t - W.t) * s.px * ar); g.globalAlpha = 1; }
  }

  _place(cv, kind, emo) {
    const V = viewOf(kind, emo);
    cv.className = 'c3d-cv';
    cv.style.cssText = `left:${-V.l * 100}%;top:${-V.t * 100}%;width:${(1 + V.l + V.r) * 100}%;height:${(1 + V.t + V.b) * 100}%`;
  }

  /** Bỏ một dải khung hình; ô (đang ẩn) nào dùng nó sẽ xin quay lại khi hiện ra */
  _drop(x) {
    x.canvas.width = 0; this.sheets.delete(x.id); this.jobs = this.jobs.filter((j) => j !== x);
    for (const st of this.on.values()) if (st.sheet === x || (st.cur && (st.cur.s === x || st.cur.next === x))) { st.sheet = st.cur = st.old = null; st.shown = st.frame = ''; st.still = false; }
  }

  _evict() {
    let sum = 0;
    for (const s of this.sheets.values()) sum += s.bytes;
    if (sum < TOTAL_MAX) return;
    const busy = new Set([...this.on.values()].flatMap((x) => [x.sheet, x.cur && x.cur.s, x.cur && x.cur.next]));
    for (const s of [...this.sheets.values()].sort((a, b) => (a.used || 0) - (b.used || 0))) {
      if (sum < TOTAL_MAX * 0.7) break;
      if (busy.has(s) || !s.used || !s.bytes) continue;
      this.gone.add(s.id);
      sum -= s.bytes; s.canvas.width = 0; this.sheets.delete(s.id);
      this.jobs = this.jobs.filter((j) => j !== s);
    }
  }

  // ---------- Vòng lặp ----------
  _tick(now) {
    this.raf = 0;
    if (this.dead) return;
    const dt = Math.min(200, now - (this.last || now)); this.last = now;
    if (dt) this.ema += (dt - this.ema) * 0.02;
    if (dt) { this.sumDt += dt; this.cntDt++; }
    if (this.ema > 34 && !this.jobs.length) this.calm = true; else if (this.ema < 22) this.calm = false; // máy đuối: người đứng chơi cử động thưa nhịp hơn
    let again = false; const items = [];
    // nửa giây một lần: ô nào đang ẩn (màn hình khác) thì thôi cử động, thôi quay phim
    const look = now - (this.lookAt || 0) > 500;
    if (look) { this.lookAt = now; for (const s of this.sheets.values()) s.seen = false; this.bases = new Set(); }
    for (const [el, st] of this.on) {
      if (!el.isConnected) { this._unmount(st); this.io.unobserve(el); this.on.delete(el); continue; }
      if (!st.inf) continue;
      if (look || st.vis === undefined) { const w = el.offsetWidth; st.vis = w > 0; if (st.L && w) st.w = w; }
      if (look && st.vis && st.sheet) this.bases.add(st.sheet.base);
      if (!st.vis) { st.wait = true; if (st.slot) this._free(st); continue; }
      st.wait = false;
      if (st.liveView) { this._liveFrame(st, now); again = true; continue; }
      if (this._isLive(st)) { if (!st.L) this._liveMount(st); if (!st.away) { items.push(st); again = true; } continue; }
      if (!st.cur || (st.sheet !== st.cur.s && st.old)) { again = true; if (!this._ready(st) && st.cur && st.cv) this._paint(st, now); continue; }
      if (!st.anim) { if (st.cur.s.done && !st.still) { st.still = true; this._paint(st, now); } continue; }
      again = true;
      if (this.calm && st.cur.s.emo === 'idle' && !st.gh && now - (st.pt || 0) < 110) continue; // thưa nhịp, không đứng hình
      st.pt = now;
      this._paint(st, now);
    }
    if (this.make.length) { this._making(); again = true; }
    if (items.length) this._liveTick(items, now, dt);
    if (this.upNow && performance.now() > this.upNow.at) this._glance(performance.now());
    if (look) { for (const s of this.sheets.values()) s.seen = this.bases.has(s.base); this._warm(); }
    this._bake();
    if (this.jobs.some((j) => j.seen)) again = true;
    if (again) this.wake();
    else if ([...this.on.values()].some((x) => x.wait)) { clearTimeout(this.tm); this.tm = setTimeout(() => this.wake(), 400); } // ô đang ẩn: lát nữa xem lại
  }

  /** Lúc rảnh: quay sẵn từng màn diễn cho người đang ngồi trong ván */
  _warm() {
    if (this.lv || this.calm || this.gap > 400 || !this.H || this.jobs.some((j) => j.seen)) return;
    let sum = 0; for (const s of this.sheets.values()) sum += s.bytes;
    for (const emo of warmList()) for (const st of this.on.values()) {
      if (!st.vis || !st.anim || !st.cur || (st.kind !== 'half' && !(st.kind === 'full' && emo === 'fidget' && !LOW)) || this._sheet(st, emo, true)) continue;
      if (emo.startsWith('look') && !this._beside(st, emo === 'lookL' ? -1 : 1)) continue; // phía đó không có ai
      const id = st.sheet.base + '|' + emo; if (this.gone.has(id)) continue;
      const s = this._sheet(st, emo); if (!s) continue; s.used = performance.now();
      // chật bộ nhớ: bỏ hình của màn khác (phòng chờ, danh sách...) trước, cũ nhất trước
      for (const x of [...this.sheets.values()].sort((a, b) => (a.used || 0) - (b.used || 0))) { if (sum + s.est <= TOTAL_MAX * 0.8) break; if (x === s || this.bases.has(x.base) || !x.bytes) continue; sum -= x.bytes; this._drop(x); }
      if (sum + s.est > TOTAL_MAX * 0.8) { this.sheets.delete(s.id); this.jobs.pop(); this.gone.add(id); }
      return;
    }
  }

  _phase(st) { if (st.ph === undefined) { let h = 0; for (const ch of st.inf.id) h = (h * 31 + ch.charCodeAt(0)) % 997; st.ph = st.emo === 'idle' ? h / 997 : 0; } return st.ph; }

  // ---------- Quay phim ----------
  /** Việc quay cần nhất: ô chưa có hình → dáng đứng chơi → cảm xúc đang chờ → quay sẵn. Cùng hạng thì làm nốt dải đang dở. */
  _pick() {
    const want = new Map();
    for (const st of this.on.values()) if (st.vis !== false && st.sheet && st.sheet.done < st.sheet.tot) want.set(st.sheet, Math.max(want.get(st.sheet) || 0, !st.cv && !st.sheet.done ? 4 : !st.sheet.done && st.sheet.ni && st.emo !== 'thinking' ? 3.95 : 2));
    let best = null; let top = -1;
    for (const j of this.jobs) { if (!j.seen) continue; const v = (j.emo === 'idle' && !(want.get(j) > 3) ? 3 : want.get(j) || 0) + j.done / j.tot * 0.9; if (v > top) { top = v; best = j; } }
    return best;
  }

  _bake() {
    // mỗi khung tốn quá lâu hoặc trang đang ì → quay thưa lại, nhường ván bài và thao tác chạm
    const t0 = performance.now();
    if (!this.H) return;
    if (t0 < this.nextBake) { // đang giãn nhịp: chỉ chen ngang khi có người vừa vui / buồn mà chưa có hình nào
      let hot = false; for (const st of this.on.values()) if (st.vis && st.cur && st.sheet && !st.sheet.done && st.sheet.ni && st.emo !== 'thinking') hot = true;
      if (!hot) return;
    }
    // nhịp quay tự điều chỉnh: từ lần quay trước tới giờ trang chạy ì → giãn thêm; mượt → rút ngắn lại
    if (this.cntDt && this.jobs.length) { const avg = this.sumDt / this.cntDt; this.gap = window.C3D_RUSH ? 0 : avg > 26 ? Math.min(2500, this.gap * 1.6 + 40) : this.gap * 0.75; if (this.gap < 12) this.gap = 0; this.sumDt = this.cntDt = 0; }
    while (this.jobs.length) {
      // quay trọn từng dải một, dải cần gấp trước
      const s = this._pick();
      if (!s) return;
      const ch = this._char(s.inf);
      if (!ch.ready) { if (this.jobs.length > 1) this.jobs.push(this.jobs.splice(this.jobs.indexOf(s), 1)[0]); return; } // đang biên dịch ngầm: để người khác quay trước
      if (!s.bytes) { s.canvas.width = s.cols * s.fw; s.canvas.height = Math.ceil(s.tot / s.cols) * s.fh; s.bytes = s.canvas.width * s.canvas.height * 4; this._evict(); }
      this._render(ch, s.kind, s.emo, s.n === 1 ? 0.12 : s.done >= s.n ? (s.done - s.n) / s.ni - 1 : (s.at || (s.at = ch.times(s.emo, s.n)))[s.done], s.fw, s.fh);
      this._compose(s.g, (s.done % s.cols) * s.fw, Math.floor(s.done / s.cols) * s.fh, s);
      if (++s.done >= s.tot) this.jobs.splice(this.jobs.indexOf(s), 1);
      const used = performance.now() - t0;
      if (used > 6 || this.gap) { this.nextBake = performance.now() + this.gap; return; }
    }
  }

  _char(inf, own) {
    let c = this.chars.get(inf.id);
    if (!c) {
      c = new Character(inf.c, this.A, this.H, true); this.make.push(c);
      if (this.chars.size > 11) { const [k, old] = this.chars.entries().next().value; old.gone = true; old.dispose(); this.chars.delete(k); }
    } else this.chars.delete(inf.id);
    if (c.built && !own && !c.asked) { c.asked = true; const done = () => { c.ready = true; this.wake(); }; this.renderer.compileAsync(c.root, this.cam, this.scene).then(done, done); } // chỉ biên dịch cho máy quay ẩn khi cần quay
    this.chars.set(inf.id, c); // mới dùng → xuống cuối hàng
    return c;
  }

  /** Dựng dần các nhân vật mới: mỗi khung hình tối đa vài mili giây, chất liệu được biên dịch ngầm sau đó */
  _making() {
    const t0 = performance.now(); this.quiet = Math.max(this.quiet, t0 + 500);
    while (this.make.length && performance.now() - t0 < 4) {
      const c = this.make[0]; if (c.gone) { this.make.shift(); continue; }
      if (c.step()) continue;
      this.make.shift(); c.built = true; this.wake(); return;
    }
  }

  _render(ch, kind, emo, t, fw, fh, yaw = 0) {
    const r = this.renderer;
    if (fw > this.gw || fh > this.gh) { this.gw = Math.max(this.gw, fw); this.gh = Math.max(this.gh, fh); r.setSize(this.gw, this.gh, false); }
    const V = viewOf(kind, emo);
    ch.chibi = V.chibi || 1; ch.pose(emo, t);
    this._shoot(ch, V, fw, fh, 0, 0, yaw);
  }

  /** Chụp nhân vật (đã tạo dáng) vào vùng x, y (tính từ đáy) của canvas chung */
  _shoot(ch, V, fw, fh, x, y, yaw = 0, S = this) {
    const r = S.renderer; const cam = this.cam; ch.skel.frame = -1; for (const m of ch.low) m.visible = V.unit > 2.5; // nửa người: khỏi vẽ quần, giày
    if (S.turn.children.length !== 1 || S.turn.children[0] !== ch.root) { S.turn.clear(); S.turn.add(ch.root); } S.turn.rotation.y = yaw;
    const H = V.unit * V.ar; const half = H * (1 + V.t + V.b) / 2; const cy = V.cy + H * (V.t - V.b) / 2; const cx = V.unit * (V.r - V.l) / 2;
    const d = half / TAN;
    cam.aspect = fw / fh; cam.position.set(cx, cy + d * 0.045, d); cam.lookAt(cx, cy, 0); cam.updateProjectionMatrix();
    // bóng đổ chỉ tính vừa vùng đang quay: nét hơn mà nhẹ hơn
    const key = S.scene.userData.key; const near = V.unit < 3; if (key && S.near !== near) { S.near = near; Object.assign(key.shadow.camera, near ? { left: -2.1, right: 2.1, top: 2.2, bottom: -3 } : { left: -4, right: 4, top: 4, bottom: -7 }); key.shadow.camera.updateProjectionMatrix(); }
    r.setScissorTest(true); r.setViewport(x, y, fw, fh); r.setScissor(x, y, fw, fh);
    r.clear();
    r.render(S.scene, cam);
  }

  /** Chép khung vừa dựng vào dải; ảnh chân dung có thêm khung tròn lõm phía sau và cắt theo nửa dưới khung. */
  _compose(g, x, y, s) {
    const { fw, fh, px } = s;
    const src = this.renderer.domElement; const sy = this.gh - fh;
    g.save();
    g.beginPath(); g.rect(x, y, fw, fh); g.clip();
    if (VIEW[s.kind].disc) {
      const cx = x + fw / 2; const cy = y + fh - px / 2; const R = px / 2;
      if (!s.inf.noBg) {
        const bg = this.A.BG[s.inf.c.bg];
        const gr = g.createRadialGradient(cx - R * 0.3, cy - R * 0.45, R * 0.1, cx, cy, R);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, bg); gr.addColorStop(0.82, bg); gr.addColorStop(1, 'rgba(40,20,20,.55)');
        g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = bg; g.fill(); g.fillStyle = gr; g.fill();
      }
      if (s.inf.ring) { g.beginPath(); g.arc(cx, cy, R * 0.945, 0, 7); g.lineWidth = R * 0.11; g.strokeStyle = s.inf.ring; g.stroke(); }
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + fw, y); g.lineTo(x + fw, cy); g.lineTo(cx + R, cy); g.arc(cx, cy, R, 0, Math.PI); g.lineTo(x, cy); g.closePath(); g.clip();
    }
    g.drawImage(src, 0, sy, fw, fh, x, y, fw, fh);
    this._edges(g, x, y, fw, fh, s.kind, VIEW[s.kind].fade);
    g.restore();
  }

  /** Mờ mép dưới, và hai bên nếu là nửa người */
  _edges(g, x, y, fw, fh, kind, k) {
    this._fade(g, x, y, fw, fh, k);
    if (kind === 'half') for (const e of [0, 1]) { // tay vươn quá khung thì mờ dần, không bị cắt ngang
      const w = fw * 0.07; const gr = g.createLinearGradient(e ? x + fw : x, 0, e ? x + fw - w : x + w, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(e ? x + fw - w : x, y, w, fh); g.globalCompositeOperation = 'source-over';
    }
  }

  /** Mờ dần ở mép dưới (nửa người không bị cắt ngang) */
  _fade(g, x, y, fw, fh, k) {
    if (!k) return; const h = fh * k; const gr = g.createLinearGradient(0, y + fh - h, 0, y + fh); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(x, y + fh - h, fw, h); g.globalCompositeOperation = 'source-over';
  }

  // ---------- Khung tạo nhân vật: vẽ trực tiếp, vuốt để xoay ----------
  _liveFrame(st, now) {
    if (st.el.offsetWidth === 0 || !this.H) return;
    if (st.lastT && now - st.lastT < 30) return;
    st.lastT = now;
    if (!st.cv) {
      const V = VIEW[st.kind]; const px = Math.round(st.el.offsetWidth * Math.min(2, window.devicePixelRatio || 1));
      const cv = st.cv = document.createElement('canvas');
      cv.width = Math.round(px * (1 + V.l + V.r)); cv.height = Math.round(px * V.ar * (1 + V.t + V.b));
      this._place(cv, st.kind);
      st.g = cv.getContext('2d');
      st.el.replaceChildren(cv);
      this.spin = this.spin || { yaw: 0, v: 0 };
      cv.style.touchAction = 'pan-y'; cv.style.pointerEvents = 'auto'; cv.style.cursor = 'grab';
      cv.onpointerdown = (e) => { this.spin.x = e.clientX; cv.setPointerCapture(e.pointerId); };
      cv.onpointermove = (e) => { if (this.spin.x == null) return; const dx = e.clientX - this.spin.x; this.spin.x = e.clientX; this.spin.yaw += dx * 0.022; this.spin.v = dx * 0.022; };
      cv.onpointerup = cv.onpointercancel = () => { this.spin.x = null; };
    }
    const sp = this.spin;
    if (sp.x == null) { sp.yaw += sp.v; sp.v *= 0.93; const home = Math.round(sp.yaw / (Math.PI * 2)) * Math.PI * 2; if (Math.abs(sp.v) < 0.01) sp.yaw += (home - sp.yaw) * 0.05; }
    const fw = st.cv.width; const fh = st.cv.height;
    const ch = this._char(st.inf); if (!ch.ready) return;
    this._render(ch, st.kind, 'idle', (now / CLIPS.idle.ms) % 1, fw, fh, sp.yaw);
    st.g.clearRect(0, 0, fw, fh);
    st.g.drawImage(this.renderer.domElement, 0, this.gh - fh, fw, fh, 0, 0, fw, fh);
    this._fade(st.g, 0, 0, fw, fh, VIEW[st.kind].fade);
  }

  _unmount(st) { if (st.slot) this._free(st); if (st.liveView && st.cv) this.lastLive = st.cv; }

  debug() { return { slots: this.slots.length, lost: this.lost || 0, shots: this.shots, live: this.lv ? this.gov.tier : -1, moves: [...this.on.values()].filter((x) => x.L).map((x) => x.kind + ' ' + x.L.emo), todo: this.jobs.filter((j) => j.seen).map((j) => `${j.kind} ${j.emo} ${j.fw}x${j.fh} ${j.done}/${j.tot}`), gap: Math.round(this.gap), on: this.on.size, shown: [...this.on.values()].filter((s) => s.cv).length, jobs: this.jobs.length, sheets: this.sheets.size, mb: Math.round([...this.sheets.values()].reduce((a, s) => a + s.bytes, 0) / 1e5) / 10, calm: this.calm, now: [...this.on.values()].filter((x) => x.cur && x.anim && x.vis).map((x) => `${x.kind} ${x.emo}>${x.cur.s.emo}:${x.cur.seg}${x.gh ? '+' : ''}`) }; }
}

Object.assign(CharStage.prototype, Live);
