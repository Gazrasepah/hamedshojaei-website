// The two working tools on the MAKS page: the packaging grid and the soft wave.
// Simplified versions of the tools built for the project. No dependencies.
(() => {
const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const here = document.currentScript.src.replace(/js\/maks\.js.*$/, '');

/* ---------- a soft wave: flat at every point ---------- */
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

let cur = 'DL1', mode = 'print';
const st = { w: 200, h: 210, name: 'Cordless Drill' };
$('#prod').innerHTML = Object.keys(products).map((k) => `<button type="button" data-p="${k}">${k}</button>`).join('');

function pickProduct(k) {
  cur = k; const p = products[k];
  Object.assign(st, { w: p.w, h: p.h, name: p.name });
  $('#bw').value = p.w; $('#bh').value = p.h; $('#nm').value = p.name;
  drawBox();
}
/* break a name into lines that fit the identity column */
function lines(name, max) {
  const out = [''];
  for (const w of name.split(/\s+/)) {
    if (out.at(-1) && (out.at(-1) + ' ' + w).length > max) out.push(w);
    else out[out.length - 1] = (out.at(-1) + ' ' + w).trim();
  }
  return out.slice(0, 3);
}
function drawBox() {
  const p = products[cur], { w: W, h: H } = st, D = 65;
  const m = Math.min(W, H) * .05, g = m / 2, col = (W - 2 * m - 2 * g) / 3, t = Math.min((col - 2 * g) / 3, 1.9 * m);
  const cx = m + col + g, cw = 2 * col + g, foot = 1.5 * m, bot = H - m;
  const hero = { x: cx, y: m + 2.5 * m, w: cw, h: bot - foot - g - 3.5 * m };
  const tiles = p.tiles.map((_, i) => i < 3 ? [m + i * (t + g), bot - t] : [m + (i - 3) * (t + g), bot - 2 * t - g]);
  const fs = Math.min(m * .92, col / 6.1), nameL = lines(st.name, 9), s = W + m, sw = D - 2 * m;
  const badge = (x, y, bw) => `<rect x="${x}" y="${y}" width="${bw}" height="${bw * .68}" rx="${bw * .06}" fill="#1d1c1b"/><text x="${x + bw * .1}" y="${y + bw * .38}" font-size="${bw * (cur.length > 3 ? .27 : .36)}" font-weight="800" fill="#fff">${cur}</text><text x="${x + bw * .1}" y="${y + bw * .57}" font-size="${bw * .13}" fill="#F37021">${p.sub}</text>`;
  const print = `
    <g clip-path="url(#front)"><path d="${wavePath([[-W * .12, H * .66], [W * .02, H * .66], [W * .46, H * .96], [W * .93, H * .43], [W * 1.2, H * .6]])}" fill="none" stroke="url(#fade)" stroke-width="${Math.min(W, H) * .2}"/></g>
    ${badge(m, m, col * .46)}
    ${nameL.map((l, i) => `<text x="${m}" y="${m + col * .32 + fs * (1 + i * 1.1)}" font-size="${fs}" font-weight="800" fill="#fff">${esc(l)}</text>`).join('')}
    ${p.big ? `<text x="${m}" y="${m + col * .32 + fs * (1.55 + nameL.length * 1.1)}" font-size="${fs * 1.5}" font-weight="800" fill="#fff">${p.big}</text>` : ''}
    <g fill="#fff" transform="translate(${W - m - 7.1 * m} ${m}) scale(${7.1 * m / 96})"><path d="${SYMBOL}"/><g transform="translate(29.8)">${word}</g></g>
    ${p.photo ? `<image href="${here}img/maks/drill.webp" x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}"/>` : `<rect x="${hero.x}" y="${hero.y}" width="${hero.w}" height="${hero.h}" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width=".4" stroke-dasharray="2 1.4"/><text x="${hero.x + hero.w / 2}" y="${hero.y + hero.h / 2}" font-size="${m * .5}" fill="#fff" text-anchor="middle">Product photo</text>`}
    ${tiles.map(([x, y], i) => { const [a, b] = p.tiles[i]; return `<rect x="${x}" y="${y}" width="${t}" height="${t}" rx="${t * .09}" fill="#fff"/><text x="${x + t / 2}" y="${y + t * .52}" font-size="${Math.min(t * .32, t * 1.25 / a.length)}" font-weight="800" fill="#1d1c1b" text-anchor="middle">${a}</text><text x="${x + t / 2}" y="${y + t * .78}" font-size="${Math.min(t * .2, t * 1.4 / b.length)}" fill="#1d1c1b" text-anchor="middle">${b}</text>`; }).join('')}
    <text x="${cx}" y="${bot - m * .35}" font-size="${m * .8}" font-weight="800" fill="#fff">Tools for life</text>
    <text x="${W - m}" y="${bot - m * .8}" font-size="${m * .46}" font-weight="800" fill="#fff" text-anchor="end">1 YEAR</text><text x="${W - m}" y="${bot - m * .3}" font-size="${m * .46}" fill="#fff" text-anchor="end">GUARANTEE</text>
    <g fill="#fff" transform="translate(${s} ${m}) scale(${sw / 66.2})">${word}</g>
    <text x="${s}" y="${m + 17}" font-size="${Math.min(6.2, sw * 1.36 / st.name.length)}" font-weight="800" fill="#fff">${esc(st.name)}</text>
    ${badge(s, m + 25, sw * .5)}
    ${p.tiles.map(([a, b], i) => `<text x="${s}" y="${m + 58 + i * 5.6}" font-size="3.2" fill="#fff">${b}</text><text x="${s + sw}" y="${m + 58 + i * 5.6}" font-size="3.2" font-weight="800" fill="#fff" text-anchor="end">${a}</text>`).join('')}
    <text x="${s}" y="${bot}" font-size="5.7" font-weight="800" fill="#fff">Tools for life</text>`;
  const cell = (x, y, w, h, l = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width=".5"/><text x="${x + 1.6}" y="${y + 5}" font-size="3.8" font-weight="700" fill="#fff">${mode === 'both' ? '' : l}</text>`;
  const grid = cell(m, m, col, Math.max(5 * m, col * .32 + fs * (nameL.length * 1.1 + (p.big ? 1.9 : .4))), 'Identity') + cell(cx, m, cw, 1.6 * m, 'Logo') + cell(hero.x, hero.y, hero.w, hero.h, 'Product') + cell(cx, bot - foot, cw, foot, 'Footer')
    + tiles.map(([x, y]) => cell(x, y, t, t)).join('') + cell(s, m, sw, 11, 'Logo') + cell(s, m + 14, sw, 36, 'Identity') + cell(s, m + 53, sw, 32, 'Specs') + cell(s, bot - 9, sw, 9, 'Tagline')
    + `<path d="M0 ${bot}H${W + D}" stroke="#d3122a" stroke-width=".6"/>`;
  $('#box').setAttribute('viewBox', `-1 -1 ${W + D + 2} ${H + 2}`);
  $('#box').innerHTML = `<defs><clipPath id="front"><rect width="${W}" height="${H}"/></clipPath><linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" x2="${W}"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient></defs>
    <rect width="${W + D}" height="${H}" fill="#F37021"/>${mode !== 'grid' ? print : ''}${mode !== 'print' ? grid : ''}<path d="M${W} 0V${H}" stroke="#1d1c1b" stroke-opacity=".5" stroke-width=".5" stroke-dasharray="2 1.5"/>`;
  $('#ow').textContent = W + ' mm'; $('#oh').textContent = H + ' mm';
  $('#rule').textContent = `m is 5% of the short side: ${+m.toFixed(1)} mm. Margins, gutters, logo and type all come from it.`;
  document.querySelectorAll('#prod button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === cur));
  document.querySelectorAll('#mode button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === mode));
}
$('#prod').addEventListener('click', (e) => e.target.dataset.p && pickProduct(e.target.dataset.p));
$('#mode').addEventListener('click', (e) => { if (e.target.dataset.m) { mode = e.target.dataset.m; drawBox(); } });
$('#bw').addEventListener('input', (e) => { st.w = +e.target.value; drawBox(); });
$('#bh').addEventListener('input', (e) => { st.h = +e.target.value; drawBox(); });
$('#nm').addEventListener('input', (e) => { st.name = e.target.value; drawBox(); });
$('#ctl').addEventListener('submit', (e) => e.preventDefault());

/* ---------- soft wave tool ---------- */
/* For a flat-ended curve with handles at half the span, the bend radius at a point is
   1.5 * (dx / 2)^2 / |dy|. Keeping it above 0.55 * stroke caps how far dy can go. */
let sw = 54, pts = [[60, 230], [240, 300], [420, 140], [610, 330], [790, 180], [970, 280], [1140, 210]];
const cap = (i, j) => 1.5 * ((pts[i][0] - pts[j][0]) / 2) ** 2 / (.55 * sw);
function settle(i, y) {
  let lo = sw / 2 + 12, hi = 460 - sw / 2 - 12;
  for (const j of [i - 1, i + 1]) if (pts[j]) { lo = Math.max(lo, pts[j][1] - cap(i, j)); hi = Math.min(hi, pts[j][1] + cap(i, j)); }
  return lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, y));
}
// No dots on the curve: the line itself is the handle. The points stay as focus stops for the keyboard.
$('#wv').innerHTML = `<path class="ln-draw" fill="none" stroke="#F37021"/><path class="ln-grab" fill="none"/>` + pts.map((_, i) => `<circle class="pt" r="15" data-i="${i}" tabindex="0" role="slider" aria-label="Point ${i + 1} height" aria-valuemin="0" aria-valuemax="460"/>`).join('');
function drawWave() {
  const d = wavePath(pts);
  $('.ln-draw').setAttribute('d', d); $('.ln-draw').setAttribute('stroke-width', sw);
  $('.ln-grab').setAttribute('d', d); $('.ln-grab').setAttribute('stroke-width', Math.max(sw, 44 * 1200 / ($('#wv').clientWidth || 1200)));
  document.querySelectorAll('#wv circle').forEach((c, i) => { c.setAttribute('cx', pts[i][0]); c.setAttribute('cy', pts[i][1]); c.setAttribute('aria-valuenow', Math.round(460 - pts[i][1])); });
}
function move(i, x, y) {
  const gap = sw * 1.5;
  if (i > 0 && i < pts.length - 1) {
    const was = pts[i][0];
    pts[i][0] = Math.min(pts[i + 1][0] - gap, Math.max(pts[i - 1][0] + gap, x));
    const fits = [i - 1, i + 1].every((j) => Math.abs(pts[j][1] - y) <= cap(i, j));
    if (!fits && Math.abs(settle(i, y) - pts[i][1]) > 60) pts[i][0] = was;
  }
  pts[i][1] = settle(i, y); 
  if ([i - 1, i + 1].some((j) => pts[j] && Math.abs(pts[j][1] - pts[i][1]) > cap(i, j) + .5)) relax();
  drawWave();
}
function relax() { for (let k = 0; k < 6; k++) pts.forEach((p, i) => { p[1] = settle(i, p[1]); }); }
let drag = null;
let off = [0, 0];
const at = (e) => { const r = $('#wv').getBoundingClientRect(), k = 1200 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
$('.ln-grab').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const [x, y] = at(e);
  drag = pts.reduce((best, p, i) => Math.abs(p[0] - x) < Math.abs(pts[best][0] - x) ? i : best, 0);
  off = [pts[drag][0] - x, pts[drag][1] - y]; // the line follows the hand without a jump
  $('#wv').setPointerCapture(e.pointerId); $('#wv').classList.add('is-drag');
});
$('#wv').addEventListener('pointermove', (e) => { if (drag === null) return; const [x, y] = at(e); move(drag, x + off[0], y + off[1]); });
for (const n of ['pointerup', 'pointercancel']) $('#wv').addEventListener(n, () => { drag = null; $('#wv').classList.remove('is-drag'); });
$('#wv').addEventListener('keydown', (e) => {
  const k = { ArrowUp: [0, -10], ArrowDown: [0, 10], ArrowLeft: [-10, 0], ArrowRight: [10, 0] }[e.key], i = e.target.dataset.i;
  if (k && i) { e.preventDefault(); move(+i, pts[i][0] + k[0], pts[i][1] + k[1]); }
});
$('#ws').addEventListener('input', (e) => { sw = +e.target.value; relax(); drawWave(); });
$('#wn').addEventListener('click', () => {
  const up = Math.random() < .5 ? 0 : 1;
  pts = pts.map((_, i) => [60 + i * 180 + (i && i < 6 ? Math.random() * 50 - 25 : 0), i % 2 === up ? 90 + Math.random() * 110 : 260 + Math.random() * 110]);
  relax(); drawWave();
});

pickProduct('DL1'); drawWave();
})();
