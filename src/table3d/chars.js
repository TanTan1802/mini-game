// "Phim trường" nhân vật 3D: tìm các ô nhân vật (.c3d) trên trang, dựng mô hình bằng MỘT renderer ẩn,
// quay sẵn từng màn diễn thành dải khung hình (sprite sheet) rồi phát lại bằng canvas 2D.
// Nhờ vậy khi đang chơi không phải dựng 3D liên tục cho 4–6 nhân vật; điện thoại chỉ việc chép ảnh nhỏ.
// Riêng khung "Tạo nhân vật" vẽ trực tiếp để vuốt xoay được.
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, PMREMGenerator, PCFShadowMap } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Character } from './char-model.js';
import { parseHuman } from './human.js';

/** Màn diễn: số khung hình, thời lượng một vòng (ms) */
export const CLIPS = {
  idle: { n: 40, ms: 4600 }, happy: { n: 36, ms: 1700 }, sad: { n: 32, ms: 3400 }, smug: { n: 32, ms: 3400 }, nervous: { n: 20, ms: 1000 }, thinking: { n: 36, ms: 3600 },
};
const SHEET_MAX = 7e6;    // byte tối đa cho một dải
const TOTAL_MAX = 72e6;   // tổng bộ nhớ dải khung hình
const FOV = 20;
const TAN = Math.tan((FOV / 2) * Math.PI / 180);
/**
 * Khung nhìn. ar: cao/rộng của ô; unit: số đơn vị thế giới trên chiều rộng ô; cy: độ cao tâm Ô (tâm đầu = 0, chân = -6.6);
 * l, t, r, b: phần canvas thò ra ngoài ô (tính theo bề rộng / cao ô) để mũ, tay giơ lên không bị cắt.
 */
const VIEW = {
  bust: { ar: 1, unit: 1.95, cy: -0.2, l: 0.12, r: 0.12, t: 0.42, b: 0, disc: true },                       // ảnh chân dung khung tròn (danh sách, hồ sơ)
  half: { ar: 1.12, unit: 2.35, cy: -0.55, l: 0.2, r: 0.2, t: 0.22, b: 0, fade: 0.1, wide: { l: 0.3, r: 0.3, t: 0.3 } }, // nửa người sau bàn
  three: { ar: 198 / 112, unit: 3.05, cy: -1.62, l: 0.12, r: 0.12, t: 0.14, b: 0, fade: 0.07 },              // tới gối: nhà cái, khung tạo hình
  full: { ar: 198 / 112, unit: 4.5, cy: -2.95, l: 0.1, r: 0.1, t: 0.1, b: 0.03 },                             // cả người: phòng chờ
  pawn: { ar: 198 / 112, unit: 4.7, cy: -2.75, l: 0.1, r: 0.1, t: 0.1, b: 0.03, chibi: 1.75 },                // quân cờ: đầu to cho dễ nhận
};
const viewOf = (kind, emo) => { const V = VIEW[kind]; return V.wide && (emo === 'happy' || emo === 'smug') ? { ...V, ...V.wide } : V; };
/** Nơi nhân vật cử động; chỗ khác (danh sách, bảng điểm, ô chọn đồ) là ảnh 3D tĩnh. */
const ANIM = '.seat-av, .pill-av, .cn-av, .dock-av, .base-av, .lu-fig, .profile-avatar, .pawn, .bc-dealer, .xd-dfig, .tl-me-av, .pk-me-av';

const HALF = '.seat-av, .pill-av, .cn-av, .oq-hud, .tl-me-av, .pk-me-av'; // trong ván: nửa người, không khung tròn
const BLEND = { idle: 1, sad: 1, smug: 1, thinking: 1 }; // màn diễn chậm: hoà hai khung liền nhau cho mượt

/** Số khung hình thật sự quay: vừa đủ mượt, không quá trần bộ nhớ. */
export function frameCount(n, bytes, max = SHEET_MAX) { return Math.max(12, Math.min(n, Math.floor(max / bytes))); }

