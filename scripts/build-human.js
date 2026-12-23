#!/usr/bin/env node
// Rút lưới người của MakeHuman (giấy phép CC0, https://github.com/makehumancommunity/makehuman) thành MỘT tệp nhỏ
// public/models/human.bin: hai dáng nam / nữ trưởng thành, xương rút gọn, biến dạng nét mặt.
// Chỉ cần chạy lại khi muốn đổi dáng người:  node scripts/build-human.js <đường dẫn tới makehuman/data>
const fs = require('fs');
const path = require('path');
const D = process.argv[2];
if (!D) { console.error('Thiếu đường dẫn tới thư mục makehuman/data'); process.exit(1); }

// ---------- Lưới gốc ----------
const V = []; const quads = [];
let grp = '';
const KEEP = [[0, 13379, 'body'], [13380, 13605, 'tongue'], [14598, 14669, 'eyeL'], [14670, 14741, 'eyeR'], [14742, 14991, 'lash'], [14992, 15127, 'teeth'], [15328, 18001, 'tights'], [18002, 18721, 'skirt']];
const partOf = (i) => KEEP.findIndex(([a, b]) => i >= a && i <= b);
const uv = [];
const lashUV = {};
for (const l of fs.readFileSync(path.join(D, '3dobjs/base.obj'), 'utf8').split('\n')) {
  if (l.startsWith('v ')) V.push(l.slice(2).trim().split(/\s+/).map(Number));
  else if (l.startsWith('vt ')) uv.push(l.slice(3).trim().split(/\s+/).map(Number));
  else if (l.startsWith('g ')) grp = l.slice(2).trim();
  else if (l.startsWith('f ')) {
    if (grp.startsWith('joint') || grp === 'helper-genital' || grp === 'helper-hair') continue;
    const c = l.slice(2).trim().split(/\s+/).map((x) => x.split('/').map((y) => y - 1));
    if (grp.includes('eyelashes')) c.forEach(([a, t]) => { lashUV[a] = uv[t]; });
    const q = c.map((x) => x[0]);
    quads.push([partOf(q[0]), q.length === 3 ? [...q, q[2]] : q]);
  }
}
const map = new Int32Array(V.length).fill(-1); const src = [];
KEEP.forEach(([a, b]) => { for (let i = a; i <= b; i++) { map[i] = src.length; src.push(i); } });
const N = src.length;

function target(f) {
  const out = [];
  for (const l of fs.readFileSync(path.join(D, 'targets', f + '.target'), 'utf8').split('\n')) {
    if (!l || l[0] === '#') continue;
    const [i, x, y, z] = l.trim().split(/\s+/).map(Number); out.push([i, x, y, z]);
  }
  return out;
}
const both = (f, k) => [[f.replace('*', 'l'), k], [f.replace('*', 'r'), k]];
const G = (g) => [
  [`macrodetails/asian-${g}-young`, 0.55], [`macrodetails/caucasian-${g}-young`, 0.45],
  [`macrodetails/universal-${g}-young-averagemuscle-averageweight`, 0.55], [`macrodetails/universal-${g}-young-averagemuscle-minweight`, 0.45],
  [`macrodetails/proportions/${g}-young-averagemuscle-averageweight-idealproportions`, 0.8],
  // cách điệu mềm mại nhưng vẫn là người lớn: mắt to hơn, mũi gọn, cằm thon
  ...both('eyes/*-eye-scale-incr', g === 'female' ? 1.25 : 1), ...both('eyes/*-eye-height2-incr', g === 'female' ? 0.8 : 0.9),
  ['nose/nose-scale-horiz-decr', g === 'female' ? 0.45 : 0.15], ['nose/nose-scale-vert-decr', 0.45], ['nose/nose-volume-decr', 0.3], ['nose/nose-point-up', 0.5], ['nose/nose-base-up', 0.3], ['mouth/mouth-trans-up', 0.45], ...both('eyes/*-eye-bag-decr', 1), ['head/head-oval', g === 'female' ? 0.5 : 0.2],
  ...(g === 'female'
    ? [['head/head-invertedtriangular', 0.55], ['chin/chin-bones-decr', 0.5], ['chin/chin-width-decr', 0.4], ['mouth/mouth-lowerlip-volume-incr', 0.5], ['mouth/mouth-upperlip-volume-incr', 0.4], ['mouth/mouth-scale-horiz-decr', 0.15]]
    : [['chin/chin-width-incr', 0.1], ['chin/chin-prominent-incr', 0.3], ['neck/neck-scale-horiz-incr', 0.2], ['head/head-fat-decr', 0.25], ['head/head-scale-horiz-decr', 0.35], ['head/head-invertedtriangular', 0.3], ['chin/chin-height-incr', 0.15], ['nose/nose-width1-decr', 0.4], ...both('cheek/*-cheek-volume-decr', 0.15)]),
];
const skel = JSON.parse(fs.readFileSync(path.join(D, 'rigs/default.mhskel')));
const weights = JSON.parse(fs.readFileSync(path.join(D, 'rigs/default_weights.mhw'))).weights;

