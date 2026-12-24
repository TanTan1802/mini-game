// "Tiệm may" cho nhân vật 3D: cắt lớp vải từ lưới bao quanh người theo các mặt phẳng (tay áo, gấu, cổ…), nới rộng, gấp mép,
// rồi in hoạ tiết bằng ảnh chiếu thẳng từ phía trước / phía sau.
import { BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute, SRGBColorSpace } from 'three';
import { pen, byteTexture } from './bytes.js';

export const BOX = { x: 6.2, y0: -8.6, y1: 8, w: 1152, h: 768 };

/** Thông tin mỗi đỉnh của dáng người: tay (0 vai → 1 cổ tay), phần tay/đầu */
export function measure(H, fig) {
  const b = H.bone; const J = fig.joints; const n = H.n; const P = fig.pos;
  const armT = new Float32Array(n); const armW = new Float32Array(n);
  const isArm = new Uint8Array(H.bones.length); H.bones.forEach(([name], i) => { isArm[i] = /^(arm|fore|twist|hand|f\d)/.test(name) ? 1 : 0; });
  const S = J[b.armL]; const E = J[b.handL]; const d = [E[0] - S[0], E[1] - S[1], E[2] - S[2]]; const l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  for (let i = 0; i < n; i++) {
    armT[i] = ((Math.abs(P[i * 3]) - S[0]) * d[0] + (P[i * 3 + 1] - S[1]) * d[1] + (P[i * 3 + 2] - S[2]) * d[2]) / l2;
    for (let k = 0; k < 4; k++) if (isArm[H.skinI[i * 4 + k]]) armW[i] += H.skinW[i * 4 + k] / 255;
  }
  return { armT, armW, armL: Math.sqrt(l2) };
}

/** Pháp tuyến đỉnh của một phần lưới tứ giác */
export function normals(P, Q, n) {
  const N = new Float32Array(n * 3);
  for (let i = 0; i < Q.length; i += 4) {
    const a = Q[i] * 3; const b = Q[i + 1] * 3; const c = Q[i + 2] * 3; const d = Q[i + 3] * 3;
    const ux = P[c] - P[a]; const uy = P[c + 1] - P[a + 1]; const uz = P[c + 2] - P[a + 2]; const vx = P[d] - P[b]; const vy = P[d + 1] - P[b + 1]; const vz = P[d + 2] - P[b + 2];
    const x = uy * vz - uz * vy; const y = uz * vx - ux * vz; const z = ux * vy - uy * vx;
    for (let k = 0; k < 4; k++) { const o = Q[i + k] * 3; if (k === 3 && Q[i + 3] === Q[i + 2]) continue; N[o] += x; N[o + 1] += y; N[o + 2] += z; }
  }
  for (let i = 0; i < n * 3; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
  return N;
}

/**
 * May một món đồ.
 * o.quads: phần lưới nguồn; o.f(i, x, y, z): giữ vải ở nơi f > 0; o.off(i,x,y,z): độ nới; o.smooth: số lượt là phẳng;
 * o.move(p, i): chỉnh dáng sau khi nới; o.hem: bề rộng mép gấp; o.bone: gắn cứng vào một xương.
 */
export function sew(H, fig, o) {
  const Q = o.quads; const n = H.n; const P = fig.pos.slice(); const src = fig.pos;
  if (o.smooth) { // là phẳng: trung bình với các đỉnh kề
    const nb = new Map(); const link = (a, b) => { let s = nb.get(a); if (!s) nb.set(a, s = new Set()); s.add(b); };
    for (let i = 0; i < Q.length; i += 4) for (let k = 0; k < 4; k++) { const a = Q[i + k]; const b = Q[i + (k + 1) % 4]; if (a !== b) { link(a, b); link(b, a); } }
    for (let it = 0; it < o.smooth; it++) { const S = P.slice(); for (const [v, s] of nb) { if (s.size < 4) continue; for (let a = 0; a < 3; a++) { let m = 0; for (const w of s) m += S[w * 3 + a]; P[v * 3 + a] = S[v * 3 + a] * 0.5 + m / s.size * 0.5; } } }
  }
  const N = normals(P, Q, n); const used = new Set(Q); const F = new Float32Array(n); const p = [0, 0, 0];
  for (const i of used) {
    const a = i * 3; const k = o.off(i, src[a], src[a + 1], src[a + 2]); F[i] = o.f(i, src[a], src[a + 1], src[a + 2]);
    p[0] = P[a] + N[a] * k; p[1] = P[a + 1] + N[a + 1] * k; p[2] = P[a + 2] + N[a + 2] * k; if (o.move) o.move(p, i, src[a + 1]); P[a] = p[0]; P[a + 1] = p[1]; P[a + 2] = p[2];
  }
  // ---- cắt theo f = 0 ----
  const V = []; const at = new Map(); const tri = [];
  const vert = (i) => { let k = at.get(i); if (k === undefined) { at.set(i, k = V.length); const w = {}; for (let j = 0; j < 4; j++) { const q = H.skinW[i * 4 + j]; if (q) w[H.skinI[i * 4 + j]] = (w[H.skinI[i * 4 + j]] || 0) + q / 255; } V.push({ p: [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], w, r: [src[i * 3], src[i * 3 + 1], src[i * 3 + 2]] }); } return k; };
  const cut = (i, j) => { const key = i < j ? i + '_' + j : j + '_' + i; let k = at.get(key); if (k === undefined) { const A = V[vert(i)]; const B = V[vert(j)]; const t = F[i] / (F[i] - F[j]); const mix = (a, b) => a.map((x, q) => x + (b[q] - x) * t); const w = {}; for (const b in A.w) w[b] = A.w[b] * (1 - t); for (const b in B.w) w[b] = (w[b] || 0) + B.w[b] * t; at.set(key, k = V.length); V.push({ p: mix(A.p, B.p), w, r: mix(A.r, B.r), e: true }); } return k; };
  const edges = [];
  const clip = (a, b, c) => {
    const T = [a, b, c]; const out = []; let e0 = -1; let e1 = -1;
    for (let k = 0; k < 3; k++) { const i = T[k]; const j = T[(k + 1) % 3]; if (F[i] > 0) out.push(vert(i)); if ((F[i] > 0) !== (F[j] > 0)) { const x = cut(i, j); out.push(x); if (F[i] > 0) e0 = x; else e1 = x; } }
    if (out.length < 3) return; for (let k = 1; k < out.length - 1; k++) tri.push(out[0], out[k], out[k + 1]);
    if (e0 >= 0 && e1 >= 0 && e0 !== e1) edges.push([e0, e1]);
  };
  for (let i = 0; i < Q.length; i += 4) { clip(Q[i], Q[i + 1], Q[i + 2]); if (Q[i + 3] !== Q[i + 2]) clip(Q[i], Q[i + 2], Q[i + 3]); }
  return { V, tri, edges };
}

const nrm = (V, tri) => {
  const N = V.map(() => [0, 0, 0]);
  for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [V[tri[i]].p, V[tri[i + 1]].p, V[tri[i + 2]].p]; const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (let k = 0; k < 3; k++) for (let q = 0; q < 3; q++) N[tri[i + k]][q] += x[q]; }
  N.forEach((n) => { const l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; });
  return N;
};

