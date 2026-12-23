// CardInstancer: MỌI lá bài (cả mặt trước lẫn lưng) vẽ bằng MỘT InstancedMesh → 1 draw call
// (thêm 1 cho bóng đổ). Mỗi lá có:
//   instanceMatrix  — vị trí/xoay/cỡ
//   atlasIndex      — ô mặt trước trong atlas (mặt sau luôn là ô lưng bài: shader chọn theo gl_FrontFacing)
//   cardFx (vec4)   — x: viền sáng (glow) · y: nhấp nhô (bob) · z: làm mờ (lá không đánh được) · w: nhịp nháy
//   cardTint (vec4) — rgb: màu viền nhóm (phỏm) · a: 0 = không viền, 1 = có viền, +2 = lá đã ăn (giấy vàng + huy hiệu ĂN)
// Nhấp nhô + nhịp nháy chạy trong shader theo uTime → không phải cập nhật ma trận mỗi khung hình.
import {
  InstancedMesh, MeshStandardMaterial, ShapeGeometry, Shape, InstancedBufferAttribute,
  DynamicDrawUsage, DoubleSide, Matrix4, Quaternion, Euler, Vector3, Float32BufferAttribute,
} from 'three';
import { COLS, ROWS, BACK, BADGE_EAT } from './atlas.js';

export const CARD_RATIO = 1.4; // cao / rộng (giống lá DOM)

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

export class CardInstancer {
  /**
   * @param {Texture} atlas   texture atlas (13 × 5 ô)
   * @param {number} max      số lá tối đa cùng lúc
   * @param {object} uTime    uniform dùng chung { value: giây }
   */
  constructor(atlas, max = 192, uTime = { value: 0 }) {
    this.max = max;
    this.uTime = uTime;
    const geo = cardGeometry();
    this.atlasAttr = new InstancedBufferAttribute(new Float32Array(max), 1);
    this.fxAttr = new InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.atlasAttr.setUsage(DynamicDrawUsage);
    this.tintAttr = new InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.fxAttr.setUsage(DynamicDrawUsage);
    this.tintAttr.setUsage(DynamicDrawUsage);
    geo.setAttribute('atlasIndex', this.atlasAttr);
    geo.setAttribute('cardFx', this.fxAttr);
    geo.setAttribute('cardTint', this.tintAttr);

    const mat = new MeshStandardMaterial({ map: atlas, roughness: 0.5, metalness: 0.02, side: DoubleSide });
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
        uniform float uTime;
        varying float vAtlas;
        varying vec4 vFx;
        varying vec4 vTint;
        varying vec2 vCardUv;
        ${shader.vertexShader}`
        .replace('#include <uv_vertex>', `#include <uv_vertex>
          vAtlas = atlasIndex;
          vFx = cardFx;
          vTint = cardTint;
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
          float idx = gl_FrontFacing ? vAtlas : uBack;
          vec2 cuv = vCardUv;
          if (!gl_FrontFacing) cuv.x = 1.0 - cuv.x;          // mặt sau nhìn từ phía kia: lật ngang lại
          vec4 texel = texture2D(map, cellUv(idx, cuv));
          bool front = gl_FrontFacing;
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
          // viền vàng phát sáng (lá đang chọn / gợi ý / vừa đánh)
          vec2 e2 = min(vCardUv, 1.0 - vCardUv) * vec2(1.0, 1.4);
          float edge = 1.0 - smoothstep(0.0, 0.075, min(e2.x, e2.y));
          float pulse = mix(1.0, 0.55 + 0.45 * sin(uTime * 4.0), vFx.w);
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.25) * vFx.x * pulse * (edge * 1.6 + 0.08);
          totalEmissiveRadiance += diffuseColor.rgb * 0.16; // giấy tự sáng nhẹ: giữ màu kem như lá DOM`);
    };
    mat.customProgramCacheKey = () => 'vct-card-v3';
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
    this.dirty = false;
  }

  get count() { return this.mesh.count; }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}
