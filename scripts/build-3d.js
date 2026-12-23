#!/usr/bin/env node
'use strict';
// Gói bàn chơi 3D (src/table3d/*.js + three + gsap) thành MỘT file cho trình duyệt:
//   node scripts/build-3d.js   →  public/js/table3d-engine.js
// Chỉ lấy phần Three.js thật sự dùng (tree-shaking) và nén lại. File được commit sẵn để server
// và bản GitHub Pages không cần bước build; test kiểm tra file luôn khớp với mã nguồn.
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'js', 'table3d-engine.js');

function build() {
  const esbuild = require('esbuild');
  const res = esbuild.buildSync({
    entryPoints: [path.join(ROOT, 'src', 'table3d', 'index.js')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    legalComments: 'eof',
    write: false,
    absWorkingDir: ROOT,
    banner: { js: '// Tự động tạo bằng scripts/build-3d.js từ src/table3d/ — đừng sửa tay. Gồm Three.js (MIT) và GSAP (giấy phép "Standard no-charge").' },
  });
  return res.outputFiles[0].text;
}

if (require.main === module) {
  const code = build();
  fs.writeFileSync(OUT, code);
  console.log(`✅ ${path.relative(ROOT, OUT)} — ${(code.length / 1024).toFixed(0)} KB`);
}

module.exports = { build, OUT };
