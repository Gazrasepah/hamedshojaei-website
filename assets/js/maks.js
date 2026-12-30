// The two working tools on the MAKS page: the packaging grid and the soft wave.
// Simplified versions of the tools built for the project. No dependencies.
(() => {
const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const here = document.currentScript.src.replace(/js\/maks\.js.*$/, '');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* A soft line: flat at every point, so the curve never kinks. */
const wavePath = (p) => p.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [a, b] = p[i - 1], m = (a + x) / 2;
  return `${d}C${m} ${b} ${m} ${y} ${x} ${y}`;
}, '');

/* ---------- grid tool: every size below is in millimetres ---------- */
const products = {
  DL1: { name: 'Cordless Drill', sub: '1500 mAh', big: '12 V', w: 200, h: 210, photo: true, tiles: [['1300', 'RPM'], ['12', 'V'], ['0.771', 'kg'], ['10 mm', 'chuck'], ['1 Piece', 'battery']] },
  DL2: { name: 'Cordless Drill', sub: '2000 mAh', big: '18 V', w: 200, h: 210, tiles: [['1500', 'RPM'], ['18', 'V'], ['0.771', 'kg'], ['10 mm', 'chuck'], ['1 Piece', 'battery']] },
  'BL-G': { name: 'Blower', sub: 'Suction', big: '', w: 300, h: 220, tiles: [['16000', 'RPM'], ['12300', 'LPM'], ['3.1', 'kg'], ['Suction', 'dust bag'], ['2 nozzles', 'blow, vac']] },
};
const LETTERS = [[0, 'M22.7947 2.63031C22.4709 1.8311 21.9489 1.19173 21.2307 0.71423C20.5104 0.238751 19.5493 0 18.3454 0C17.6797 0 17.0586 0.0910492 16.484 0.269101C15.9073 0.449176 15.3995 0.714231 14.9604 1.06426C14.5193 1.4143 14.1369 1.85133 13.8132 2.37335H13.5643C13.2365 1.69352 12.755 1.13913 12.1136 0.71423C11.3933 0.238751 10.4322 0 9.22632 0C8.59707 0 8.00424 0.0910492 7.4458 0.269101C6.88737 0.449176 6.39773 0.714231 5.97485 1.06426C5.55198 1.4143 5.21409 1.85133 4.96319 2.37335H4.7204V0.269101H0V14.1349H5.04413V6.23181C5.04413 5.49533 5.19183 4.99557 5.48925 4.73456C5.78668 4.47355 6.32893 4.34406 7.12207 4.34406C7.91521 4.34406 8.48376 4.48771 8.72656 4.77503C8.96936 5.06234 9.09076 5.57626 9.09076 6.31275V14.1349H14.1612V6.23181C14.1612 5.49533 14.3089 4.99557 14.6063 4.73456C14.9037 4.47355 15.446 4.34406 16.2391 4.34406C17.0323 4.34406 17.6008 4.48771 17.8436 4.77503C18.0864 5.06234 18.2078 5.57626 18.2078 6.31275V14.1349H23.2783V5.26062C23.2783 4.30764 23.1164 3.43154 22.7927 2.63031H22.7947Z'],
  [23.9, 'M12.8825 2.57568C12.405 1.72184 11.6948 1.07843 10.7519 0.647461C9.80702 0.216495 8.6173 0 7.17873 0C5.74015 0 4.58888 0.224588 3.56306 0.673764C2.53724 1.12294 1.74207 1.75826 1.17555 2.57568C0.609018 3.3931 0.325757 4.37846 0.325757 5.52972V5.85345H5.15339V5.42249C5.15339 5.00973 5.27479 4.7204 5.51759 4.55853C5.76038 4.39667 6.25002 4.31573 6.98853 4.31573C7.72705 4.31573 8.20657 4.40071 8.43116 4.57269C8.65575 4.74468 8.76905 5.04413 8.76905 5.47712V5.9526L4.34406 6.6648C3.35466 6.82667 2.54129 7.07958 1.90192 7.4195C1.26255 7.76144 0.787073 8.19645 0.471436 8.72858C0.155799 9.25869 0 9.8839 0 10.6042C0 11.8627 0.404663 12.8116 1.21399 13.451C2.02332 14.0904 3.02081 14.408 4.2085 14.408C5.07246 14.408 5.79073 14.3048 6.36738 14.0985C6.942 13.8921 7.40939 13.6392 7.76954 13.3438C8.12969 13.0463 8.40688 12.755 8.60516 12.4677H8.84796V14.141H13.5947V5.82715C13.5947 4.51402 13.3559 3.43154 12.8804 2.57568H12.8825ZM8.48579 9.88592C8.29762 10.1833 7.99008 10.3978 7.56923 10.5334C7.14635 10.6689 6.58387 10.7357 5.88381 10.7357C5.41642 10.7357 5.09269 10.6952 4.91261 10.6143C4.73254 10.5334 4.64351 10.3756 4.64351 10.1429C4.64351 9.9446 4.70219 9.7969 4.81954 9.69775C4.93689 9.59861 5.12911 9.53184 5.40023 9.49542L8.76096 8.92282C8.73668 9.3113 8.64968 9.63503 8.48781 9.88592H8.48579Z'],
  [38.4, 'M14.9442 0H9.41449L6.9339 4.72242H5.04413V0H0V13.8658H5.04413V9.25262H7.04114L9.41449 13.8658H14.9442L11.0878 6.79834L14.9442 0Z'],
  [53.2, 'M6.71741 14.406C4.43309 14.406 2.75171 13.975 1.67328 13.1111C0.594853 12.2471 0.0546273 11.025 0.0546273 9.44281V9.36188H4.77503V9.71192C4.77503 9.96483 4.81954 10.157 4.91059 10.2926C4.99961 10.4282 5.18374 10.5212 5.46295 10.5759C5.74217 10.6305 6.15898 10.6568 6.71741 10.6568C7.1848 10.6568 7.52673 10.6386 7.74323 10.6022C7.95972 10.5658 8.09731 10.499 8.16206 10.3998C8.22478 10.3007 8.25715 10.1712 8.25715 10.0093C8.25715 9.79285 8.18431 9.63705 8.04066 9.53791C7.897 9.43877 7.53685 9.33558 6.96223 9.22834L4.31776 8.74275C3.40119 8.56267 2.61817 8.31178 1.97071 7.98805C1.32325 7.66432 0.833606 7.21919 0.499759 6.65266C0.165912 6.08613 0 5.35369 0 4.45332C0 3.17661 0.515942 2.11639 1.55188 1.27064C2.58377 0.422873 4.12756 0 6.17718 0C7.36487 0 8.42913 0.171982 9.37402 0.511899C10.3189 0.853839 11.0635 1.36574 11.6138 2.04962C12.1622 2.7335 12.4373 3.58734 12.4373 4.61316V5.12506H7.6886V4.88226C7.6886 4.59495 7.64408 4.37441 7.55304 4.22064C7.46199 4.06889 7.29607 3.95963 7.05328 3.89691C6.81048 3.83418 6.47258 3.80181 6.04162 3.80181C5.43058 3.80181 5.04817 3.86049 4.8944 3.97784C4.74063 4.09519 4.66577 4.25301 4.66577 4.44927C4.66577 4.62935 4.72444 4.773 4.84179 4.88024C4.95915 4.98747 5.24241 5.08662 5.69159 5.17767L8.79333 5.82513C9.83534 6.04162 10.6588 6.32489 11.2618 6.67492C11.8647 7.02495 12.2957 7.46604 12.5567 7.99614C12.8177 8.52625 12.9472 9.16967 12.9472 9.92436C12.9472 11.2375 12.4171 12.3119 11.3548 13.1475C10.2926 13.9831 8.74679 14.402 6.71539 14.402']];