// ---------- Xương rút gọn ----------
const bones = [['hips', null, 'spine05'], ['spine', 'hips', 'spine04'], ['chest', 'spine', 'spine02'], ['neck', 'chest', 'neck01'], ['head', 'neck', 'head']];
for (const S of ['L', 'R']) {
  bones.push([`clav${S}`, 'chest', `clavicle.${S}`], [`arm${S}`, `clav${S}`, `upperarm01.${S}`], [`fore${S}`, `arm${S}`, `lowerarm01.${S}`], [`twist${S}`, `fore${S}`, `lowerarm02.${S}`], [`hand${S}`, `twist${S}`, `wrist.${S}`]);
  for (let f = 1; f <= 5; f++) for (let k = 1; k <= 3; k++) bones.push([`f${f}${k}${S}`, k === 1 ? `hand${S}` : `f${f}${k - 1}${S}`, `finger${f}-${k}.${S}`]);
  bones.push([`thigh${S}`, 'hips', `upperleg01.${S}`], [`shin${S}`, `thigh${S}`, `lowerleg01.${S}`], [`foot${S}`, `shin${S}`, `foot.${S}`]);
}
const bi = Object.fromEntries(bones.map((b, i) => [b[0], i]));
function reduce(b) {
  const S = b.slice(-1); const n = b.replace(/\.[LR]$/, '');
  let m;
  if (/^(root|pelvis|spine05)/.test(n)) return 'hips';
  if (/^spine0[34]/.test(n)) return 'spine';
  if (/^(spine0[12]|breast)/.test(n)) return 'chest';
  if (/^neck/.test(n)) return 'neck';
  if (/^(clavicle|shoulder)/.test(n)) return 'clav' + S;
  if (/^upperarm/.test(n)) return 'arm' + S;
  if (n === 'lowerarm01') return 'fore' + S;
  if (n === 'lowerarm02') return 'twist' + S;
  if (/^(wrist|metacarpal)/.test(n)) return 'hand' + S;
  if ((m = n.match(/^finger(\d)-(\d)/))) return `f${m[1]}${m[2]}${S}`;
  if (/^upperleg/.test(n)) return 'thigh' + S;
  if (/^lowerleg/.test(n)) return 'shin' + S;
  if (/^(foot|toe)/.test(n)) return 'foot' + S;
  return 'head';
}
const W = Array.from({ length: V.length }, () => ({}));
for (const b in weights) { const r = bi[reduce(b)]; for (const [v, w] of weights[b]) W[v][r] = (W[v][r] || 0) + w; }

