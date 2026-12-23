// CardInstancer: MỌI lá bài (cả mặt trước lẫn lưng) vẽ bằng MỘT InstancedMesh → 1 draw call
// (thêm 1 cho bóng đổ). Mỗi lá có:
//   instanceMatrix  — vị trí/xoay/cỡ
//   atlasIndex      — ô mặt trước trong atlas (mặt sau luôn là ô lưng bài — shader nhận ra mặt sau qua UV)
//   cardFx (vec4)   — x: viền sáng (glow) · y: nhấp nhô (bob) · z: làm mờ (lá không đánh được) · w: nhịp nháy
//   cardTint (vec4) — rgb: màu viền nhóm (phỏm) · a: 0 = không viền, 1 = có viền, +2 = lá đã ăn (giấy vàng + huy hiệu ĂN)
//   cardShine       — thời điểm (uTime) bắt đầu vệt sáng quét chéo qua mặt lá (thắng ván); 0 = không
// Lá có độ dày: mặt trước (z+), mặt sau (z−, uv.y + 2) và dải mép giấy (uv.x < 0) gộp chung một hình.
// Nhấp nhô + nhịp nháy chạy trong shader theo uTime → không phải cập nhật ma trận mỗi khung hình.
import {
  InstancedMesh, MeshStandardMaterial, ShapeGeometry, Shape, InstancedBufferAttribute,
  DynamicDrawUsage, FrontSide, BufferGeometry, Matrix4, Quaternion, Euler, Vector3, Float32BufferAttribute,
} from 'three';
import { COLS, ROWS, BACK, BADGE_EAT } from './atlas.js';

export const CARD_RATIO = 1.4; // cao / rộng (giống lá DOM)
export const CARD_THICK = 0.02; // độ dày so với bề rộng (lá 60px ≈ 1,2px — thấy được khi lá lật / bay nghiêng)

/** Hình chữ nhật bo góc 1 × 1.4 (bo .1 như --r của lá DOM), UV phủ 0..1. */
export function cardGeometry(segments = 4) {
  const w = 1, h = CARD_RATIO, r = 0.1;
  const s = new Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const geo = new ShapeGeometry(s, segments);
  // ShapeGeometry lấy UV = toạ độ → đổi về 0..1
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return geo;
}

/**
 * Lá có độ dày: ghép mặt trước, mặt sau (đảo chiều tam giác) và dải mép theo đường viền bo góc.
 * Đánh dấu bằng UV để shader biết đang vẽ phần nào: mặt sau uv.y ∈ [2, 3], mép uv = (−1, t).
 */