const SYMBOL = 'M24.82 0L18.2422 8.19443C18.5194 6.74574 18.7177 4.35822 17.6797 3.04104C17.0727 2.27016 15.8891 1.38597 13.7788 1.38597H13.7565C10.2198 1.39609 9.38616 4.52616 8.8338 6.59601C8.34213 8.43925 7.86058 9.18788 7.27989 9.18788C6.71538 9.18181 5.88987 7.84035 5.08055 6.86916C4.04056 5.62077 3.17054 4.80335 0.971192 4.80335H0V7.69669H0.944888C1.77242 7.69669 2.11234 7.80798 2.9763 8.84391C3.98593 10.0559 5.14934 12.0832 7.27989 12.1055C10.4059 12.1055 11.371 9.20811 11.8829 7.28596C12.5263 4.87214 13.1859 4.2004 13.9285 4.21254H13.9406C14.752 4.21254 15.0494 4.46546 15.2174 4.686C15.8082 5.46295 15.8021 8.55863 14.3655 12.1642L17.5705 13.107L24.4619 5.39821V13.9285H27.855V0H24.82Z';
const word = LETTERS.map(([x, d]) => `<path transform="translate(${x})" d="${d}"/>`).join('');

/* break a name into lines that fit the identity column */
function lines(name, max) {
  const out = [''];
  for (const w of name.split(/\s+/)) {
    if (out.at(-1) && (out.at(-1) + ' ' + w).length > max) out.push(w);
    else out[out.length - 1] = (out.at(-1) + ' ' + w).trim();
  }
  return out.slice(0, 3);
}