// ---------- Hai dáng người ----------
const HEAD = { female: 1.26, male: 1.24 };
const MORPHS = {
  smile: [['mouth-corner-puller', 1]], open: [['mouth-open', 1]], part: [['mouth-parling', 1]], down: [['mouth-depression', 1]], pucker: [['mouth-pursing', 1]], press: [['mouth-compression', 1]], stretch: [['mouth-depression-retraction', 1]],
  blinkL: [['eye-left-closure', 1]], blinkR: [['eye-right-closure', 1]], wide: [['eye-left-opened-up', 1], ['eye-right-opened-up', 1]], squint: [['eye-left-slit', 1], ['eye-right-slit', 1]],
  browUp: [['eyebrows-left-up', 1], ['eyebrows-right-up', 1]], browDown: [['eyebrows-left-down', 1], ['eyebrows-right-down', 1]], browSad: [['eyebrows-left-inner-up', 1], ['eyebrows-right-inner-up', 1]], browUpL: [['eyebrows-left-extern-up', 1]],
  sneer: [['nose-left-elevation', 1], ['nose-right-elevation', 1]],
};
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const figs = {};
let V0; let BUST; let KNEE;
for (const g of ['female', 'male']) {
  const P = V.map((v) => v.slice());
  for (const [f, k] of G(g)) for (const [i, x, y, z] of target(f)) { P[i][0] += x * k; P[i][1] += y * k; P[i][2] += z * k; }
  if (g === 'female') V0 = P;
  { const yn = [0, 0]; skel.joints[skel.bones.neck01.head].forEach((i) => { yn[0] += P[i][1] / 8; }); P.forEach((p) => { p[0] *= 0.92 + 0.08 * smooth(yn[0], yn[0] + 0.9, p[1]); }); } // vai, thân gọn lại một chút
  const joint = (name) => { const c = [0, 0, 0]; const l = skel.joints[name]; l.forEach((i) => P[i].forEach((v, a) => { c[a] += v / l.length; })); return c; };
  const J = bones.map((b) => joint(skel.bones[b[2]].head));
  // đầu to hơn tỉ lệ thật một chút (kiểu hoạt hình), chuyển dần từ cổ
  if (g === 'female') { BUST = J[bi.armL][1] - 0.95; KNEE = J[bi.shinL][1] + 0.3; }
  const piv = J[bi.head].slice(); const y0 = J[bi.neck][1] + 0.05; const y1 = piv[1] - 0.32; const drop = 0.3;
  const kAt = (y) => 1 + (HEAD[g] - 1) * smooth(y0, y1, y);
  const scale = (p) => { const k = kAt(p[1]); if (Math.abs(p[0]) > 1.6 || k === 1) return p; return [piv[0] + (p[0] - piv[0]) * k, y0 + (p[1] - y0) * k - drop * smooth(y0, y1, p[1]), piv[2] + (p[2] - piv[2]) * k]; };
  const K = P.map((p) => kAt(p[1]));
  J[bi.head] = scale(J[bi.head]);
  const eyes = ['L', 'R'].map((s) => scale(joint(skel.bones[`eye.${s}`].head)));
  const morphs = {};
  for (const m in MORPHS) {
    const acc = {};
    for (const [f, k] of MORPHS[m]) for (const [i, x, y, z] of target('expression/units/asian/' + f)) { if (map[i] < 0) continue; const a = acc[i] = acc[i] || [0, 0, 0]; a[0] += x * k * K[i]; a[1] += y * k * K[i]; a[2] += z * k * K[i]; }
    morphs[m] = Object.entries(acc).filter(([, d]) => Math.hypot(...d) > 0.003).map(([i, d]) => [map[i], d]);
  }
  // mắt to kiểu hoạt hình: phóng vùng quanh mắt, nhạt dần ra ngoài
  const EK = g === 'female' ? 0.34 : 0.32;
  const big = (p, i) => { let q = p; eyes.forEach((e, s) => { const ball = partOf(i) === 2 + s; if (!ball && (Math.sign(p[0]) !== Math.sign(e[0]) || p[2] < e[2] - 0.25)) return; const d = Math.hypot(p[0] - e[0], (p[1] - e[1]) * 1.15); const nz = smooth(0.02, 0.24, Math.abs(p[0])); const k = 1 + EK * (ball ? 1 : (1 - smooth(0.2, 0.62, d)) * nz); q = [e[0] + (p[0] - e[0]) * k, e[1] + (p[1] - e[1]) * k, ball ? e[2] + (p[2] - e[2]) * k : p[2] + EK * 0.17 * nz * (1 - smooth(0.12, 0.5, d))]; }); return q; };
  const eyeK = (i) => { const p = scale(P[i]); return 1 + EK * Math.max(...eyes.map((e) => 1 - smooth(0.2, 0.62, Math.hypot(p[0] - e[0], p[1] - e[1])))); };
  for (const m in morphs) if (/^(blink|wide|squint)/.test(m)) for (const x of morphs[m]) { const k = eyeK(src[x[0]]); x[1] = x[1].map((v) => v * k); }
  figs[g] = { P: src.map((i) => big(scale(P[i]), i)), J, eyes, morphs };
}

