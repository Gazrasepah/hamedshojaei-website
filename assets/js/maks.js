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
  return { print, grid, m };
}

/* ---------- the bench: a box you resize by its edges, print and grid split by a line you slide ---------- */
const box = $('#box'), MIN = 180, MAXW = 340, MAXH = 300;
const st = { key: 'DL1', w: 200, h: 210, name: 'Cordless Drill', cut: .64 };
let view = {};
$('#prod').innerHTML = Object.entries(products).map(([k, p]) => `<button type="button" data-p="${k}"><svg viewBox="0 0 ${p.w} ${p.h}" style="--w:${p.w};--h:${p.h}" aria-hidden="true"><rect width="${p.w}" height="${p.h}" fill="#F37021"/>${art(k, p, 'mini' + k.replace('-', '')).print.split('<!--side-->')[0]}</svg><span>${k}</span></button>`).join('');
box.innerHTML = `<g id="b-dim"></g><g id="b-art"></g><rect id="b-face" class="hit-x"/>
  <g id="b-cut" class="grip hit-x" tabindex="0" role="slider" aria-label="Print and grid split" aria-valuemin="0" aria-valuemax="100"><rect class="hit"/><path class="cutline"/><rect class="knob" width="34" height="18" rx="9"/><text class="tag" id="t-p" text-anchor="end">Print</text><text class="tag" id="t-g">Grid</text></g>
  <g id="b-w" class="grip hit-x" tabindex="0" role="slider" aria-label="Box width" aria-valuemin="${MIN}" aria-valuemax="${MAXW}"><rect class="hit"/><rect class="bar" width="6" height="44" rx="3"/></g>
  <g id="b-h" class="grip hit-y" tabindex="0" role="slider" aria-label="Box height" aria-valuemin="${MIN}" aria-valuemax="${MAXH}"><rect class="hit"/><rect class="bar" width="44" height="6" rx="3"/></g>`;