/* The artwork for one box: the print, and the grid underneath it. `id` keeps the SVG ids unique. */
const D = 65;
function art(key, st, id) {
  const p = products[key], { w: W, h: H } = st;
  const m = Math.min(W, H) * .05, g = m / 2, col = (W - 2 * m - 2 * g) / 3, t = Math.min((col - 2 * g) / 3, 1.9 * m);
  const cx = m + col + g, cw = 2 * col + g, foot = 1.5 * m, bot = H - m;
  const hero = { x: cx, y: m + 2.5 * m, w: cw, h: bot - foot - g - 3.5 * m };
  const tiles = p.tiles.map((_, i) => i < 3 ? [m + i * (t + g), bot - t] : [m + (i - 3) * (t + g), bot - 2 * t - g]);
  const fs = Math.min(m * .92, col / 6.1), nameL = lines(st.name, 9), s = W + m, sw = D - 2 * m;
  const badge = (x, y, bw) => `<rect x="${x}" y="${y}" width="${bw}" height="${bw * .68}" rx="${bw * .06}" fill="#1d1c1b"/><text x="${x + bw * .1}" y="${y + bw * .38}" font-size="${bw * (key.length > 3 ? .27 : .36)}" font-weight="800" fill="#fff">${key}</text><text x="${x + bw * .1}" y="${y + bw * .57}" font-size="${bw * .13}" fill="#F37021">${p.sub}</text>`;
  const defs = `<defs><clipPath id="${id}-front"><rect width="${W}" height="${H}"/></clipPath><linearGradient id="${id}-fade" gradientUnits="userSpaceOnUse" x1="0" x2="${W}"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient></defs>`;
  const print = defs + `
    <g clip-path="url(#${id}-front)"><path d="${wavePath([[-W * .12, H * .66], [W * .02, H * .66], [W * .46, H * .96], [W * .93, H * .43], [W * 1.2, H * .6]])}" fill="none" stroke="url(#${id}-fade)" stroke-width="${Math.min(W, H) * .2}"/></g>
    ${badge(m, m, col * .46)}
    ${nameL.map((l, i) => `<text x="${m}" y="${m + col * .32 + fs * (1 + i * 1.1)}" font-size="${fs}" font-weight="800" fill="#fff">${esc(l)}</text>`).join('')}
    ${p.big ? `<text x="${m}" y="${m + col * .32 + fs * (1.55 + nameL.length * 1.1)}" font-size="${fs * 1.5}" font-weight="800" fill="#fff">${p.big}</text>` : ''}
    <g fill="#fff" transform="translate(${W - m - 7.1 * m} ${m}) scale(${7.1 * m / 96})"><path d="${SYMBOL}"/><g transform="translate(29.8)">${word}</g></g>
    ${p.photo ? `<image href="${here}img/maks/drill.webp" x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}"/>` : `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width=".4" stroke-dasharray="2 1.4"/><text x="${hero.x + hero.w / 2}" y="${hero.y + hero.h / 2}" font-size="${m * .5}" fill="#fff" text-anchor="middle">Product photo</text>`}
    ${tiles.map(([x, y], i) => { const [a, b] = p.tiles[i]; return `<rect x="${x}" y="${y}" width="${t}" height="${t}" rx="${t * .09}" fill="#fff"/><text x="${x + t / 2}" y="${y + t * .52}" font-size="${Math.min(t * .32, t * 1.25 / a.length)}" font-weight="800" fill="#1d1c1b" text-anchor="middle">${a}</text><text x="${x + t / 2}" y="${y + t * .78}" font-size="${Math.min(t * .2, t * 1.4 / b.length)}" fill="#1d1c1b" text-anchor="middle">${b}</text>`; }).join('')}
    <text x="${cx}" y="${bot - m * .35}" font-size="${m * .8}" font-weight="800" fill="#fff">Tools for life</text>
    <text x="${W - m}" y="${bot - m * .8}" font-size="${m * .46}" font-weight="800" fill="#fff" text-anchor="end">1 YEAR</text><text x="${W - m}" y="${bot - m * .3}" font-size="${m * .46}" fill="#fff" text-anchor="end">GUARANTEE</text>
<!--side-->    <g fill="#fff" transform="translate(${s} ${m}) scale(${sw / 66.2})">${word}</g>
    <text x="${s}" y="${m + 17}" font-size="${Math.min(6.2, sw * 1.36 / st.name.length)}" font-weight="800" fill="#fff">${esc(st.name)}</text>
    ${badge(s, m + 25, sw * .5)}
    ${p.tiles.map(([a, b], i) => `<text x="${s}" y="${m + 58 + i * 5.6}" font-size="3.2" fill="#fff">${b}</text><text x="${s + sw}" y="${m + 58 + i * 5.6}" font-size="3.2" font-weight="800" fill="#fff" text-anchor="end">${a}</text>`).join('')}
    <text x="${s}" y="${bot}" font-size="5.7" font-weight="800" fill="#fff">Tools for life</text>`;
  const cell = (x, y, w, h, l = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width=".5"/><text x="${x + 1.6}" y="${y + 5}" font-size="3.8" font-weight="700" fill="#fff">${l}</text>`;
  const grid = cell(m, m, col, Math.max(5 * m, col * .32 + fs * (nameL.length * 1.1 + (p.big ? 1.9 : .4))), 'Identity') + cell(cx, m, cw, 1.6 * m, 'Logo') + cell(hero.x, hero.y, hero.w, hero.h, 'Product') + cell(cx, bot - foot, cw, foot, 'Footer')
    + tiles.map(([x, y]) => cell(x, y, t, t)).join('') + cell(s, m, sw, 11, 'Logo') + cell(s, m + 14, sw, 36, 'Identity') + cell(s, m + 53, sw, 32, 'Specs') + cell(s, bot - 9, sw, 9, 'Tagline')
    + `<path d="M0 ${bot}H${W + D}" stroke="#d3122a" stroke-width=".6"/>`;
  return { print, grid, m, hero, tile: t };
}