// ---------- Ghi tệp ----------
const chunks = []; let off = 0; const head = { n: N, bones: bones.map((b) => [b[0], b[1] ? bi[b[1]] : -1]), parts: {}, buf: {}, figs: {} };
function put(name, arr) { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); const pad = (4 - (off % 4)) % 4; chunks.push(Buffer.alloc(pad), b); off += pad; head.buf[name] = [arr.constructor.name, off, arr.length]; off += b.length; }
KEEP.forEach(([a, b, name], p) => {
  // phần thân luôn nằm dưới quần áo thì bỏ hẳn khỏi tệp: chỉ giữ đầu, cổ, vai, tay, cẳng chân
  const shown = (i) => { const w = W[i]; const arm = ['armL', 'armR', 'foreL', 'foreR', 'twistL', 'twistR', 'handL', 'handR'].reduce((s, b) => s + (w[bi[b]] || 0), 0) + Object.keys(w).filter((b) => /^f\d/.test(bones[b][0])).reduce((s, b) => s + w[b], 0); return arm > 0.4 || V0[i][1] > BUST || V0[i][1] < KNEE; };
  const q = quads.filter((x) => x[0] === p && (name !== 'body' || x[1].some(shown))).flatMap((x) => x[1].map((i) => map[i]));
  head.parts[name] = [map[a], b - a + 1];
  put('q_' + name, Uint16Array.from(q));
});
{ // 4 xương nặng nhất mỗi đỉnh
  const I = new Uint8Array(N * 4); const Q = new Uint8Array(N * 4); let none = 0;
  src.forEach((s, i) => {
    const l = Object.entries(W[s]).sort((a, b) => b[1] - a[1]).slice(0, 4); const sum = l.reduce((a, x) => a + x[1], 0);
    if (!sum) { none++; I[i * 4] = bi.head; Q[i * 4] = 255; return; }
    let left = 255; l.forEach(([b, w], k) => { const v = k === l.length - 1 ? left : Math.min(left, Math.round(w / sum * 255)); I[i * 4 + k] = b; Q[i * 4 + k] = v; left -= v; });
  });
  console.log('đỉnh không có trọng số:', none);
  put('skinI', I); put('skinW', Q);
}
put('lashUV', Float32Array.from(src.slice(head.parts.lash[0], head.parts.lash[0] + head.parts.lash[1]).flatMap((i) => lashUV[i] || [0, 0])));
const SC = 3000; const MS = 12000; head.scale = SC; head.mscale = MS;
for (const g in figs) {
  const f = figs[g];
  put(`${g}_p`, Int16Array.from(f.P.flat().map((v) => { const q = Math.round(v * SC); if (Math.abs(q) > 32767) throw new Error('tràn số ' + v); return q; })));
  for (const m in f.morphs) { put(`${g}_${m}_i`, Uint16Array.from(f.morphs[m].map((x) => x[0]))); put(`${g}_${m}_d`, Int16Array.from(f.morphs[m].flatMap((x) => x[1].map((v) => Math.round(v * MS))))); }
  const r = (p) => p.map((v) => Math.round(v * 1e4) / 1e4);
  head.figs[g] = { joints: f.J.map(r), eyes: f.eyes.map(r), morphs: Object.keys(f.morphs) };
}
let js = Buffer.from(JSON.stringify(head)); js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 32)]);
const len = Buffer.alloc(4); len.writeUInt32LE(js.length);
const out = path.join(__dirname, '..', 'public', 'models', 'human.bin');
fs.mkdirSync(path.dirname(out), { recursive: true });
const all = Buffer.concat([len, js, ...chunks]);
fs.writeFileSync(out, all);
console.log(`✅ ${out}: ${(all.length / 1024).toFixed(0)} KB, nén ${(require('zlib').gzipSync(all).length / 1024).toFixed(0)} KB, ${N} đỉnh, ${bones.length} xương`);