export function thickCardGeometry(segments = 4, thick = CARD_THICK) {
  const face = cardGeometry(segments);
  const fp = face.attributes.position;
  const fu = face.attributes.uv;
  const idx = face.index.array;
  const pos = [];
  const nor = [];
  const uvs = [];
  const ind = [];
  const h = thick / 2;
  // mặt trước
  for (let i = 0; i < fp.count; i++) { pos.push(fp.getX(i), fp.getY(i), h); nor.push(0, 0, 1); uvs.push(fu.getX(i), fu.getY(i)); }
  for (let i = 0; i < idx.length; i += 3) ind.push(idx[i], idx[i + 1], idx[i + 2]);
  // mặt sau (nhìn từ phía −z)
  const b0 = fp.count;
  for (let i = 0; i < fp.count; i++) { pos.push(fp.getX(i), fp.getY(i), -h); nor.push(0, 0, -1); uvs.push(fu.getX(i), fu.getY(i) + 2); }
  for (let i = 0; i < idx.length; i += 3) ind.push(b0 + idx[i], b0 + idx[i + 2], b0 + idx[i + 1]);
  // mép: các đỉnh trên đường viền, xếp theo góc quanh tâm
  const outline = [];
  for (let i = 0; i < fp.count; i++) {
    const x = fp.getX(i); const y = fp.getY(i);
    if (Math.abs(x) > 0.4 || Math.abs(y) > CARD_RATIO / 2 - 0.1) outline.push([x, y]);
  }
  outline.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  const s0 = pos.length / 3;
  outline.forEach(([x, y], k) => {
    const len = Math.hypot(x, y) || 1;
    pos.push(x, y, h, x, y, -h);
    nor.push(x / len, y / len, 0, x / len, y / len, 0);
    uvs.push(-1, k / outline.length, -1, k / outline.length);
  });
  for (let k = 0; k < outline.length; k++) {
    const a = s0 + k * 2;
    const b = s0 + ((k + 1) % outline.length) * 2;
    ind.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  g.setIndex(ind);
  face.dispose();
  return g;
}

export class CardInstancer {
  /**
   * @param {Texture} atlas   texture atlas (13 × 5 ô)
   * @param {number} max      số lá tối đa cùng lúc
   * @param {object} uTime    uniform dùng chung { value: giây }
   */
  constructor(atlas, max = 192, uTime = { value: 0 }) {
    this.max = max;
    this.uTime = uTime;
    const geo = thickCardGeometry();
    this.shineAttr = new InstancedBufferAttribute(new Float32Array(max), 1);
    this.shineAttr.setUsage(DynamicDrawUsage);
    this.atlasAttr = new InstancedBufferAttribute(new Float32Array(max), 1);
    this.fxAttr = new InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.atlasAttr.setUsage(DynamicDrawUsage);
    this.tintAttr = new InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.fxAttr.setUsage(DynamicDrawUsage);
    this.tintAttr.setUsage(DynamicDrawUsage);
    geo.setAttribute('atlasIndex', this.atlasAttr);
    geo.setAttribute('cardFx', this.fxAttr);
    geo.setAttribute('cardTint', this.tintAttr);
    geo.setAttribute('cardShine', this.shineAttr);

    // giấy hơi bóng (roughness thấp vừa phải): lá nghiêng / lật sẽ loé sáng nhẹ theo đèn
    const mat = new MeshStandardMaterial({ map: atlas, roughness: 0.4, metalness: 0.02, side: FrontSide });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.uTime;
      shader.uniforms.uCells = { value: [COLS, ROWS] };
      shader.uniforms.uBack = { value: BACK };
      shader.uniforms.uBadge = { value: BADGE_EAT };
      // ---- vertex: truyền chỉ số atlas + hiệu ứng; nhấp nhô theo trục "lên" của màn hình ----
      shader.vertexShader = `
        attribute float atlasIndex;
        attribute vec4 cardFx;
        attribute vec4 cardTint;
        attribute float cardShine;
        uniform float uTime;
        varying float vAtlas;
        varying vec4 vFx;
        varying vec4 vTint;
        varying vec2 vCardUv;
        varying float vShine;
        ${shader.vertexShader}`
        .replace('#include <uv_vertex>', `#include <uv_vertex>
          vAtlas = atlasIndex;
          vFx = cardFx;
          vTint = cardTint;
          vShine = cardShine;
          vCardUv = uv;`)
        .replace('#include <project_vertex>', `
          vec4 mvPosition = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            mvPosition = instanceMatrix * mvPosition;
          #endif
          // nhấp nhô 0..5px, mỗi lá lệch nhịp theo chỉ số atlas
          mvPosition.y += cardFx.y * 5.0 * (0.5 + 0.5 * sin(uTime * 3.2 + atlasIndex * 1.7));
          mvPosition = modelViewMatrix * mvPosition;
          gl_Position = projectionMatrix * mvPosition;`);
      // ---- fragment: đọc đúng ô trong atlas; mặt sau = lưng bài ----
      shader.fragmentShader = `
        uniform float uTime;
        uniform vec2 uCells;
        uniform float uBack;
        uniform float uBadge;
        varying float vAtlas;
        varying vec4 vFx;
        varying vec4 vTint;
        varying vec2 vCardUv;
        varying float vShine;
        vec2 cellUv(float idx, vec2 cuv) {
          cuv = mix(vec2(0.004), vec2(0.996), cuv);           // chừa nửa texel: không lem sang ô bên cạnh
          // vAtlas được nội suy qua tam giác → có thể là 25.9999: làm tròn trước, rồi tách hàng / cột
          // bằng phép trừ (mod / chia số thực ở biên bội số 13 rơi sang ô bên cạnh → lá Át bị lẫn)
          idx = floor(idx + 0.5);
          float row = floor((idx + 0.5) / uCells.x);
          float col = idx - row * uCells.x;
          return (cuv + vec2(col, uCells.y - 1.0 - row)) / uCells;
        }
        ${shader.fragmentShader}`
        .replace('#include <map_fragment>', `
          bool isEdge = vCardUv.x < -0.5;
          bool front = !isEdge && vCardUv.y < 1.5;
          float idx = front ? vAtlas : uBack;
          vec2 cuv = vec2(vCardUv.x, front ? vCardUv.y : vCardUv.y - 2.0);
          if (!front) cuv.x = 1.0 - cuv.x;                     // mặt sau nhìn từ phía kia: lật ngang lại
          vec4 texel = isEdge ? vec4(0.93, 0.89, 0.80, 1.0) : texture2D(map, cellUv(idx, cuv));
          if (isEdge) texel.rgb *= 0.86 + 0.14 * sin(vCardUv.y * 6.2832 * 3.0); // mép giấy: lớp giấy ép
          float eaten = step(1.5, vTint.a);
          float edgeOn = vTint.a - 2.0 * eaten;
          if (front && eaten > 0.5) {
            // lá đã ăn: giấy vàng (như lá DOM) + huy hiệu "ĂN" dưới góc trên-trái
            texel.rgb *= mix(vec3(1.0, 0.97, 0.82), vec3(0.98, 0.86, 0.55), 1.0 - vCardUv.y);
            vec2 b = (vCardUv - vec2(0.05, 0.465)) / vec2(0.27, 0.105);
            if (b.x > 0.0 && b.x < 1.0 && b.y > 0.0 && b.y < 1.0) {
              vec4 bt = texture2D(map, cellUv(uBadge, b));
              texel.rgb = mix(texel.rgb, bt.rgb, bt.a);
            }
          }
          if (front && edgeOn > 0.0) {
            // viền màu nhóm phỏm: viền mảnh quanh lá + dải đậm ở mép dưới (giống lá DOM)
            vec2 e = min(vCardUv, 1.0 - vCardUv) * vec2(1.0, 1.4);
            float ring = 1.0 - smoothstep(0.022, 0.034, min(e.x, e.y));
            float band = 1.0 - smoothstep(0.05, 0.062, vCardUv.y * 1.4);
            texel.rgb = mix(texel.rgb, vTint.rgb, max(ring, band) * edgeOn);
          }
          diffuseColor *= texel;
          // lá không đánh được: xám + tối bớt
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lum), 0.55 * vFx.z) * (1.0 - 0.4 * vFx.z);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          // viền vàng phát sáng (lá đang chọn / gợi ý / vừa đánh) — cả mặt sau và mép lá
          vec2 luv = vCardUv.x < -0.5 ? vec2(0.0) : vec2(vCardUv.x, mod(vCardUv.y, 2.0));
          vec2 e2 = min(luv, 1.0 - luv) * vec2(1.0, 1.4);
          float edge = 1.0 - smoothstep(0.0, 0.075, min(e2.x, e2.y));
          float pulse = mix(1.0, 0.55 + 0.45 * sin(uTime * 4.0), vFx.w);
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.25) * vFx.x * pulse * (edge * 1.6 + 0.08);
          totalEmissiveRadiance += diffuseColor.rgb * 0.16; // giấy tự sáng nhẹ: giữ màu kem như lá DOM
          // vệt sáng quét chéo (thắng ván): dải sáng chạy từ góc dưới-trái lên góc trên-phải trong 0,7 giây
          if (vShine > 0.0 && vCardUv.x >= 0.0) {
            float st = (uTime - vShine) / 0.7;
            if (st > 0.0 && st < 1.0) {
              float d = (luv.x + luv.y / 1.4) * 0.5 - (st * 1.5 - 0.25);
              totalEmissiveRadiance += vec3(1.0, 0.92, 0.62) * exp(-d * d * 180.0) * 0.9 * sin(st * 3.14159);
            }
          }`);
    };
    mat.customProgramCacheKey = () => 'vct-card-v4';
    this.material = mat;

    this.mesh = new InstancedMesh(geo, mat, max);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.mesh.frustumCulled = false; // lá bay khắp nơi; bounding sphere của InstancedMesh không tự cập nhật
    this.mesh.count = 0;             // CHỈ vẽ đúng số lá đang có
    this.owners = [];                // owners[i] = trạng thái lá đang giữ ô i

    this._m = new Matrix4();
    this._q = new Quaternion();
    this._e = new Euler(0, 0, 0, 'XYZ');
    this._p = new Vector3();
    this._s = new Vector3();
  }

  /** Cấp một ô instance cho lá `card` (card.idx được gán). */
  alloc(card) {
    if (this.mesh.count >= this.max) return false;
    const i = this.mesh.count++;
    this.owners[i] = card;
    card.idx = i;
    this.write(card);
    return true;
  }

  /** Trả ô của lá: chuyển lá cuối vào chỗ trống để các ô luôn liền nhau [0, count). */
  free(card) {
    const i = card.idx;
    if (i == null || i < 0 || this.owners[i] !== card) return;
    const last = this.mesh.count - 1;
    if (i !== last) {
      const mover = this.owners[last];
      this.owners[i] = mover;
      mover.idx = i;
      this.write(mover);
    }
    this.owners[last] = null;
    this.mesh.count = last;
    card.idx = -1;
    this.dirty = true;
  }

  /** Ghi trạng thái lá vào buffer (không gửi GPU ngay — gọi flush() một lần mỗi khung hình). */
  write(c) {
    const i = c.idx;
    if (i == null || i < 0) return;
    this._e.set(c.rx, c.ry, c.rz);
    this._q.setFromEuler(this._e);
    this._p.set(c.x, c.y, c.z);
    const s = Math.max(0.0001, c.s);
    this._s.set(s, s, s);
    this._m.compose(this._p, this._q, this._s);
    this.mesh.setMatrixAt(i, this._m);
    this.atlasAttr.array[i] = c.atlas;
    const f = this.fxAttr.array;
    f[i * 4] = c.glow || 0;
    f[i * 4 + 1] = c.bob || 0;
    f[i * 4 + 2] = c.dim || 0;
    f[i * 4 + 3] = c.pulse || 0;
    const t = this.tintAttr.array;
    const tint = c.tint;
    t[i * 4] = tint ? tint[0] : 0;
    t[i * 4 + 1] = tint ? tint[1] : 0;
    t[i * 4 + 2] = tint ? tint[2] : 0;
    t[i * 4 + 3] = (tint ? 1 : 0) + (c.eaten ? 2 : 0);
    this.shineAttr.array[i] = c.shineAt || 0;
    this.dirty = true;
  }

  /** Ghi lại mọi lá (khi đang có animation). */
  writeAll() {
    for (let i = 0; i < this.mesh.count; i++) this.write(this.owners[i]);
  }

  /** Báo GPU cập nhật — chỉ khi có thay đổi. */
  flush() {
    if (!this.dirty) return;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.atlasAttr.needsUpdate = true;
    this.fxAttr.needsUpdate = true;
    this.tintAttr.needsUpdate = true;
    this.shineAttr.needsUpdate = true;
    this.dirty = false;
  }

  get count() { return this.mesh.count; }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}