/* A box in 3D: each face is its own SVG in millimetres, sized in pixels by `k`. */
const px = (n) => n.toFixed(2) + 'px';
const face = (el, w, h, t) => { el.style.cssText = `width:${px(w)};height:${px(h)};margin:${px(-h / 2)} 0 0 ${px(-w / 2)};transform:${t}`; };
const split = (s) => s.split('<!--side-->');
function placeCube(el, { w: W, h: H }, k) {
  const q = (c) => el.querySelector(c), z = D * k / 2;
  face(q('.front'), W * k, H * k, `translateZ(${px(z)})`);
  face(q('.side'), D * k, H * k, `rotateY(90deg) translateZ(${px(W * k / 2)})`);
  face(q('.top'), W * k, D * k, `rotateX(90deg) translateZ(${px(H * k / 2)})`);
  face(q('.floor'), W * k, D * k, `rotateX(90deg) translateZ(${px(-H * k / 2)})`);
}
const CUBE = '<i class="floor"></i><i class="top"></i><svg class="side" aria-hidden="true"></svg><svg class="front" aria-hidden="true"></svg>';
function paintFaces(front, side, { w: W, h: H }, f, s) {
  front.setAttribute('viewBox', `0 0 ${W} ${H}`); side.setAttribute('viewBox', `${W} 0 ${D} ${H}`);
  front.innerHTML = `<rect width="${W}" height="${H}" fill="#F37021"/>${f}`;
  side.innerHTML = `<rect x="${W}" width="${D}" height="${H}" fill="#F37021"/>${s}`;
}

/* ---------- the bench: a box on a floor. Its print lifts off, unfolds flat and leaves the grid ---------- */
const stage = $('#stage'), cube = $('#cube'), sheet = $('#sheet'), grip = $('#grip'), MIN = 180, MAXW = 340, MAXH = 300;
const st = { key: 'DL1', w: 200, h: 210, name: 'Cordless Drill' };
let turn = -32, open = 0, scale = 0, hold = null, clock = 0;
cube.insertAdjacentHTML('afterbegin', CUBE);
$('#prod').innerHTML = Object.entries(products).map(([k, p]) => `<button type="button" data-p="${k}"><svg viewBox="0 0 ${p.w} ${p.h}" style="--w:${p.w};--h:${p.h}" aria-hidden="true"><rect width="${p.w}" height="${p.h}" fill="#F37021"/>${split(art(k, p, 'mini' + k.replace('-', '')).print)[0]}</svg><span>${k}</span></button>`).join('');

