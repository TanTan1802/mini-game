// Tóc nhân vật 3D: hàng trăm lọn nhỏ mọc từ da đầu, chảy theo một "trường hướng" riêng cho mỗi kiểu, xuống dưới tai thì buông thẳng.
import { Vector3, BufferGeometry, Float32BufferAttribute, Color } from 'three';

const PI = Math.PI;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
let seed = 1;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/** Đo bán kính sọ theo mọi hướng quanh tâm C từ lưới đầu thật (bỏ tai, làm trơn). */
export function measureSkull(pos, tris, C) {
  const NA = 48; const NE = 24; const R = new Float32Array((NA + 1) * (NE + 1));
  const a = new Vector3(); const b = new Vector3(); const c = new Vector3(); const n = new Vector3();
  const list = [];
  for (let i = 0; i < tris.length; i += 3) {
    const g = (v, k) => v.set(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]).sub(C);
    g(a, tris[i]); g(b, tris[i + 1]); g(c, tris[i + 2]);
    const es = [a, b, c].map((v) => Math.asin(v.y / v.length())); list.push([a.clone(), b.clone().sub(a), c.clone().sub(a), Math.min(...es) - 0.12, Math.max(...es) + 0.12, a.clone().normalize()]);
  }
  const rows = Array.from({ length: NE + 1 }, (_, e) => { const el = (e / NE - 0.5) * PI; return list.filter((t) => el >= t[3] && el <= t[4]); });
  const d = new Vector3(); const p = new Vector3(); const q = new Vector3(); const s = new Vector3();
  for (let e = 0; e <= NE; e++) for (let k = 0; k <= NA; k++) {
    const el = (e / NE - 0.5) * PI; const az = k / NA * PI * 2;
    d.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    let best = 0;
    for (const [A, e1, e2, , , m] of rows[e]) {
      if (m.dot(d) < 0.5) continue; // tam giác ở phía khác của đầu
      p.crossVectors(d, e2); const det = e1.dot(p); if (Math.abs(det) < 1e-9) continue;
      s.copy(A).negate(); const u = s.dot(p) / det; if (u < -1e-3 || u > 1.001) continue;
      q.crossVectors(s, e1); const v = d.dot(q) / det; if (v < -1e-3 || u + v > 1.001) continue;
      const t = e2.dot(q) / det; if (t > best) best = t;
    }
    R[e * (NA + 1) + k] = best;
  }
  for (let e = NE - 1; e >= 0; e--) for (let k = 0; k <= NA; k++) if (!R[e * (NA + 1) + k]) R[e * (NA + 1) + k] = R[(e + 1) * (NA + 1) + k]; // dưới cằm không có mặt nào: lấy theo hàng trên
  // tai nhô ra: lấy trung vị với hai bên rồi làm trơn
  const get = (e, k) => R[cl(e, 0, NE) * (NA + 1) + ((k % NA) + NA) % NA];
  const O = R.slice();
  for (let e = 0; e <= NE; e++) for (let k = 0; k <= NA; k++) { const side = Math.abs(Math.abs(k / NA * 2 - 1) - 0.5) < 0.17; const v = side ? Math.min(get(e, k), Math.max(get(e + 3, k), 0.9 * get(e + 4, k))) : get(e, k); O[e * (NA + 1) + k] = v || get(e + 1, k); }
  const F = O.slice(); const og = (e, k) => O[cl(e, 0, NE) * (NA + 1) + ((k % NA) + NA) % NA];
  for (let e = 0; e <= NE; e++) for (let k = 0; k <= NA; k++) F[e * (NA + 1) + k] = (og(e, k) * 2 + og(e - 1, k) + og(e + 1, k) + og(e, k - 1) + og(e, k + 1)) / 6;
  return (dir) => {
    const el = Math.asin(cl(dir.y, -1, 1)) / PI + 0.5; let az = Math.atan2(dir.x, dir.z) / (PI * 2); if (az < 0) az += 1;
    const x = az * NA; const y = el * NE; const i = Math.min(NA - 1, Math.floor(x)); const j = Math.min(NE - 1, Math.floor(y)); const fx = x - i; const fy = y - j; const r = (jj, ii) => F[jj * (NA + 1) + ii];
    return (r(j, i) * (1 - fx) + r(j, i + 1) * fx) * (1 - fy) + (r(j + 1, i) * (1 - fx) + r(j + 1, i + 1) * fx) * fy;
  };
}