/* Wide screens keep one scale, so a bigger box looks bigger. Phones refit when the hand lets go. */
function fit() {
  const cw = box.clientWidth, ch = box.clientHeight, phone = cw < 600;
  const padX = phone ? 38 : 64, top = 46, foot = 52;
  const k = Math.min((cw - 2 * padX) / (phone ? st.w + D + 24 : MAXW + D), (ch - top - foot) / (phone ? Math.max(st.h + 24, 230) : MAXH));
  view = { cw, ch, k, padX, base: phone ? (ch + top - foot + st.h * k) / 2 : ch - foot };
  box.setAttribute('viewBox', `0 0 ${cw} ${ch}`);
}
const set = (el, o) => { for (const n in o) el.setAttribute(n, o[n]); };
function drawBox() {
  const { cw, k, base } = view, W = st.w, H = st.h, T = W + D, a = art(st.key, st, 'main');
  const x0 = (cw - T * k) / 2, y0 = base - H * k, x1 = x0 + T * k, xf = x0 + W * k, xc = x0 + st.cut * T * k;
  $('#b-art').setAttribute('transform', `translate(${x0} ${y0}) scale(${k})`);
  $('#b-art').innerHTML = `<defs><clipPath id="c-print"><rect width="${st.cut * T}" height="${H}"/></clipPath><clipPath id="c-grid"><rect x="${st.cut * T}" width="${(1 - st.cut) * T}" height="${H}"/></clipPath></defs>
    <rect width="${T}" height="${H}" fill="#F37021"/><g clip-path="url(#c-print)">${a.print}</g><g clip-path="url(#c-grid)">${a.grid}</g><path d="M${W} 0V${H}" stroke="#1d1c1b" stroke-opacity=".5" stroke-width=".5" stroke-dasharray="2 1.5"/>`;
  const dy = y0 - 16, dx = x0 - 16, tick = (x, y, v) => v ? `M${x} ${y - 5}V${y + 5}` : `M${x - 5} ${y}H${x + 5}`;
  $('#b-dim').innerHTML = `<path d="M${x0} ${dy}H${x1}${tick(x0, dy, 1)}${tick(xf, dy, 1)}${tick(x1, dy, 1)}M${dx} ${y0}V${base}${tick(dx, y0)}${tick(dx, base)}"/>
    <text x="${(x0 + xf) / 2}" y="${dy - 8}" text-anchor="middle">${W} mm</text><text x="${(xf + x1) / 2}" y="${dy - 8}" text-anchor="middle">${D}</text><text transform="translate(${dx - 8} ${(y0 + base) / 2}) rotate(-90)" text-anchor="middle">${H} mm</text>`;
  set($('#b-face'), { x: x0, y: y0, width: T * k, height: H * k });
  set($('#b-cut .hit'), { x: xc - 22, y: y0, width: 44, height: H * k + 44 }); set($('.cutline'), { d: `M${xc} ${y0}V${base + 14}` });
  set($('.knob'), { x: xc - 17, y: base + 14 }); set($('#t-p'), { x: xc - 26, y: base + 28 }); set($('#t-g'), { x: xc + 26, y: base + 28 });
  set($('#b-w .hit'), { x: x1 - 12, y: y0, width: 44, height: H * k }); set($('#b-w .bar'), { x: x1 + 8, y: (y0 + base) / 2 - 22 });
  set($('#b-h .hit'), { x: x0, y: y0 - 14, width: T * k, height: 28 }); set($('#b-h .bar'), { x: (x0 + xf) / 2 - 22, y: y0 - 3 });
  set($('#b-cut'), { 'aria-valuenow': Math.round(st.cut * 100), 'aria-valuetext': `${Math.round(st.cut * 100)}% print` });
  set($('#b-w'), { 'aria-valuenow': W, 'aria-valuetext': W + ' mm' }); set($('#b-h'), { 'aria-valuenow': H, 'aria-valuetext': H + ' mm' });
  for (const [el, v] of [[$('#bw'), W], [$('#bh'), H]]) if (document.activeElement !== el) el.value = v;
  $('#rule').textContent = `${+a.m.toFixed(1)} mm`;
  document.querySelectorAll('#prod button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === st.key));
}
const size = (w, h) => { st.w = clamp(Math.round(w / 5) * 5, MIN, MAXW); st.h = clamp(Math.round(h / 5) * 5, MIN, MAXH); };
let play = 0;
function pickProduct(key) {
  const p = products[key], from = { w: st.w, h: st.h }, t0 = performance.now();
  st.key = key; st.name = p.name; $('#nm').value = p.name;
  cancelAnimationFrame(play);
  const step = (now) => {
    const t = calm.matches ? 1 : clamp((now - t0) / 380, 0, 1), e = 1 - (1 - t) ** 3;
    st.w = Math.round(from.w + (p.w - from.w) * e); st.h = Math.round(from.h + (p.h - from.h) * e);
    fit(); drawBox(); if (t < 1) play = requestAnimationFrame(step);
  };
  step(t0);
}
$('#prod').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pickProduct(b.dataset.p); });
$('#nm').addEventListener('input', (e) => { st.name = e.target.value; drawBox(); });
for (const [id, k, max] of [['#bw', 'w', MAXW], ['#bh', 'h', MAXH]]) {
  $(id).addEventListener('input', (e) => { const v = +e.target.value; if (v >= MIN && v <= max) { cancelAnimationFrame(play); st[k] = Math.round(v); fit(); drawBox(); } });
  $(id).addEventListener('change', (e) => { st[k] = clamp(Math.round(+e.target.value) || st[k], MIN, max); e.target.value = st[k]; fit(); drawBox(); });
}
$('#ctl').addEventListener('submit', (e) => e.preventDefault());

let hold = null;
box.addEventListener('pointerdown', (e) => {
  const g = e.target.closest('#b-w, #b-h, #b-cut, #b-face'); if (!g || e.button) return;
  e.preventDefault(); cancelAnimationFrame(play);
  const r = box.getBoundingClientRect(), T = st.w + D, x = e.clientX - r.left;
  hold = { id: g.id, x: e.clientX, y: e.clientY, w: st.w, h: st.h, cut: st.cut };
  if (g.id === 'b-face') { hold.cut = st.cut = clamp((x - (view.cw - T * view.k) / 2) / (T * view.k), 0, 1); drawBox(); }
  box.setPointerCapture(e.pointerId); box.dataset.hold = g.id;
});
box.addEventListener('pointermove', (e) => {
  if (!hold) return;
  const dx = (e.clientX - hold.x) / view.k, dy = (e.clientY - hold.y) / view.k;
  /* the box stays centred, so its edge follows the hand when the width grows by twice the move */
  if (hold.id === 'b-w') size(hold.w + 2 * dx, st.h);
  else if (hold.id === 'b-h') size(st.w, hold.h - dy);
  else st.cut = clamp(hold.cut + dx / (st.w + D), 0, 1);
  drawBox();
});
for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => { if (!hold) return; hold = null; delete box.dataset.hold; fit(); drawBox(); });
box.addEventListener('keydown', (e) => {
  const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key], id = e.target.id; if (!d) return;
  e.preventDefault();
  if (id === 'b-w') size(st.w + 5 * d, st.h); else if (id === 'b-h') size(st.w, st.h + 5 * d); else st.cut = clamp(st.cut + .05 * d, 0, 1);
  fit(); drawBox();
});