const rad = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
const across = () => st.w * Math.cos(turn * rad) + D * Math.sin(-turn * rad); // width of the turned box on screen, mm
function fit() {
  const sw = stage.clientWidth, sh = stage.clientHeight, phone = sw < 620, room = sh - (phone ? 150 : 176);
  const shut = Math.min((sw - (phone ? 110 : 200)) / across(), room / st.h, 2.3);
  const wide = phone ? Math.min((sw - 72) / (st.w + D), (sw - 110) / across(), (room - 34) / (2 * st.h)) : Math.min((sw - 250) / (st.w + D + across()), room / st.h);
  return { sw, sh, phone, floor: sh - (phone ? 112 : 126), k: mix(shut, wide, open) };
}
function place() {
  const v = fit(), k = hold && hold.k || scale || v.k, W = st.w * k, H = st.h * k, o = open, flat = W + D * k, seen = across() * k;
  const all = flat + seen + 96, cy = v.floor - H / 2;
  const bx = v.phone ? v.sw / 2 : mix(v.sw / 2, v.sw / 2 + all / 2 - seen / 2, o);
  cube.style.transform = `translate3d(${px(bx)},${px(cy)},0) rotateX(-7deg) rotateY(${turn}deg)`;
  placeCube(cube, st, k);
  /* the sheet starts wrapped around the box and ends flat beside it (above it on a phone) */
  const tx = v.phone ? v.sw / 2 - D * k / 2 : v.sw / 2 - all / 2 + W / 2, ty = v.phone ? cy - H - 34 : cy;
  sheet.style.transform = `translate3d(${px(mix(bx, tx, o))},${px(mix(cy, ty, o))},${px(Math.sin(Math.PI * o) * 90)}) rotateX(${-7 * (1 - o)}deg) rotateY(${turn * (1 - o)}deg)`;
  const z = mix(D * k / 2 + 1, 0, o);
  face(sheet.children[0], W, H, `translateZ(${px(z)})`);
  sheet.children[1].style.cssText = `width:${px(D * k)};height:${px(H)};margin:${px(-H / 2)} 0 0 ${px(W / 2 + mix(1, 0, o))};transform:translateZ(${px(z)}) rotateY(${90 * (1 - o)}deg)`;
  sheet.style.setProperty('--o', o);
  /* measurements and edge handles sit in the plane of the front */
  face(grip, W + 120, H + 120, `translateZ(${px(D * k / 2 + 2)})`); // 60 px of room on each side for the lines and handles
  grip.setAttribute('viewBox', `-60 -60 ${W + 120} ${H + 120}`);
  $('#g-dim').innerHTML = `<path d="M0 ${H + 14}H${W}M0 ${H + 9}v10M${W} ${H + 9}v10M-18 0V${H}M-23 0h10M-23 ${H}h10"/><text x="${W / 2}" y="${H + 34}" text-anchor="middle">${st.w} mm</text><text transform="translate(-27 ${H / 2}) rotate(-90)" text-anchor="middle">${st.h} mm</text>`;
  set($('#b-w .hit'), { x: -30, y: 0, width: 44, height: H }); set($('#b-w .bar'), { x: -4, y: H / 2 - 24 });
  set($('#b-h .hit'), { x: 0, y: -26, width: W, height: 44 }); set($('#b-h .bar'), { x: W / 2 - 24, y: -4 });
}
const set = (el, o) => { for (const n in o) el.setAttribute(n, o[n]); };
function drawBox() {
  const a = art(st.key, st, 'main'), [pf, ps] = split(a.print), fold = ps.replaceAll('main-', 'fold-');
  paintFaces(sheet.children[0], sheet.children[1], st, pf, fold);
  paintFaces(cube.querySelector('.front'), cube.querySelector('.side'), st, a.grid, a.grid);
  set($('#b-w'), { 'aria-valuenow': st.w, 'aria-valuetext': st.w + ' mm' }); set($('#b-h'), { 'aria-valuenow': st.h, 'aria-valuetext': st.h + ' mm' });
  for (const [el, v] of [[$('#bw'), st.w], [$('#bh'), st.h]]) if (document.activeElement !== el) el.value = v;
  $('#r-m').textContent = `${+a.m.toFixed(1)} mm`;
  $('#r-p').textContent = `${Math.round(a.hero.w)} × ${Math.round(a.hero.h)} mm`;
  $('#r-t').textContent = `${Math.round(a.tile)} mm`;
  document.querySelectorAll('#prod button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === st.key));
  place();
}
/* One clock for the bench: starts from what is on screen, so it can be reversed halfway. */
function run3(ms, step, done) {
  cancelAnimationFrame(clock);
  const t0 = performance.now();
  const tick = (now) => {
    const t = calm.matches ? 1 : clamp((now - t0) / ms, 0, 1);
    step(t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
    if (t < 1) clock = requestAnimationFrame(tick); else if (done) done();
  };
  tick(t0);
}
const settleScale = () => { const from = scale; run3(320, (e) => { scale = mix(from, fit().k, e); place(); }, () => { scale = 0; place(); }); };
const size = (w, h) => { st.w = clamp(Math.round(w / 5) * 5, MIN, MAXW); st.h = clamp(Math.round(h / 5) * 5, MIN, MAXH); };
let lifted = false;
$('#lift').addEventListener('click', () => {
  lifted = !lifted; scale = 0;
  $('#lift').textContent = lifted ? 'Wrap it back on' : 'Lift the print off';
  const from = open; run3(900, (e) => { open = mix(from, +lifted, e); place(); });
});
$('#turn').addEventListener('input', (e) => { turn = -e.target.value; place(); });
$('#prod').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const p = products[b.dataset.p], w = st.w, h = st.h, o = open; scale = 0;
  st.key = b.dataset.p; st.name = p.name; $('#nm').value = p.name;
  run3(420, (e) => { st.w = Math.round(mix(w, p.w, e)); st.h = Math.round(mix(h, p.h, e)); open = mix(o, +lifted, e); drawBox(); });
});
$('#nm').addEventListener('input', (e) => { st.name = e.target.value; drawBox(); });
const stop = () => { cancelAnimationFrame(clock); open = +lifted; scale = 0; };
for (const [id, k, max] of [['#bw', 'w', MAXW], ['#bh', 'h', MAXH]]) {
  $(id).addEventListener('input', (e) => { const v = +e.target.value; if (v >= MIN && v <= max) { stop(); st[k] = Math.round(v); drawBox(); } });
  $(id).addEventListener('change', (e) => { stop(); st[k] = clamp(Math.round(+e.target.value) || st[k], MIN, max); e.target.value = st[k]; drawBox(); });
}
$('#ctl').addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (!b) return; stop(); const [k, d] = b.dataset.step.split(':'); size(st.w + (k === 'w') * d, st.h + (k === 'h') * d); drawBox(); });
$('#ctl').addEventListener('submit', (e) => e.preventDefault());
/* Browsers disagree on hit tests for turned faces, so the edges are found from where they are drawn. */
const edgeAt = (x, y) => ['b-w', 'b-h'].find((id) => { const r = $(`#${id} .hit`).getBoundingClientRect(); return x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4; });
stage.addEventListener('touchstart', (e) => { const t = e.touches[0]; if (!e.target.closest('button, label') && edgeAt(t.clientX, t.clientY) === 'b-h') e.preventDefault(); }, { passive: false });
stage.addEventListener('pointerdown', (e) => {
  if (e.button || e.target.closest('button, label')) return;
  e.preventDefault(); stop();
  const g = edgeAt(e.clientX, e.clientY);
  hold = { id: g || 'turn', x: e.clientX, y: e.clientY, w: st.w, h: st.h, turn, k: g ? fit().k : 0 };
  stage.setPointerCapture(e.pointerId); stage.dataset.hold = hold.id;
});
stage.addEventListener('pointermove', (e) => {
  if (!hold) { stage.dataset.over = edgeAt(e.clientX, e.clientY) || ''; return; }
  const dx = e.clientX - hold.x, dy = e.clientY - hold.y;
  /* the box stays centred, so its edge follows the hand when the width grows by twice the move */
  if (hold.id === 'b-w') { size(hold.w - 2 * dx / (hold.k * Math.cos(turn * rad)), st.h); drawBox(); }
  else if (hold.id === 'b-h') { size(st.w, hold.h - dy / hold.k); drawBox(); }
  else { turn = clamp(hold.turn + dx * .3, -65, -10); $('#turn').value = -turn; place(); }
});
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, () => { if (!hold) return; scale = hold.k; hold = null; delete stage.dataset.hold; if (scale) settleScale(); });
stage.addEventListener('keydown', (e) => {
  const d = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[e.key], id = e.target.id; if (!d || (id !== 'b-w' && id !== 'b-h')) return;
  e.preventDefault(); stop();
  if (id === 'b-w') size(st.w + d, st.h); else size(st.w, st.h + d);
  drawBox();
});