/** Gấp mép: cuộn đường cắt vào trong một đoạn để vải có độ dày */
export function hem(S, d = 0.07) {
  const N = nrm(S.V, S.tri); const inn = new Map();
  const mk = (i) => { let k = inn.get(i); if (k === undefined) { const v = S.V[i]; inn.set(i, k = S.V.length); S.V.push({ p: v.p.map((x, q) => x - N[i][q] * d), w: v.w, r: v.r, dark: 1 }); } return k; };
  for (const [a, b] of S.edges) { const A = mk(a); const B = mk(b); const a2 = S.V.length; S.V.push({ ...S.V[a] }, { ...S.V[b] }); S.tri.push(a2, B, a2 + 1, a2, A, B); }
  return S;
}

/** Các vòng mép vải (cổ, tay, gấu), mỗi vòng là danh sách đỉnh theo thứ tự */
export function loops(S) {
  const nx = new Map(S.edges.map(([a, b]) => [a, b])); const out = [];
  while (nx.size) { const s = nx.keys().next().value; const l = []; let c = s; while (nx.has(c)) { l.push(c); const t = nx.get(c); nx.delete(c); c = t; } if (l.length > 5) out.push(l); }
  return out;
}

/** Vuốt mượt các đường cắt */
export function relax(S, it = 5) { for (const l of loops(S)) for (let k = 0; k < it; k++) { const o = l.map((i) => S.V[i].p.slice()); l.forEach((i, j) => { const a = o[(j + l.length - 1) % l.length]; const b = o[(j + 1) % l.length]; for (let q = 0; q < 3; q++) S.V[i].p[q] = o[j][q] * 0.5 + (a[q] + b[q]) * 0.25; }); } return S; }