const DOWN = new Vector3(0, -1, 0);
export class Hair {
  constructor(C, skull, color) { this.C = C; this.R = skull; this.col = new Color(color); this.pos = []; this.nor = []; this.uv = []; this.c = []; this.td = []; this.ix = []; seed = 7; }

  at(dir, k = 1) { return dir.clone().multiplyScalar(this.R(dir) * k).add(this.C); }

  /** Mép chân tóc: độ cao (sin el) thấp nhất còn tóc theo góc quanh đầu */
  static line(az, o) {
    const a = Math.abs(az);
    const front = o.front ?? 0.5; const temple = o.temple ?? 0.3; const burn = o.burn ?? -0.3; const nape = o.nape ?? -0.55;
    if (a < 0.62) return front - 0.05 * sm(0, 0.62, a);
    if (a < 1.12) return front - 0.05 + (temple - front + 0.05) * sm(0.62, 1.12, a);
    if (a < 1.42) return temple + (burn - temple) * sm(1.12, 1.4, a);
    if (a < 1.85) return burn + (0.02 - burn) * sm(1.42, 1.5, a); // vòng trên tai
    return 0.02 + (nape - 0.02) * sm(1.85, 2.3, a);
  }

  /** Lớp tóc nền ôm sọ (che da đầu) */
  cap(o = {}) {
    const NU = 60; const NV = 16; const base = this.pos.length / 3; const k = o.k || 1.048; const cc = this.col.clone().multiplyScalar(o.dark || 0.8);
    for (let v = 0; v <= NV; v++) for (let u = 0; u <= NU; u++) {
      const az = (u / NU * 2 - 1) * PI; const e = Math.asin(Hair.line(az, o)); const el = PI / 2 - (PI / 2 - e) * v / NV;
      const d = new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
      const p = this.at(d, v === NV ? 1.0 : k); this.pos.push(p.x, p.y, p.z); this.nor.push(d.x, d.y, d.z); this.td.push(0, -1, 0); this.uv.push(u / 3, v / NV); const q = 1 - 0.45 * (v / NV) ** 4; this.c.push(cc.r * q, cc.g * q, cc.b * q); // sát chân tóc sậm dần
    }
    // chân tóc: hàng lọn tơ ngắn che mép cho mềm
    if (!o.noEdge) for (let i = 0; i < 120; i++) { const az = (i / 120 * 2 - 1) * PI; const y = Hair.line(az, o) + 0.015 + rnd() * 0.05; const r = Math.sqrt(1 - y * y); const up = Math.abs(az) < 1.2; this.grow(new Vector3(Math.sin(az) * r, y, Math.cos(az) * r), up ? 0.34 : 0.2, { w: 0.06, mess: 0.4, flat: 0.3, tone: 0.7, lift: (t) => 1.005 + 0.05 * Math.sin(t * PI * 0.7), F: () => (up ? new Vector3(Math.sin(az) * 0.6, 0.6, -0.8) : new Vector3(0, -1, -0.5)) }, 4); }
    for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) { const a = base + v * (NU + 1) + u; const b = a + NU + 1; this.ix.push(a, b, a + 1, b, b + 1, a + 1); }
  }

  /** Một lọn: ống dẹt thuôn hai đầu đi qua các điểm */
  tuft(pts, w, o = {}) {
    const n = pts.length; const M = 5; const base = this.pos.length / 3; const flat = o.flat ?? 0.42;
    const v = 1 + (rnd() - 0.5) * (o.vary ?? 0.17);
    const T = new Vector3(); const N = new Vector3(); const S = new Vector3();
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1); const p = pts[i];
      T.copy(pts[Math.min(n - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize();
      N.copy(p).sub(this.C); if (o.hangN && p.y < this.C.y - 0.2) N.y = 0; N.normalize(); S.crossVectors(T, N).normalize(); N.crossVectors(S, T);
      const tip = o.blunt ? (t > 0.94 ? 0.55 : 1) : Math.pow(1 - t, 0.62) * 1.05; const r = w * Math.max(0.03, Math.min(1, 0.45 + t * 4) * tip);
      const lum = (o.tone || 1) * v * (0.74 + 0.34 * sm(0, 0.35, t) - 0.08 * t);
      for (let j = 0; j <= M; j++) {
        const a = -j / M * PI * 2; const ca = Math.cos(a); const sa = Math.sin(a);
        this.pos.push(p.x + (S.x * ca + N.x * sa * flat) * r, p.y + (S.y * ca + N.y * sa * flat) * r, p.z + (S.z * ca + N.z * sa * flat) * r);
        const nx = S.x * ca * flat + N.x * sa; const ny = S.y * ca * flat + N.y * sa; const nz = S.z * ca * flat + N.z * sa; const l = Math.hypot(nx, ny, nz) || 1;
        this.nor.push(nx / l, ny / l, nz / l); this.td.push(T.x, T.y, T.z); this.uv.push(j / M * 1.5 + v * 7, t * 0.8); this.c.push(this.col.r * lum, this.col.g * lum, this.col.b * lum);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j; const b = a + M + 1; this.ix.push(a, a + 1, b, b, a + 1, b + 1); }
  }

  /** Rải n lọn đều trên da đầu; F(d) là hướng chảy, len(d) độ dài, lift(t, d) độ phồng. */
  * groom(o) {
    const n = Math.round((o.n || 260) * 1.7); const seg = o.seg || 9;
    for (let i = 0; i < n; i++) {
      if (i % 140 === 139) yield;
      const y = 1 - (i + 0.5) / n * (1.62); const az = ((i * 2.39996 + rnd() * 0.12) % (PI * 2)) - PI;
      if (y < Hair.line(az, o) + (o.inset ?? 0.02)) continue;
      const r = Math.sqrt(1 - y * y); const d = new Vector3(Math.sin(az) * r, y, Math.cos(az) * r);
      if (o.skip && o.skip(d)) continue;
      this.grow(d, o.len(d) * (0.88 + rnd() * 0.24), o, seg);
    }
  }

  grow(d0, len, o, seg = 9) {
    const d = d0.clone(); const pts = []; const ds = len / seg; const j = (rnd() - 0.5) * (o.mess ?? 0.18); const f = new Vector3(); let fall = null; const vel = new Vector3(); const kj = 1 + rnd() * 0.035;
    for (let i = 0; i <= seg; i++) {
      const t = i / seg; const k = (o.lift ? o.lift(t, d0) : 1.05 + 0.05 * Math.sin(t * PI)) * kj;
      if (fall) { fall = fall.clone(); vel.lerp(DOWN, 0.3).normalize(); fall.addScaledVector(vel, ds); const c = o.curl || 0; if (c) { fall.x += Math.sin(i * 1.3 + j * 30) * c; fall.z += Math.cos(i * 1.3 + j * 30) * c; } if (o.fall) o.fall(fall, t, d0); pts.push(fall); continue; }
      pts.push(this.at(d, k));
      f.copy(o.F(d, d0)); f.addScaledVector(new Vector3().crossVectors(d, f), j); f.addScaledVector(d, -f.dot(d)); if (f.lengthSq() < 1e-6) f.set(0, -1, 0.01);
      d.addScaledVector(f.normalize(), ds / this.R(d)).normalize();
      if (o.hang !== undefined && d.y < o.hang) { fall = pts[pts.length - 1]; vel.copy(fall).sub(pts[Math.max(0, pts.length - 2)]).normalize(); }
    }
    this.tuft(pts, (typeof o.w === 'function' ? o.w(d0) : o.w || 0.16) * (0.62 + rnd() * 0.3), { ...o, hangN: o.hang !== undefined });
  }

  geometry() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2)); g.setAttribute('sdir', new Float32BufferAttribute(this.td, 3)); g.setAttribute('color', new Float32BufferAttribute(this.c, 3)); g.setIndex(this.ix);
    return g;
  }
}