/* ---------- the softness limit ---------- */
/* The line is circles joined by the straight lines that touch both. A bend is a circle, so its
   softness is simply radius / stroke, and no circle may go under LIMIT. */
const wv = $('#wv'), LIMIT = .55, WIDEST = 2;
let sw = 84, lo = .6, hi = 1.5, VW = 0, VH = 0, bends = [], R = [], drag = null, off = [0, 0], morph = 0, warm = 0, glow = 0;
const PI = Math.PI, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const spin = (i) => i % 2 ? 1 : -1; // bottom bend first, then top, bottom, top
const on = (c, r, a) => [c.x + r * Math.cos(a), c.y + r * Math.sin(a)];

/* the straight run between bend i and bend i + 1 */
function leg(b, r, i) {
  const p = b[i], q = b[i + 1], s = spin(i), t = Math.atan2(q.y - p.y, q.x - p.x) + s * Math.asin(Math.min(1, (r[i] + r[i + 1]) / dist(p, q)));
  return { a: on(p, r[i], t - s * PI / 2), b: on(q, r[i + 1], t + s * PI / 2) };
}
function toLine([x, y], a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
}
/* Room for every circle, for the ribbon around it, and for the edges of the canvas.
   Returns the bends that are in the way of each other, or null when they all fit. */