/** Dựng cổ áo từ vòng cổ: rows = [[lên, ra ngoài], …]; gap: góc hở trước ngực */
export function collar(S, loop, rows, o = {}) {
  const V = S.V; const c = [0, 0, 0]; loop.forEach((i) => V[i].p.forEach((x, q) => { c[q] += x / loop.length; }));
  const at = loop.map((i) => { const p = V[i].p; return { a: Math.atan2(p[0] - c[0], p[2] - c[2]), r: Math.hypot(p[0] - c[0], p[2] - c[2]), y: p[1], w: V[i].w }; });
  // vòng cổ vải lởm chởm theo ô lưới: lấy trung bình mềm quanh từng góc thành một vòng trơn, chia đều
  const n = 56; const gap = o.gap || 0; const base = V.length; const R = rows.length; const PI2 = Math.PI * 2;
  for (let k = 0; k <= n; k++) {
    const az = gap + (PI2 - gap * 2) * k / n; let W = 0; let r = 0; let y = 0; const w = {};
    for (const q of at) { let d = Math.abs(q.a - az) % PI2; if (d > Math.PI) d = PI2 - d; const g = Math.exp(-d * d / 0.05) + 1e-9; W += g; r += q.r * g; y += q.y * g; for (const b in q.w) w[b] = (w[b] || 0) + q.w[b] * g; }
    r /= W; y /= W; const front = (1 + Math.cos(az)) / 2; const off = Math.min(az, PI2 - az); const ux = Math.sin(az); const uz = Math.cos(az);
    const round = o.round ? 1 - Math.exp(-(((off - gap) / 0.13) ** 2)) : 1; // bo tròn hai đầu ve cổ
    rows.forEach(([up, outw, col], j) => {
      const pt = o.point && j === R - 1 ? o.point * Math.exp(-((off - gap - 0.25) ** 2) / 0.06) : 0; const h = up > 0 ? up * (1 - (o.dip || 0) * front) * (0.45 + 0.55 * round) : up;
      V.push({ p: [c[0] + ux * (r + outw), y + h - pt, c[2] + uz * (r + outw) + pt * 0.12], w, r: [0, -99, 0], col: col || o.col });
    });
  }
  for (let a = 0; a < n; a++) for (let j = 0; j < R - 1; j++) { const p = base + a * R + j; S.tri.push(p, p + 1, p + R, p + R, p + 1, p + R + 1); }
}

/** Lưới cuối cùng: tách mặt trước / mặt sau để in vải */
export function finish(S, color) {
  const N = nrm(S.V, S.tri); const pos = []; const nor = []; const uv = []; const si = []; const sw = []; const col = []; const ix = []; const at = new Map();
  const add = (i, back) => {
    const key = i * 2 + back; let k = at.get(key); if (k !== undefined) return k; at.set(key, k = pos.length / 3); const v = S.V[i];
    pos.push(...v.p); nor.push(...N[i]);
    const plain = v.r[1] < -50; const x = (v.r[0] + BOX.x) / (BOX.x * 4) + (back ? 0.5 : 0); const y = (v.r[1] - BOX.y0) / (BOX.y1 - BOX.y0); uv.push(plain ? 0.004 : x, plain ? 0.996 : y);
    const c = v.col || color || [1, 1, 1]; const d = v.dark ? 0.55 : 1; col.push(c[0] * d, c[1] * d, c[2] * d);
    const w = Object.entries(v.w).sort((a, b) => b[1] - a[1]).slice(0, 4); const s = w.reduce((a, b) => a + b[1], 0) || 1; for (let j = 0; j < 4; j++) { si.push(w[j] ? +w[j][0] : 0); sw.push(w[j] ? w[j][1] / s : 0); }
    return k;
  };
  for (let i = 0; i < S.tri.length; i += 3) { const T = [S.tri[i], S.tri[i + 1], S.tri[i + 2]]; const back = N[T[0]][2] + N[T[1]][2] + N[T[2]][2] < 0 ? 1 : 0; ix.push(...T.map((t) => add(t, back))); }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setAttribute('color', new Float32BufferAttribute(col, 3));
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.setIndex(ix);
  return g;
}

/** Vẽ ảnh vải: draw(g, back) theo toạ độ người (y hướng lên). Trả về null khi không có canvas (chạy test). */
export function print(draw, folds) {
  if (typeof document === 'undefined') return null;
  const cv = sheet(draw, '#ffffff');
  if (folds) { const f = sheet(folds, '#808080'); const g = pen(cv); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.75; g.drawImage(f, 0, 0); f.width = f.height = 0; } // nếp vải tô thẳng vào màu áo
  const t = byteTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function sheet(draw, base) {
  const cv = document.createElement('canvas'); cv.width = BOX.w; cv.height = BOX.h; const g = pen(cv); g.fillStyle = base; g.fillRect(0, 0, BOX.w, BOX.h);
  const sx = BOX.w / (BOX.x * 4); const sy = BOX.h / (BOX.y1 - BOX.y0);
  [0, 1].forEach((back) => { g.save(); g.beginPath(); g.rect(back * BOX.w / 2 + (back ? 0 : 0), 0, BOX.w / 2, BOX.h); g.clip(); g.translate(BOX.w / 4 + back * BOX.w / 2, BOX.h * BOX.y1 / (BOX.y1 - BOX.y0)); g.scale(sx, -sy); g.lineCap = g.lineJoin = 'round'; draw(g, !!back); g.restore(); });
  g.fillStyle = base; g.fillRect(0, 0, 12, 10);
  return cv;
}