const v3 = (x, y, z) => new Vector3(x, y, z);

/** Dựng kiểu tóc. style: 0 ngắn, 1 dựng, 2 dài, 3 búi, 4 xoăn, 5 bob, 6 rẽ ngôi, 7 trọc. hat: đang đội mũ → chỉ còn phần dưới vành. */
export function* buildHair(H, style, hat, female) {
  if (style === 7) return false;
  const hatSkip = (d) => hat && d.y > 0.62;
  const flatLift = (a) => (hat ? () => 1.045 : a);
  const soft = female ? { burn: -0.12, nape: -0.5 } : {};
  if (style === 0) { // ngắn, mái chải lệch tự nhiên
    yield; H.cap(soft);
    yield; yield* H.groom({ ...soft, n: 420, skip: hatSkip, w: (d) => (d.y > 0.45 ? 0.17 : 0.115), len: (d) => (d.y > 0.5 ? 1.2 - 0.3 * Math.max(0, d.z) : 0.42), lift: flatLift((t, d) => 1.05 + (d.y > 0.45 ? 0.02 + 0.15 * Math.sin(Math.min(1, 0.12 + t * 0.95) * PI) : 0.015 * (1 - t))),
      F: (d) => (d.y > 0.45 && d.z > -0.35 ? v3(0.75, -0.15, 0.85) : v3(0, -1, d.z > 0 ? -0.25 : 0)) });
  } else if (style === 1) { // dựng, vuốt ngược
    yield; H.cap(soft);
    yield; yield* H.groom({ ...soft, n: 420, skip: hatSkip, w: (d) => (d.y > 0.4 ? 0.17 : 0.11), len: (d) => (d.y > 0.4 ? 0.95 : 0.32), mess: 0.5, lift: flatLift((t, d) => 1.05 + (d.y > 0.4 ? t * (0.3 + 0.32 * Math.max(0, d.z + 0.25)) : 0.02 * t)),
      F: (d) => (d.y > 0.4 ? v3(d.x * 0.25, 0.5, -0.75) : v3(0, -1, -0.35)) });
  } else if (style === 2) { // dài, rẽ giữa, buông qua vai
    yield; H.cap({ burn: -0.1, nape: -0.6 });
    yield; yield* H.groom({ burn: -0.12, nape: -0.6, n: 400, skip: hatSkip, w: 0.19, seg: 16, hang: -0.12, mess: 0.08, curl: 0.012, len: (d) => 3.5 + (d.z > 0.2 ? -0.5 : 0.35), lift: flatLift((t) => 1.06 + 0.13 * Math.min(1, t * 5)),
      F: (d) => v3((d.x >= 0 ? 1 : -1) * 0.9, -0.9, -0.42 - 0.3 * Math.max(0, d.z)),
      fall: (p, t, d) => { const back = d.z < 0.35; if (back) { p.z -= 0.012; } else { p.z += 0.03; } p.x *= 1.006; } });
  } else if (style === 3) { // búi cao, vuốt hết lên
    yield; H.cap({ burn: -0.05, nape: -0.55 });
    const top = v3(0, 0.86, -0.5).normalize();
    yield; yield* H.groom({ burn: -0.05, nape: -0.55, n: 380, skip: hatSkip, w: 0.13, flat: 0.3, mess: 0.05, len: (d) => Math.acos(cl(d.dot(top), -1, 1)) * 1.12, lift: () => 1.05, F: (d) => top.clone().sub(d) });
    const c = H.at(top, 1.24); const bun = (n, r) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; const pts = []; for (let k = 0; k <= 9; k++) { const t = k / 9; const b = a + t * 2.6; const h = Math.sin(t * PI); pts.push(v3(c.x + Math.cos(b) * r * (0.35 + 0.65 * h), c.y + (t - 0.45) * r * 1.35, c.z + Math.sin(b) * r * (0.35 + 0.65 * h))); } const C0 = H.C; H.C = c; H.tuft(pts, 0.17, { flat: 0.6 }); H.C = C0; } };
    if (!hat) bun(20, 0.42);
    [-1, 1].forEach((s) => H.grow(v3(s * 0.86, 0.34, 0.48).normalize(), 1.15, { w: 0.055, F: () => v3(s * 0.15, -1, 0.05), hang: 0.1, mess: 0.1, lift: () => 1.07 }));
  } else if (style === 4) { // xoăn bồng
    yield; H.cap(soft);
    const n = 400;
    for (let i = 0; i < n; i++) {
      if (i % 100 === 99) yield;
      const y = 1 - (i + 0.5) / n * 1.55; const az = ((i * 2.39996) % (PI * 2)) - PI; if (y < Hair.line(az, { ...soft, burn: female ? -0.25 : 0 }) + 0.02 || (hat && y > 0.6)) continue;
      const r = Math.sqrt(1 - y * y); const d = v3(Math.sin(az) * r, y, Math.cos(az) * r); const up = hat ? 1.08 : 1.1 + 0.16 * sm(-0.3, 0.6, y) + (female ? 0.08 : 0) + rnd() * 0.07; const c = H.at(d, up);
      const e1 = new Vector3().crossVectors(d, v3(0.3, 1, 0.2)).normalize(); const e2 = new Vector3().crossVectors(d, e1); const ph = rnd() * 6; const R = 0.075 + rnd() * 0.05; const pts = [];
      for (let k = 0; k <= 11; k++) { const a = ph + k * 0.78; pts.push(c.clone().addScaledVector(e1, Math.cos(a) * R).addScaledVector(e2, Math.sin(a) * R).addScaledVector(d, -0.09 + k * 0.02)); }
      H.tuft(pts, 0.082, { flat: 0.9, vary: 0.5 });
    }
  } else if (style === 5) { // bob mái ngang
    yield; H.cap({ burn: -0.1, nape: -0.55 });
    yield; yield* H.groom({ burn: -0.12, nape: -0.55, front: 0.6, n: 420, skip: (d) => hatSkip(d) || (d.z > 0.5 && d.y < 0.66 && Math.abs(d.x) < 0.5), w: 0.18, seg: 13, hang: -0.15, mess: 0.05, blunt: true, len: (d) => 1.0 + Math.acos(cl(-d.y, -1, 1)) * 0.66, lift: flatLift((t) => 1.06 + 0.15 * Math.min(1, t * 3)),
      F: (d) => (d.z > 0 ? v3((d.x >= 0 ? 1 : -1) * 1.5, -0.7, -0.75) : v3(d.x * 1.2, -1, d.z * 0.5)), fall: (p, t) => { if (t > 0.75) p.x *= 0.985; } });
    if (!hat) for (let i = -9; i <= 9; i++) { const x = i / 9 * 0.62; H.grow(v3(x * 0.72, 0.9, 0.42).normalize(), 1.0 - Math.abs(x) * 0.08, { w: 0.115, blunt: true, mess: 0.03, F: (d) => v3(x * 0.55, -0.75, 0.5), lift: (t) => 1.09 + 0.05 * Math.sin(t * PI) }); }
  } else if (style === 6) { // rẽ ngôi, chải bóng
    yield; H.cap(soft);
    const px = 0.38;
    yield; yield* H.groom({ ...soft, n: 440, skip: hatSkip, w: (d) => (d.y > 0.35 ? 0.16 : 0.11), mess: 0.08, len: (d) => (d.y > 0.35 ? 1.3 - 0.75 * Math.max(0, Math.abs(d.x) - 0.25) : 0.42), lift: flatLift((t, d) => 1.05 + (d.y > 0.35 && d.x < px ? 0.16 * Math.sin(Math.min(1, t * 0.9 + 0.1) * PI) : 0.03)),
      F: (d, d0) => (d0.y <= 0.35 ? v3(0, -1, -0.3) : d0.x > px ? v3(1, -0.8, -0.45) : v3(-1, 0.05 - Math.max(0, -d.x) * 0.9, -0.3)) });
  }
  if (hat && (style === 0 || style === 1 || style === 6)) yield* H.groom({ ...soft, n: 260, skip: (d) => d.y > 0.5, w: 0.11, len: () => 0.34, F: () => v3(0, -1, -0.2), lift: () => 1.04 });
  return true;
}
