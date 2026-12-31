// Toàn bộ hình vẽ là SVG, không dùng ảnh ngoài.
const eye = (x, y, r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a1210"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
const SYM = {
  nai: `<path d="M36 34C26 28 22 18 24 8M29 24C22 24 16 20 14 13M64 34C74 28 78 18 76 8M71 24C78 24 84 20 86 13" fill="none" stroke="#7a4a21" stroke-width="5" stroke-linecap="round"/>
    <path d="M32 42C20 36 12 40 10 46C18 54 28 54 34 50ZM68 42C80 36 88 40 90 46C82 54 72 54 66 50Z" fill="#a9622b"/>
    <path d="M50 30C36 30 30 42 33 56C35 68 40 90 50 90C60 90 65 68 67 56C70 42 64 30 50 30Z" fill="#c97a38"/>
    <path d="M50 30C64 30 70 42 67 56C65 68 60 90 50 90Z" fill="#b0652a"/>
    <path d="M50 66C42 66 39 74 41 81C43 88 46 91 50 91S57 88 59 81C61 74 58 66 50 66Z" fill="#f7dcb4"/>
    <ellipse cx="50" cy="75" rx="6.500" ry="4.500" fill="#2a1210"/><path d="M50 79V84" stroke="#2a1210" stroke-width="2"/>${eye(41, 53, 4)}${eye(59, 53, 4)}
    <g fill="#f7dcb4"><circle cx="50" cy="38" r="2.500"/><circle cx="43" cy="42" r="2"/><circle cx="57" cy="42" r="2"/></g>`,
  bau: `<path d="M52 22C50 14 54 9 62 8" fill="none" stroke="#4d6b1f" stroke-width="6" stroke-linecap="round"/>
    <path d="M56 13C66 2 80 6 86 16C76 24 63 22 56 13Z" fill="#3f8f3a"/><path d="M58 13C68 12 76 13 84 16" stroke="#2a6b2b" stroke-width="2" fill="none"/>
    <path d="M50 18C38 18 32 26 33 34C34 41 41 43 41 48C40 53 19 54 19 72C19 87 33 94 50 94S81 87 81 72C81 54 60 53 59 48C59 43 66 41 67 34C68 26 62 18 50 18Z" fill="#8cc152"/>
    <path d="M50 18C62 18 68 26 67 34C66 41 59 43 59 48C60 53 81 54 81 72C81 87 67 94 50 94C66 88 71 78 66 66C62 57 50 54 50 48C50 42 58 39 58 32C58 25 55 20 50 18Z" fill="#64a03a"/>
    <path d="M28 74C28 67 32 63 36 61" stroke="#d6f0a8" stroke-width="5" stroke-linecap="round" fill="none"/>`,
  ga: `<path d="M22 60C6 50 6 28 18 20C18 30 24 34 32 38Z" fill="#1f7a55"/><path d="M26 58C14 44 20 28 30 24C28 34 34 40 40 44Z" fill="#2aa06d"/>
    <path d="M44 84V93M58 84V93M38 94H48M52 94H62" stroke="#e08a00" stroke-width="4" stroke-linecap="round"/>
    <path d="M22 54C30 60 40 56 50 44C54 36 54 24 64 22C76 20 80 32 78 42C78 70 70 86 50 86C32 86 22 74 22 54Z" fill="#e8602c"/>
    <path d="M56 32C54 48 60 54 78 50C79 40 78 24 66 22C60 22 57 26 56 32Z" fill="#ffc23d"/>
    <path d="M32 62C40 56 54 58 60 64C54 76 38 76 32 62Z" fill="#b53a18"/>
    <path d="M56 24C52 14 60 10 63 16C64 8 72 8 72 15C78 12 80 20 76 26Z" fill="#d3141c"/><path d="M78 32L92 37L78 42Z" fill="#e08a00"/><path d="M77 43C84 44 84 54 78 54C74 53 74 46 77 43Z" fill="#d3141c"/>${eye(69, 32, 4)}`,
  ca: `<path d="M70 50C80 34 90 28 96 30C92 42 92 58 96 70C88 72 80 66 70 50Z" fill="#f08a24"/>
    <path d="M36 28C46 14 60 16 66 30ZM40 72C46 84 56 86 62 72Z" fill="#f08a24"/>
    <path d="M6 52C16 32 34 24 50 26C64 28 74 40 78 50C72 64 60 76 46 76C28 76 14 68 6 52Z" fill="#ef4b2f"/>
    <path d="M6 52C24 62 56 64 78 50C72 64 60 76 46 76C28 76 14 68 6 52Z" fill="#ffd9a0"/>
    <path d="M32 32C39 42 39 60 32 71" stroke="#b92a18" stroke-width="3" fill="none"/>
    <g fill="none" stroke="#b92a18" stroke-width="2.500" stroke-linecap="round"><path d="M44 36C49 40 49 46 44 50M55 36C60 40 60 46 55 50M50 50C54 53 54 58 50 62M62 46C66 49 66 54 62 57"/></g>${eye(21, 47, 5)}`,
  cua: `<g fill="none" stroke="#c23a1c" stroke-width="5" stroke-linecap="round"><path d="M26 62L10 64L6 74M28 70L14 78L13 88M74 62L90 64L94 74M72 70L86 78L87 88M28 52C16 50 14 42 17 34M72 52C84 50 86 42 83 34"/></g>
    <path d="M17 38C4 34 4 14 18 10L17 22L28 14C34 26 28 38 17 38ZM83 38C96 34 96 14 82 10L83 22L72 14C66 26 72 38 83 38Z" fill="#ef5a30"/>
    <path d="M40 44V32M60 44V32" stroke="#c23a1c" stroke-width="4"/><ellipse cx="50" cy="62" rx="31" ry="23" fill="#ef5a30"/><path d="M19 62C24 74 76 74 81 62C81 76 67 85 50 85S19 76 19 62Z" fill="#c23a1c"/>
    <circle cx="40" cy="30" r="7" fill="#fff"/><circle cx="60" cy="30" r="7" fill="#fff"/>${eye(41, 31, 4)}${eye(59, 31, 4)}<path d="M42 62C46 67 54 67 58 62" fill="none" stroke="#7a1c0b" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 54C33 48 39 45 44 45" stroke="#ffb08c" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  tom: `<path d="M30 26C18 14 10 14 4 20M33 23C28 8 18 4 10 6" fill="none" stroke="#c23a1c" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#c23a1c" stroke-width="4" stroke-linecap="round"><path d="M42 50L32 58M50 54L42 66M58 60L52 73"/></g>
    <path d="M62 82C70 92 62 97 50 96C52 90 54 86 58 82ZM64 84C78 88 80 96 74 98C68 96 62 92 60 86Z" fill="#f08a24"/>
    <path d="M22 32C30 18 52 14 68 24C86 36 88 62 72 84C68 88 60 86 58 80C66 66 64 54 54 50C42 48 28 46 22 32Z" fill="#ff7a4d"/>
    <path d="M22 32C28 46 42 48 54 50C64 54 66 66 58 80C60 86 68 88 72 84C74 80 76 77 77 74C80 56 70 42 54 40C40 40 28 38 22 32Z" fill="#dd4c25"/>
    <path d="M48 18C46 28 48 40 54 49M64 22C60 32 60 44 64 58M77 34C70 42 66 54 65 64M83 50C76 54 69 62 64 72" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" fill="none"/>${eye(35, 29, 4)}`,
};
for (const k in SYM) SYM[k] = SYM[k].replaceAll('.500', '.5');
const sym = k => `<svg class="sym" viewBox="0 0 100 100" aria-hidden="true">${SYM[k]}</svg>`;
const flower = (x, y, s, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="7.5" ry="9.5" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="${c === '#ffc928' ? '#b4470b' : '#c4161c'}"/><g fill="#fff3a8">${[36, 108, 180, 252, 324].map(a => `<circle cx="0" cy="-7" r="1.4" transform="rotate(${a})"/>`).join('')}</g></g>`;
const lantern = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-60V-26" stroke="#ffc928" stroke-width="2"/><ellipse rx="27" ry="23" fill="#ef2b2d"/><path d="M0-23A27 23 0 0 1 0 23A13 23 0 0 0 0-23Z" fill="#b30f17"/><path d="M0-23A13 23 0 0 0 0 23M0-23A22 23 0 0 0 0 23" fill="none" stroke="#ff7b5c" stroke-width="1.5"/><path d="M-13-26H13V-20H-13ZM-13 20H13V26H-13Z" fill="#ffc928"/><path d="M-6 26V46M0 26V52M6 26V46" stroke="#ffc928" stroke-width="2.5"/></g>`;
const chung = (x, y, s, face) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="42" rx="46" ry="7" fill="#5f060c" opacity=".55"/><rect x="-38" y="-34" width="76" height="74" rx="9" fill="#2f8f45"/><path d="M12-34H29A9 9 0 0 1 38-25V31A9 9 0 0 1 29 40H-6C12 26 20-4 12-34Z" fill="#1f7037"/><path d="M-14-34V40M14-34V40M-38-10H38M-38 17H38" stroke="#ffe08a" stroke-width="3.5"/>${face ? `<circle cx="-12" cy="2" r="4" fill="#0f2f18"/><circle cx="12" cy="2" r="4" fill="#0f2f18"/><path d="M-7 8Q0 15 7 8" stroke="#0f2f18" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#ff9db0"><circle cx="-21" cy="9" r="4"/><circle cx="21" cy="9" r="4"/></g>` : ''}</g>`;
const goat = `<g transform="translate(400 262)">
  <ellipse cx="4" cy="98" rx="92" ry="11" fill="#5f060c" opacity=".55"/>
  <path d="M-40 50V94H-22V56ZM24 50V94H42V50Z" fill="#e9d8cf"/><path d="M-40 86H-22V96H-40ZM24 86H42V96H24Z" fill="#4a2a20"/>
  <path d="M-62 30C-70 2-44-14-18-10C2-24 34-20 46-6C72-6 80 22 66 38C62 62 34 68 16 62C-2 74-30 70-38 60C-56 60-64 46-62 30Z" fill="#fff"/>
  <path d="M66 38C62 62 34 68 16 62C-2 74-30 70-38 60C-52 60-60 52-62 40C-46 52-30 46-18 48C0 54 20 50 32 44C46 46 58 42 70 26C70 31 69 35 66 38Z" fill="#ecdcd4"/>
  <path d="M-34-66C-62-90-84-74-76-52C-72-42-60-44-60-52C-66-62-52-66-40-52ZM14-66C42-90 64-74 56-52C52-42 40-44 40-52C46-62 32-66 20-52Z" fill="#d99a3a"/>
  <path d="M-46-40C-66-46-78-36-80-24C-66-18-52-20-44-28ZM26-40C46-46 58-36 60-24C46-18 32-20 24-28Z" fill="#fff"/><path d="M-52-36C-62-38-70-32-73-26C-64-23-56-25-50-29ZM32-36C42-38 50-32 53-26C44-23 36-25 30-29Z" fill="#ff9db0"/>
  <path d="M-10-74C-36-74-46-54-44-34C-42-10-28 14-10 14S22-10 24-34C26-54 16-74-10-74Z" fill="#fff"/><path d="M-10 14C8 14 22-10 24-34C25-46 22-56 16-64C16-40 10-10-10 14Z" fill="#f1e2da"/>
  <path d="M-34-64C-36-82-20-84-16-76C-12-88 6-86 6-74C16-76 18-62 8-58C2-50-8-52-12-56C-20-48-32-52-34-64Z" fill="#fff"/><path d="M-34-62C-30-52-20-50-12-57C-6-52 4-52 9-59" fill="none" stroke="#e3cfc5" stroke-width="2.5"/>
  <path d="M-31-34Q-25-42-19-34M-1-34Q5-42 11-34" stroke="#2a1210" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#ff9db0"><ellipse cx="-31" cy="-22" rx="7" ry="4.5"/><ellipse cx="12" cy="-22" rx="7" ry="4.5"/></g>
  <path d="M-16-12Q-10-16-4-12Q-6-6-10-6Q-14-6-16-12Z" fill="#c2566a"/><path d="M-10-6V-2Q-16 3-20-1M-10-2Q-4 3 0-1" stroke="#2a1210" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M-18 11Q-10 40-2 11Z" fill="#ecdcd4"/>
  <path d="M-42 18C-22 30 6 30 28 14L32 26C8 42-26 42-46 30Z" fill="#c4161c"/><circle cx="-8" cy="36" r="9" fill="#ffc928"/><path d="M-8 37V44" stroke="#8f5a00" stroke-width="3"/>
  <g transform="translate(60 26) rotate(12)"><rect x="-19" y="-27" width="38" height="54" rx="4" fill="#ffc928"/><path d="M-19-23A4 4 0 0 1-15-27H15A4 4 0 0 1 19-23L0-6Z" fill="#f0a800"/><circle cy="4" r="9" fill="#c4161c"/><path d="M0-1V9M-5 4H5" stroke="#ffc928" stroke-width="2.5"/></g></g>`;
const HERO = `<svg class="hero" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Chú dê cầm lì xì bên bánh chưng, hoa đào, hoa mai và đèn lồng">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c4161c"/><stop offset="1" stop-color="#ef4a2c"/></linearGradient><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb01f"/></linearGradient></defs>
  <rect width="800" height="400" fill="url(#sky)"/><circle cx="400" cy="205" r="158" fill="url(#sun)"/>
  <path d="M0 300C90 240 170 262 250 296C330 252 450 250 540 292C620 250 720 246 800 286V400H0Z" fill="#d92f22"/>
  <path d="M0 336C140 296 260 330 400 322C540 314 660 300 800 330V400H0Z" fill="#a50f16"/><path d="M0 366C200 340 560 350 800 362V400H0Z" fill="#7d0a10"/>
  <g fill="none" stroke="#4a1410" stroke-linecap="round"><path d="M-10 60C70 70 130 100 190 92C230 88 250 100 270 118" stroke-width="10"/><path d="M80 78C110 120 120 150 110 180M150 98C176 130 196 140 214 146M60 74C90 50 120 44 150 46" stroke-width="6"/><path d="M810 40C740 70 690 74 640 66C600 62 570 74 545 92" stroke-width="10"/><path d="M724 70C700 110 700 140 712 170M660 68C640 100 620 116 600 122M740 62C710 36 690 30 664 28" stroke-width="6"/></g>
  ${[[30, 62, 1.2], [96, 74, 1.4], [152, 46, 1.1], [190, 92, 1.5], [272, 120, 1.1], [110, 182, 1.3], [112, 134, 1], [214, 148, 1.2], [236, 96, .9], [60, 104, .8]].map(([x, y, s], i) => flower(x, y, s, i % 3 ? '#ff9db0' : '#ffc3ce', i * 25)).join('')}
  ${[[770, 56, 1.3], [710, 72, 1.4], [664, 28, 1.1], [640, 66, 1.4], [545, 93, 1.1], [712, 172, 1.3], [702, 122, 1], [600, 123, 1.2], [588, 70, .9], [746, 104, .8]].map(([x, y, s], i) => flower(x, y, s, '#ffc928', i * 31)).join('')}
  ${lantern(300, 62, 1)}${lantern(505, 50, .85)}${chung(236, 318, 1.05, true)}${chung(300, 338, .62)}${chung(566, 322, .95, true)}
  <g transform="translate(620 338)"><ellipse cx="0" cy="22" rx="34" ry="5" fill="#5f060c" opacity=".55"/><ellipse rx="29" ry="22" fill="#2f8f45"/><path d="M0-22A29 22 0 0 1 0 22A14 22 0 0 0 0-22Z" fill="#1f7037"/><path d="M-9-21C-16-8-16 8-9 21M0-22V22M9-21C16-8 16 8 9 21" stroke="#164f27" stroke-width="3" fill="none"/></g>${goat}</svg>`;
const envelope = `<svg viewBox="0 0 60 84" aria-hidden="true"><rect width="60" height="84" rx="6" fill="#d3141c"/><path d="M0 6A6 6 0 0 1 6 0H54A6 6 0 0 1 60 6L30 30Z" fill="#a50f16"/><circle cx="30" cy="46" r="14" fill="#ffc928"/>${flower(30, 47, .62, '#fff')}<path d="M12 72H48" stroke="#ffc928" stroke-width="2"/></svg>`;