function clash(b, r) {
  const n = b.length, gap = sw + 10;
  for (let i = 0; i < n; i++) {
    const e = r[i] + sw / 2 + 6; if (b[i].x < 40 || b[i].x > VW - 40 || b[i].y < e || b[i].y > VH - e) return [i];
    if (i + 1 < n && (dist(b[i], b[i + 1]) < r[i] + r[i + 1] + 6 || b[i + 1].x < b[i].x + 24)) return [i, i + 1];
    if (i + 2 < n && dist(b[i], b[i + 2]) < r[i] + r[i + 2] + gap) return [i, i + 2];
  }
  for (let j = 0; j < n - 1; j++) { const l = leg(b, r, j); for (const k of [j - 1, j + 2]) if (b[k] && toLine([b[k].x, b[k].y], l.a, l.b) < r[k] + gap) return [j - 1, j, j + 1, j + 2].filter((x) => b[x]); }
  return null;
}
/* The radii the two handles ask for. Bends without room tighten, down to the limit and no further. */
function radii(b) {
  const r = b.map((c) => sw * Math.max(LIMIT, lo + c.q * (hi - lo))), min = sw * LIMIT;
  for (let k = 0; k < 240; k++) {
    const hit = clash(b, r); if (!hit) return r;
    if (hit.every((i) => r[i] <= min)) return null;
    for (const i of hit) r[i] = Math.max(min, r[i] * .97);
  }
  return null;
}
function trace(b, r) {
  let d = `M-80 ${b[0].y - spin(0) * r[0]}H${b[0].x}`, from = -spin(0) * PI / 2;
  b.forEach((c, i) => {
    const s = spin(i), l = b[i + 1] && leg(b, r, i), end = l ? l.a : [c.x, c.y - s * r[i]], to = Math.atan2(end[1] - c.y, end[0] - c.x);
    const turn = (((to - from) * s) % (2 * PI) + 2 * PI) % (2 * PI);
    if (turn > .001 && turn < 2 * PI - .001) d += `A${r[i]} ${r[i]} 0 ${turn > PI ? 1 : 0} ${s > 0 ? 1 : 0} ${end}`;
    if (l) { d += `L${l.b}`; from = Math.atan2(l.b[1] - b[i + 1].y, l.b[0] - b[i + 1].x); }
  });
  return d + `H${VW + 80}`;
}
function geometry(b, r) {
  const u = VW / (wv.clientWidth || VW), f = 14 * u, c = 9 * u;
  return b.map((p, i) => {
    const s = spin(i), tight = r[i] / sw < LIMIT + .015, a = i ? leg(b, r, i - 1).b : [p.x, p.y - s * r[i]], z = b[i + 1] ? leg(b, r, i).a : [p.x, p.y - s * r[i]];
    return `<g class="${i === drag ? 'is-on' : ''}"><circle cx="${p.x}" cy="${p.y}" r="${r[i]}"/><path d="M${a}L${p.x} ${p.y}L${z}"/><path class="cross" d="M${p.x - c} ${p.y}h${2 * c}M${p.x} ${p.y - c}v${2 * c}"/>${b[i + 1] ? `<path class="dash" d="M${p.x} ${p.y}L${b[i + 1].x} ${b[i + 1].y}"/>` : ''}<text x="${p.x}" y="${r[i] - sw / 2 > 34 * u ? p.y + s * (c + f * .75) + f * .35 : p.y - s * (r[i] + sw / 2 + f) + f * .35}" font-size="${f}" text-anchor="middle">${tight ? 'limit' : (r[i] / sw).toFixed(2)}</text></g>`;
  }).join('');
}
function drawWave() {
  const r = radii(bends); if (r) R = r;
  const d = trace(bends, R), g = geometry(bends, R);
  wv.querySelectorAll('.ribbon').forEach((p) => set(p, { d, 'stroke-width': sw * p.dataset.k }));
  set($('.ln-grab'), { d, 'stroke-width': Math.max(sw, 44 * VW / (wv.clientWidth || VW)) });
  $('#soft-blur').setAttribute('stdDeviation', sw * .13);
  $('.geo-out').innerHTML = g; $('.geo-in').innerHTML = g;
  $('.spine').setAttribute('d', d);
  wv.querySelectorAll('.pt').forEach((c, i) => set(c, { cx: bends[i].x, cy: bends[i].y, r: R[i], 'aria-valuenow': Math.round(R[i] / sw * 100), 'aria-valuetext': `${(R[i] / sw).toFixed(2)} of the stroke` }));
}
/* The light sits on the line and follows the bend being pulled. */
function light(x) {
  warm = x; $('#heat').setAttribute('gradientTransform', `translate(${x - VW / 2} 0)`);
  $('#heat-in').setAttribute('gradientTransform', `translate(${x - VW / 2} 0)`);
  $('.wave').style.setProperty('--x', (x / VW * 100).toFixed(2) + '%');
}
function follow(x) {
  cancelAnimationFrame(glow);
  const step = () => { const d = x - warm; if (calm.matches || Math.abs(d) < 1) return light(x); light(warm + d * .09); glow = requestAnimationFrame(step); };
  step();
}
function move(i, x, y) {
  const c = bends[i], was = { ...c }, pad = R[i] + sw / 2 + 7;
  x = clamp(x, 40, VW - 40); y = clamp(y, pad, VH - pad);
  /* go as far towards the hand as the line allows, then slide along whatever stopped it */
  for (const [tx, ty] of [[x, y], [x, null], [null, y]]) {
    const sx = c.x, sy = c.y; let a = 0, b = 1;
    for (let k = 0; k < 9; k++) {
      const t = k ? (a + b) / 2 : 1;
      if (tx !== null) c.x = mix(sx, tx, t); if (ty !== null) c.y = mix(sy, ty, t);
      if (radii(bends)) { a = t; if (t === 1) break; } else b = t;
    }
    if (tx !== null) c.x = mix(sx, tx, a); if (ty !== null) c.y = mix(sy, ty, a);
  }
  if (!radii(bends)) Object.assign(c, was);
  drawWave(); follow(c.x);
}
const at = (e) => { const r = wv.getBoundingClientRect(), k = VW / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
wv.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.ln-grab') || e.button) return;
  e.preventDefault(); cancelAnimationFrame(morph);
  const [x, y] = at(e), p = { x, y };
  drag = bends.reduce((best, c, i) => dist(c, p) < dist(bends[best], p) ? i : best, 0);
  off = [bends[drag].x - x, bends[drag].y - y]; // the line follows the hand without a jump
  wv.setPointerCapture(e.pointerId); wv.classList.add('is-drag'); drawWave(); follow(bends[drag].x);
});
wv.addEventListener('pointermove', (e) => { if (drag === null) return; const [x, y] = at(e); move(drag, x + off[0], y + off[1]); });
for (const n of ['pointerup', 'pointercancel']) wv.addEventListener(n, () => { if (drag === null) return; drag = null; wv.classList.remove('is-drag'); drawWave(); });
wv.addEventListener('keydown', (e) => {
  const k = { ArrowUp: [0, -10], ArrowDown: [0, 10], ArrowLeft: [-10, 0], ArrowRight: [10, 0] }[e.key], i = e.target.dataset.i;
  if (k && i) { e.preventDefault(); cancelAnimationFrame(morph); move(+i, bends[i].x + k[0], bends[i].y + k[1]); }
});