export class CharStage {
  constructor(o) {
    this.o = o;
    this.A = o.Avatar;
    const r = this.renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    r.setPixelRatio(1);
    r.setClearColor(0, 0);
    r.autoClear = false;
    r.domElement.addEventListener('webglcontextlost', () => { this.stop(); if (o.onLost) o.onLost(); });
    this.gw = 0; this.gh = 0;
    r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
    const sc = this.scene = new Scene();
    const pm = new PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.34; pm.dispose();
    sc.add(new HemisphereLight(0xfff2e6, 0x7a5a68, 0.6));
    const key = new DirectionalLight(0xffeedd, 1.95); key.position.set(-3.5, 5, 7); key.castShadow = true; key.shadow.mapSize.set(768, 768); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.045; key.shadow.radius = 4;
    Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -7, near: 1, far: 22 }); sc.add(key);
    const rim = new DirectionalLight(0xffc08a, 2.2); rim.position.set(4, 2.5, -4); sc.add(rim);
    const rim2 = new DirectionalLight(0x9fc4ff, 0.6); rim2.position.set(-4, 1, -3); sc.add(rim2);
    this.turn = new Group(); sc.add(this.turn);
    this.cam = new PerspectiveCamera(FOV, 1, 0.5, 60);
    this.chars = new Map();   // mã nhân vật → Character
    this.sheets = new Map();
    this.jobs = [];
    this.on = new Map();      // phần tử → trạng thái
    this.live = document.getElementsByClassName('c3d');
    this.raf = 0; this.ema = 16; this.last = 0; this.calm = false;
    this._tick = this._tick.bind(this);
    fetch(o.model || 'models/human.bin').then((x) => { if (!x.ok) throw new Error('HTTP ' + x.status); return x.arrayBuffer(); }).then((b) => { this.H = parseHuman(b); this.wake(); }).catch((e) => { if (!this.dead) { console.warn('Không tải được lưới nhân vật:', e); if (o.onLost) o.onLost(); } });
    this.mo = new MutationObserver(() => this.scan());
    this.mo.observe(document.body, { childList: true, subtree: true });
    this.scan();
  }

  stop() {
    this.mo.disconnect();
    cancelAnimationFrame(this.raf); this.raf = 0; this.dead = true;
    for (const s of this.sheets.values()) s.canvas.width = 0;
    for (const c of this.chars.values()) c.dispose();
    this.on.clear(); this.sheets.clear(); this.chars.clear(); this.jobs = [];
    this.renderer.dispose();
  }

  // ---------- Theo dõi trang ----------
  scan() {
    if (this.dead) return;
    let fresh = false;
    for (let i = 0; i < this.live.length; i++) { const el = this.live[i]; if (!this.on.has(el)) { this._mount(el); fresh = true; } }
    if (fresh) this.wake();
  }

  wake() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this._tick); }

  _mount(el) {
    const inf = this.A.info(el.dataset.av3);
    const st = { el, inf, emo: (inf && inf.emotion) || 'idle', t0: performance.now(), frame: -1, sheet: null, cv: null };
    this.on.set(el, st);
    if (!inf) return;
    st.anim = !!el.closest(ANIM);
    st.liveView = !!el.closest('.ae-preview');
    st.kind = !inf.full ? (el.closest(HALF) ? 'half' : 'bust') : el.closest('.pawn') ? 'pawn' : st.liveView || el.closest('.bc-dealer, .xd-dfig') ? 'three' : 'full';
    if (!st.liveView && this._ready(st)) return; // đã quay sẵn: hiện ngay, không nháy
    if (st.liveView && this.lastLive) { el.appendChild(this.lastLive); st.ghost = this.lastLive; this.lastLive = null; } else el.appendChild(this.A.node(el.dataset.av3)); // hình phẳng giữ chỗ
    if (inf.emotion && this.o.onEmote) this.o.onEmote(el, inf.emotion);
  }

  /** Gắn dải khung hình cho ô (tạo việc quay nếu chưa có). Trả về true nếu đã có hình để hiện. */
  _ready(st) {
    if (!st.sheet) {
      const w = st.el.offsetWidth;
      if (!w) return false; // đang ẩn
      const V = viewOf(st.kind, st.emo);
      const dpr = Math.min(window.devicePixelRatio || 1, w > 60 ? 1.75 : 2);
      const px = Math.ceil(w * dpr / 6) * 6;
      const fw = Math.round(px * (1 + V.l + V.r)); const fh = Math.round(px * V.ar * (1 + V.t + V.b));
      const inf = st.inf;
      const id = [inf.id, st.kind, st.emo, px, inf.ring || '', inf.noBg ? 1 : 0, st.anim ? 'a' : 's'].join('|');
      let s = this.sheets.get(id);
      if (!s) {
        const clip = CLIPS[st.emo] || CLIPS.idle;
        const n = st.anim ? frameCount(clip.n, fw * fh * 4) : 1;
        const cols = Math.min(n, Math.max(1, Math.floor(4096 / fw)), Math.ceil(Math.sqrt(n * fh / fw)));
        const canvas = document.createElement('canvas');
        canvas.width = cols * fw; canvas.height = Math.ceil(n / cols) * fh;
        s = { id, inf, kind: st.kind, emo: st.emo, px, fw, fh, n, cols, ms: clip.ms, canvas, g: canvas.getContext('2d'), done: 0, bytes: canvas.width * canvas.height * 4 };
        this.sheets.set(id, s);
        this.jobs.push(s);
        this._evict();
      }
      st.sheet = s;
    }
    st.sheet.used = performance.now();
    if (!st.sheet.done) return false;
    this._show(st);
    return true;
  }

  _show(st) {
    const s = st.sheet;
    st.cv = document.createElement('canvas');
    st.cv.width = s.fw; st.cv.height = s.fh;
    this._place(st.cv, st.kind, st.emo);
    st.g = st.cv.getContext('2d');
    st.el.replaceChildren(st.cv);
    st.frame = -1;
    this._draw(st, 0);
  }

  _place(cv, kind, emo) {
    const V = viewOf(kind, emo);
    cv.className = 'c3d-cv';
    cv.style.cssText = `left:${-V.l * 100}%;top:${-V.t * 100}%;width:${(1 + V.l + V.r) * 100}%;height:${(1 + V.t + V.b) * 100}%`;
  }

  /** f: số khung (có phần lẻ). Màn diễn chậm thì hoà khung sau đè lên khung trước theo phần lẻ. */
  _draw(st, f) {
    const s = st.sheet; const a = Math.floor(f) % s.n; const mix = BLEND[s.emo] && s.done >= s.n && s.n > 1 ? Math.round((f - Math.floor(f)) * 4) / 4 : 0;
    const key = a + mix; if (key === st.frame) return;
    st.frame = key;
    const g = st.g; const put = (i) => g.drawImage(s.canvas, (i % s.cols) * s.fw, Math.floor(i / s.cols) * s.fh, s.fw, s.fh, 0, 0, s.fw, s.fh);
    g.clearRect(0, 0, s.fw, s.fh); put(a);
    if (mix) { g.globalAlpha = mix; put((a + 1) % s.n); g.globalAlpha = 1; }
  }

  _evict() {
    let sum = 0;
    for (const s of this.sheets.values()) sum += s.bytes;
    if (sum < TOTAL_MAX) return;
    const busy = new Set([...this.on.values()].map((x) => x.sheet));
    for (const s of [...this.sheets.values()].sort((a, b) => (a.used || 0) - (b.used || 0))) {
      if (sum < TOTAL_MAX * 0.7) break;
      if (busy.has(s) || !s.used) continue;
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
    if (this.ema > 34 && !this.jobs.length) this.calm = true; else if (this.ema < 22) this.calm = false; // máy đuối: chỉ người tới lượt / đang có cảm xúc cử động
    let again = false;
    // nửa giây một lần: ô nào đang ẩn (màn hình khác) thì thôi cử động, thôi quay phim
    const look = now - (this.lookAt || 0) > 500;
    if (look) { this.lookAt = now; for (const s of this.sheets.values()) s.seen = false; }
    for (const [el, st] of this.on) {
      if (!el.isConnected) { this._unmount(st); this.on.delete(el); continue; }
      if (!st.inf) continue;
      if (look || st.vis === undefined) st.vis = el.offsetWidth > 0;
      if (st.sheet && st.vis) st.sheet.seen = true;
      if (!st.vis) { st.wait = true; continue; }
      st.wait = false;
      if (st.liveView) { this._liveFrame(st, now); again = true; continue; }
      if (!st.cv) { if (!this._ready(st)) { again = true; } continue; }
      if (!st.anim) continue;
      again = true;
      const s = st.sheet;
      if (s.done < s.n) continue;
      if (this.calm && st.emo === 'idle' && !el.closest('.turn')) continue;
      this._draw(st, (((now - st.t0) / s.ms + this._phase(st)) % 1) * s.n);
      s.used = now;
    }
    this._bake();
    if (this.jobs.some((j) => j.seen)) again = true;
    if (again) this.wake();
    else if ([...this.on.values()].some((x) => x.wait)) { clearTimeout(this.tm); this.tm = setTimeout(() => this.wake(), 400); } // ô đang ẩn: lát nữa xem lại
  }

  _phase(st) { if (st.ph === undefined) { let h = 0; for (const ch of st.inf.id) h = (h * 31 + ch.charCodeAt(0)) % 997; st.ph = st.emo === 'idle' ? h / 997 : 0; } return st.ph; }

  // ---------- Quay phim ----------
  _bake() {
    // mỗi khung tốn quá lâu hoặc trang đang ì → quay thưa lại, nhường ván bài và thao tác chạm
    if (!this.H || (this.rest = (this.rest || 0) - 1) > 0) return;
    const t0 = performance.now();
    while (this.jobs.length) {
      // ưu tiên: mọi nhân vật có khung đầu tiên trước, rồi mới quay trọn từng dải
      const s = this.jobs.find((j) => j.seen && !j.done) || this.jobs.find((j) => j.seen);
      if (!s) return;
      const ch = this._char(s.inf);
      if (!ch.ready) { if (this.jobs.length > 1) this.jobs.push(this.jobs.splice(this.jobs.indexOf(s), 1)[0]); return; } // đang biên dịch ngầm: để người khác quay trước
      this._render(ch, s.kind, s.emo, s.n === 1 ? 0.12 : s.done / s.n, s.fw, s.fh);
      this._compose(s.g, (s.done % s.cols) * s.fw, Math.floor(s.done / s.cols) * s.fh, s);
      if (++s.done >= s.n) this.jobs.splice(this.jobs.indexOf(s), 1);
      const used = performance.now() - t0;
      if (used > 6) { this.rest = used > 20 ? Math.min(8, Math.ceil(used / 12)) : this.ema > 24 ? 2 : 0; return; }
    }
  }

  _char(inf) {
    let c = this.chars.get(inf.id);
    if (!c) {
      c = new Character(inf.c, this.A, this.H);
      const done = () => { c.ready = true; this.wake(); };
      this.renderer.compileAsync(c.root, this.cam, this.scene).then(done, done);
      if (this.chars.size > 7) { const [k, old] = this.chars.entries().next().value; old.dispose(); this.chars.delete(k); }
    } else this.chars.delete(inf.id);
    this.chars.set(inf.id, c); // mới dùng → xuống cuối hàng
    return c;
  }

  _render(ch, kind, emo, t, fw, fh, yaw = 0) {
    const r = this.renderer;
    if (fw > this.gw || fh > this.gh) { this.gw = Math.max(this.gw, fw); this.gh = Math.max(this.gh, fh); r.setSize(this.gw, this.gh, false); }
    const V = viewOf(kind, emo); const cam = this.cam;
    ch.chibi = V.chibi || 1; ch.pose(emo, t);
    this.turn.clear(); this.turn.add(ch.root); this.turn.rotation.y = yaw;
    const H = V.unit * V.ar; const half = H * (1 + V.t + V.b) / 2; const cy = V.cy + H * (V.t - V.b) / 2; const cx = V.unit * (V.r - V.l) / 2;
    const d = half / TAN;
    cam.aspect = fw / fh; cam.position.set(cx, cy + d * 0.045, d); cam.lookAt(cx, cy, 0); cam.updateProjectionMatrix();
    r.setScissorTest(true); r.setViewport(0, 0, fw, fh); r.setScissor(0, 0, fw, fh);
    r.clear();
    r.render(this.scene, cam);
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
    this._fade(g, x, y, fw, fh, VIEW[s.kind].fade);
    g.restore();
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

  _unmount(st) { if (st.liveView && st.cv) this.lastLive = st.cv; }

  debug() { return { on: this.on.size, shown: [...this.on.values()].filter((s) => s.cv).length, jobs: this.jobs.length, sheets: this.sheets.size, mb: Math.round([...this.sheets.values()].reduce((a, s) => a + s.bytes, 0) / 1e5) / 10, calm: this.calm }; }
}