/* ---------- soft wave ---------- */
/* For a flat-ended curve with handles at half the span, the bend radius at a point is
   1.5 * (dx / 2)^2 / |dy|. Keeping it above 0.55 * stroke caps how far dy can go. */
const wv = $('#wv'), VH = 460;
let sw = 64, VW = 0, pts = [], ideas = [], picked = -1, morph = 0;
const bend = (p, i, j) => 1.5 * ((p[i][0] - p[j][0]) / 2) ** 2 / Math.max(.01, Math.abs(p[i][1] - p[j][1]));
const cap = (p, i, j) => 1.5 * ((p[i][0] - p[j][0]) / 2) ** 2 / (.55 * sw);
function settle(p, i, y) {
  let lo = sw / 2 + 16, hi = VH - sw / 2 - 16;
  for (const j of [i - 1, i + 1]) if (p[j]) { lo = Math.max(lo, p[j][1] - cap(p, i, j)); hi = Math.min(hi, p[j][1] + cap(p, i, j)); }
  return lo > hi ? (lo + hi) / 2 : clamp(y, lo, hi);
}
const relax = (p) => { for (let k = 0; k < 8; k++) p.forEach((q, i) => { q[1] = settle(p, i, q[1]); }); return p; };
const copy = (p) => p.map((q) => [...q]);
/* The line runs off both sides of the page. */
const run = (p) => { return wavePath(p).replace('M', `M-80 ${p[0][1]}L`) + `H${VW + 80}`; };
function idea() {
  const n = VW > 900 ? 7 : 5, gap = VW / (n - 1), up = Math.random() < .5 ? 0 : 1;
  return relax(Array.from({ length: n }, (_, i) => [i * gap + (i && i < n - 1 ? (Math.random() - .5) * gap * .3 : 0), i % 2 === up ? 80 + Math.random() * 110 : 270 + Math.random() * 110]));
}
function drawWave() {
  const d = run(pts);
  set($('.ln-draw'), { d, 'stroke-width': sw });
  set($('.ln-grab'), { d, 'stroke-width': Math.max(sw, 44 * VW / (wv.clientWidth || VW)) });
  wv.querySelectorAll('.pt').forEach((c, i) => set(c, { cx: clamp(pts[i][0], 20, VW - 20), cy: pts[i][1], 'aria-valuenow': Math.round(VH - pts[i][1]) }));
  const tight = Math.min(...pts.slice(1).map((_, i) => bend(pts, i, i + 1))) / sw;
  $('#wr').textContent = tight > 5 ? 'over 5' : tight.toFixed(2);
  $('#wlim').hidden = tight > .57;
  const c = $('.radius');
  if (drag === null) { c.style.display = 'none'; return; }
  /* the circle that fits inside the bend being pulled */
  const js = [drag - 1, drag + 1].filter((j) => pts[j]), j = js.reduce((a, b) => bend(pts, drag, a) < bend(pts, drag, b) ? a : b), r = bend(pts, drag, j);
  c.style.display = r < 300 ? '' : 'none';
  set(c, { cx: pts[drag][0], cy: pts[drag][1] + Math.sign(pts[j][1] - pts[drag][1]) * r, r });
}
function drawIdeas() {
  $('#ideas').innerHTML = ideas.map((p, i) => `<button type="button" data-n="${i}" aria-label="Wave ${i + 1}" aria-pressed="${i === picked}"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><path d="${run(relax(copy(p)))}" fill="none" stroke="#F37021" stroke-width="${sw}"/></svg></button>`).join('');
}
function glide(to) {
  cancelAnimationFrame(morph);
  const from = copy(pts), t0 = performance.now();
  const step = (now) => {
    const t = calm.matches ? 1 : clamp((now - t0) / 520, 0, 1), e = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    pts = to.map((q, i) => [from[i][0] + (q[0] - from[i][0]) * e, from[i][1] + (q[1] - from[i][1]) * e]);
    drawWave(); if (t < 1) morph = requestAnimationFrame(step);
  };
  step(t0);
}
function unpick() { picked = -1; $('#ideas').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false')); }
function move(i, x, y) {
  const gap = sw * 1.5;
  if (i > 0 && i < pts.length - 1) {
    const was = pts[i][0];
    pts[i][0] = clamp(x, pts[i - 1][0] + gap, pts[i + 1][0] - gap);
    const fits = [i - 1, i + 1].every((j) => Math.abs(pts[j][1] - y) <= cap(pts, i, j));
    if (!fits && Math.abs(settle(pts, i, y) - pts[i][1]) > 60) pts[i][0] = was;
  }
  pts[i][1] = settle(pts, i, y);
  if ([i - 1, i + 1].some((j) => pts[j] && Math.abs(pts[j][1] - pts[i][1]) > cap(pts, i, j) + .5)) relax(pts);
  if (picked > -1) unpick();
  drawWave();
}
let drag = null, off = [0, 0];
const at = (e) => { const r = wv.getBoundingClientRect(), k = VW / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
wv.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.ln-grab') || e.button) return;
  e.preventDefault(); cancelAnimationFrame(morph);
  const [x, y] = at(e);
  drag = pts.reduce((best, p, i) => Math.abs(p[0] - x) < Math.abs(pts[best][0] - x) ? i : best, 0);
  off = [pts[drag][0] - x, pts[drag][1] - y]; // the line follows the hand without a jump
  wv.setPointerCapture(e.pointerId); wv.classList.add('is-drag'); drawWave();
});
wv.addEventListener('pointermove', (e) => { if (drag === null) return; const [x, y] = at(e); move(drag, x + off[0], y + off[1]); });
for (const n of ['pointerup', 'pointercancel']) wv.addEventListener(n, () => { if (drag === null) return; drag = null; wv.classList.remove('is-drag'); drawWave(); });
wv.addEventListener('keydown', (e) => {
  const k = { ArrowUp: [0, -10], ArrowDown: [0, 10], ArrowLeft: [-10, 0], ArrowRight: [10, 0] }[e.key], i = e.target.dataset.i;
  if (k && i) { e.preventDefault(); cancelAnimationFrame(morph); move(+i, pts[i][0] + k[0], pts[i][1] + k[1]); }
});
$('#ws').addEventListener('input', (e) => { cancelAnimationFrame(morph); sw = +e.target.value; relax(pts); drawWave(); drawIdeas(); });
$('#ideas').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; picked = +b.dataset.n; glide(relax(copy(ideas[picked]))); $('#ideas').querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', i === picked)); });
$('#wn').addEventListener('click', () => { ideas = ideas.map(idea); picked = 0; drawIdeas(); glide(relax(copy(ideas[0]))); });
function layWave() {
  const w = innerWidth < 700 ? 640 : 1200; if (w === VW) return drawWave();
  cancelAnimationFrame(morph); VW = w; drag = null; picked = -1;
  wv.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
  pts = relax(w > 900 ? [[0, 250], [200, 330], [400, 120], [610, 350], [810, 160], [1000, 300], [1200, 190]] : [[0, 230], [150, 330], [320, 120], [490, 330], [640, 200]]);
  /* No dots on the curve: the line itself is the handle. The points stay as focus stops for the keyboard. */
  wv.innerHTML = `<path class="ln-draw" fill="none"/><circle class="radius" fill="none"/><path class="ln-grab" fill="none"/>` + pts.map((_, i) => `<circle class="pt" r="16" data-i="${i}" tabindex="0" role="slider" aria-label="Bend ${i + 1} height" aria-valuemin="0" aria-valuemax="${VH}"/>`).join('');
  ideas = Array.from({ length: 4 }, idea); drawIdeas(); drawWave();
}

$('#nm').value = st.name;
new ResizeObserver(() => { fit(); drawBox(); }).observe(box);
addEventListener('resize', layWave);
fit(); drawBox(); layWave();
})();