/* the two controls: a range with two handles, and the stroke with one */
function knobs() {
  const w = (v, a, b) => (v - a) / (b - a) * 100, A = w(lo, LIMIT, WIDEST), B = w(hi, LIMIT, WIDEST), S = w(sw, +$('#ws').min, +$('#ws').max);
  $('#soft').style.cssText = `--a:${A}%;--b:${B}%`; $('#thick').style.cssText = `--a:0%;--b:${S}%`;
  $('#v-lo').textContent = lo.toFixed(2); $('#v-hi').textContent = hi.toFixed(2); $('#v-s').textContent = Math.round(sw);
  $('#v-lo').style.cssText = `--p:${A}`; $('#v-hi').style.cssText = `--p:${B}`; $('#v-s').style.cssText = `--p:${S}`;
  $('#s-lo').value = lo * 100; $('#s-hi').value = hi * 100; $('#ws').value = sw;
}
function tune(apply) { cancelAnimationFrame(morph); const was = [lo, hi, sw]; apply(); if (!radii(bends)) [lo, hi, sw] = was; knobs(); drawWave(); }
$('#s-lo').addEventListener('input', (e) => tune(() => { lo = Math.min(e.target.value / 100, hi - .1); }));
$('#s-hi').addEventListener('input', (e) => tune(() => { hi = Math.max(e.target.value / 100, lo + .1); }));
$('#ws').addEventListener('input', (e) => tune(() => { sw = +e.target.value; }));

function another() {
  const n = bends.length, gap = VW / n;
  for (let k = 0; k < 400; k++) {
    const b = bends.map((_, i) => ({ x: gap * (i + .5) + (Math.random() - .5) * gap * .7, y: VH * (i % 2 ? .24 + Math.random() * .22 : .54 + Math.random() * .22), q: Math.random() }));
    if (!clash(b, b.map((c) => sw * (lo + c.q * (hi - lo))))) return b;
  }
  return null;
}
$('#wn').addEventListener('click', () => {
  const to = another(); if (!to) return;
  cancelAnimationFrame(morph);
  const from = bends.map((c) => ({ ...c })), t0 = performance.now();
  const step = (now) => {
    const t = calm.matches ? 1 : clamp((now - t0) / 700, 0, 1), e = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    bends = to.map((c, i) => ({ x: mix(from[i].x, c.x, e), y: mix(from[i].y, c.y, e), q: mix(from[i].q, c.q, e) }));
    drawWave(); if (t < 1) morph = requestAnimationFrame(step);
  };
  step(t0); follow(to.reduce((a, c) => c.q > a.q ? c : a).x);
});
function layWave() {
  const w = innerWidth < 700 ? 640 : 1440; if (w === VW) return drawWave();
  cancelAnimationFrame(morph); VW = w; VH = w > 700 ? 540 : 600; drag = null; sw = w > 700 ? 84 : 78; lo = .6; hi = 1.5;
  wv.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
  bends = (w > 700 ? [[150, 350, .45], [365, 205, .7], [560, 380, .1], [800, 200, 1], [1010, 372, .3], [1240, 235, .6]] : [[70, 400, .5], [215, 200, .8], [370, 440, .2], [545, 220, .7]]).map(([x, y, q]) => ({ x, y, q }));
  /* No dots on the curve: the line itself is the handle. The bends stay as focus stops for the keyboard. */
  const heat = (id, c) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${-VW * .1}" x2="${VW * 1.1}">${c.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  wv.innerHTML = `<defs>${heat('heat', [[0, '#1a0407'], [.2, '#4a0f0c'], [.38, '#d8430f'], [.5, '#F37021'], [.62, '#d8430f'], [.8, '#4a0f0c'], [1, '#1a0407']])}${heat('heat-in', [[0, '#2b080a'], [.2, '#7a2210'], [.38, '#F37021'], [.5, '#ffb067'], [.62, '#F37021'], [.8, '#7a2210'], [1, '#2b080a']])}
    <filter id="soft-f" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur id="soft-blur" stdDeviation="10"/></filter>
    <mask id="on-line" maskUnits="userSpaceOnUse" x="-80" y="-80" width="${VW + 160}" height="${VH + 160}"><path class="ribbon" data-k="1" fill="none" stroke="#fff"/></mask></defs>
    <g class="geo geo-out"></g><path class="ribbon" data-k="1" fill="none" stroke="url(#heat)"/><g mask="url(#on-line)"><path class="ribbon" data-k=".56" fill="none" stroke="url(#heat-in)" filter="url(#soft-f)"/><g class="geo geo-in"></g><path class="spine" fill="none"/></g>
    <path class="ln-grab" fill="none"/>` + bends.map((_, i) => `<circle class="pt" data-i="${i}" tabindex="0" role="slider" aria-label="Bend ${i + 1}" aria-valuemin="55" aria-valuemax="200"/>`).join('');
  R = bends.map(() => sw * LIMIT); knobs(); drawWave(); light(bends[w > 700 ? 3 : 1].x);
}

$('#nm').value = st.name;
new ResizeObserver(place).observe(stage);
new ResizeObserver(layWave).observe(wv.parentElement);
drawBox(); layWave();
})();
