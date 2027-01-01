// Builds the site from src/content.mjs.
//   node src/build.mjs            fails if a picture or film is missing
//   node src/build.mjs --draft    builds anyway and lists what is missing
//   node src/build.mjs --deploy   also deletes the pictures of hidden projects (Vercel runs this on its own copy)
// Output at the site root: index.html (Work), play.html, about.html, projects/<slug>.html
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from './content.mjs';

const { about, board, intro, numbers, playIntro, site } = content;
const projects = content.projects.filter((p) => !p.hidden);
const hidden = new Set(content.projects.filter((p) => p.hidden).map((p) => p.slug));
const shown = (cols) => {
  const column = (c, i) => (c.moves && hidden.has(c.moves[0]) ? c.moves[1] : i);
  const all = cols.flatMap((col, i) => col.filter((c) => !hidden.has(c.to)).map((c) => [column(c, i), c]));
  return cols.map((_, i) => all.filter(([at]) => at === i).map(([, c]) => c));
};
const work = shown(content.work);
const play = shown(content.play);
const filters = content.filters.filter((f) => projects.some((p) => p.field === f));
const mosaic = content.mosaic.map(([pic, d, m, owner]) => [owner && hidden.has(owner[0]) ? owner[1] : pic, d, m]);

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const draft = process.argv.includes('--draft');
const missing = new Set();
const need = (path) => { if (!existsSync(join(ROOT, path))) missing.add(path); return path; };
const stamp = (path) => createHash('sha1').update(readFileSync(join(ROOT, path))).digest('hex').slice(0, 8);
const CSS = `assets/css/grid.css?v=${stamp('assets/css/grid.css')}`;
const JS = `assets/js/grid.js?v=${stamp('assets/js/grid.js')}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

// ---------- pictures and films ----------
// shape: [desktop w, h, phone w, h]
const SHAPES = {
  full: [1296, 729, 350, 197], tall: [640, 800, 350, 438], flat: [640, 392, 350, 214],
  sq: [640, 640, 350, 350], 43: [640, 480, 350, 263], r109: [640, 576, 350, 315], r74: [640, 367, 350, 201],
};
const CARD = { 169: [416, 234, 350, 197], 11: [416, 416, 350, 350], 45: [416, 520, 350, 438], 34: [416, 555, 350, 467] };

function media(pic, folder, [w, h, mw, mh], { eager = false, cls = '' } = {}) {
  const box = `class="m${pic.fit ? ' fit' : ''}${cls && ` ${cls}`}" style="--s:${w}/${h};--sm:${mw}/${mh}${pic.fit ? `;background:${pic.fit}` : ''}"`;
  if (pic.film) {
    need(`assets/video/${pic.name}.mp4`); need(`assets/video/${pic.name}.jpg`);
    return `<div ${box}><video muted loop playsinline preload="none" poster="/assets/video/${pic.name}.jpg" aria-label="${esc(pic.alt)}" data-film><source src="/assets/video/${pic.name}.mp4" type="video/mp4"></video></div>`;
  }
  const base = `/assets/img/${pic.name.includes('/') ? '' : `${folder}/`}${pic.name}`;
  need(`${base.slice(1)}.webp`); need(`${base.slice(1)}-m.webp`);
  return `<div ${box}><picture><source media="(max-width: 760px)" srcset="${base}-m.webp"><img src="${base}.webp" width="${w}" height="${h}" alt="${esc(pic.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture></div>`;
}

// ---------- page frame ----------
function page({ path, title, desc, share, current, body, extra = '' }) {
  const url = `${site.domain}/${path}`;
  const link = (href, label) => `<a href="${href}"${current === label ? ' aria-current="page"' : ''}>${label}</a>`;
  need(`assets/share/${share}.jpg`);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.domain}/assets/share/${share}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e0f0d">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/mozilla-headline-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/mozilla-text-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/${CSS}">
<script src="/${JS}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <a class="mark" href="/" aria-label="${site.name}, home">Hamed <b>Shojaei</b></a>
  <nav aria-label="Main">${link('/', 'Work')}${link('/play.html', 'Play')}${link('/about.html', 'About')}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot"><div><a href="mailto:${site.email}">${site.email}</a><a href="${site.instagram}" rel="me">Instagram</a></div></footer>
${extra}</body>
</html>
`;
  mkdirSync(dirname(join(ROOT, path || 'index.html')), { recursive: true });
  writeFileSync(join(ROOT, path || 'index.html'), html);
}

// ---------- shared pieces ----------
const lines = (arr) => arr.map((l) => `<span>${esc(l)}</span>`).join(' ');

function card(c, eager) {
  const pr = bySlug[c.to];
  const d = Array.isArray(c.shape) ? c.shape : CARD[c.shape].slice(0, 2);
  const m = CARD[c.ms || c.shape].slice(2);
  return `<a class="card" href="/projects/${c.to}.html" style="order:${c.m}">${media(c.pic, '', [...d, ...m], { eager })}
<span class="name">${esc(c.name || pr.name)}${c.tag ? ` <i>${esc(c.tag)}</i>` : ''}</span><span class="line">${esc(c.line || pr.line)}</span></a>`;
}
const grid = (cols) => `<div class="grid">${cols.map((col) => `<div class="col">${col.map((c, i) => card(c, i === 0)).join('\n')}</div>`).join('\n')}</div>`;

function sheet() {
  const rows = [...projects].sort((a, b) => a.name.localeCompare(b.name));
  return `<dialog class="sheet" id="clients" aria-labelledby="clients-title">
<div class="sheet-bar"><span aria-hidden="true">Clients</span><button type="button" data-close>Close</button></div>
<div class="sheet-in"><h2 id="clients-title">Clients</h2>
<div class="chips" role="group" aria-label="Filter by field">${['All', ...filters].map((f, i) => `<button type="button" data-filter="${f}" aria-pressed="${i === 0}">${f}</button>`).join('')}</div>
<ul>${rows.map((r) => `<li data-field="${r.field}"><a href="/projects/${r.slug}.html"><span class="who">${esc(r.name)}</span><span class="field">${r.field}</span><span class="go"><span>Case study </span>→</span></a></li>`).join('')}</ul></div>
</dialog>
`;
}

// ---------- project pages ----------
const cards = (items) => items.map(([h, t]) => `<div class="part"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');

function block(b, slug) {
  const m = (pic, shape) => media(pic, slug, Array.isArray(shape) ? shape : SHAPES[shape]);
  switch (b.t) {
    case 'full': return m(b.pics[0], 'full');
    case 'strip': return m(b.pics[0], [b.w, b.h, b.mw, b.mh]);
    case 'pair': return `<div class="row">${b.pics.map((x) => m(x, b.shape)).join('')}</div>`;
    case 'stack': return `<div class="row">${m(b.pics[0], 'tall')}<div class="stack">${m(b.pics[1], 'flat')}${m(b.pics[2], 'flat')}</div></div>`;
    case 'board': return `<section class="board"><h2>${board.title}</h2><p class="sub">${board.sub}</p><ol>${board.items.map(([h, t], i) => `<li>${media({ name: `board-${i + 1}`, alt: '' }, slug, [202, 252, 202, 252])}<h3>${i + 1} ${esc(h)}</h3><p>${esc(t)}</p></li>`).join('')}</ol></section>`;
    case 'idea': return `<section class="idea"><h2>${b.title}</h2><p class="lead">${esc(b.lead)}</p>
<figure>${m(b.gate, [1296, 1041, 350, 284])}<figcaption>${esc(b.gateCap)}</figcaption></figure>
<div class="row"><figure>${m(b.map, [640, 480, 350, 236])}<figcaption>${esc(b.mapCap)}</figcaption></figure><div class="stack parts-v">${cards(b.cards)}</div></div></section>`;
    case 'result': return `<section class="result"><h2>${b.title}</h2>
<dl class="figs">${b.numbers.map(([n, l, star]) => `<div><dt>${l}</dt><dd>${n}${star ? '<svg viewBox="0 0 36 36" aria-hidden="true"><path fill="currentColor" d="m18 1.8 5 10.7 11.7 1.5-8.6 8 2.2 11.6L18 27.9 7.7 33.6l2.2-11.6-8.6-8L13 12.5z"/></svg>' : ''}</dd></div>`).join('')}</dl>
<div class="parts">${b.quotes.map((q) => `<blockquote class="part"><p>${esc(q)}</p><footer>${esc(b.by)}</footer></blockquote>`).join('')}</div>
<p class="summary">${esc(b.summary)}</p></section>`;
    default: throw new Error(`Unknown block ${b.t}`);
  }
}

projects.forEach((pr, i) => {
  const next = projects[(i + 1) % projects.length];
  page({
    path: `projects/${pr.slug}.html`, share: pr.slug,
    title: `${pr.name}: ${pr.line} | ${site.name}`, desc: pr.story[0],
    body: `<article class="wrap project">
${media(pr.hero, pr.slug, SHAPES.full, { eager: true })}
<section class="story"><h1 class="vh">${esc(pr.name)}</h1>
<dl>${pr.credits.map(([k, val]) => `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl>
<div>${pr.story.map((s) => `<p>${esc(s)}</p>`).join('')}</div></section>
${pr.blocks.map((b) => block(b, pr.slug)).join('\n')}
${pr.parts ? `<section class="in-parts"><h2>The idea, in parts</h2><div class="parts">${cards(pr.parts)}</div></section>\n` : ''}<a class="next" href="/projects/${next.slug}.html"><span>${esc(next.name)} →</span><small>Next project</small></a>
</article>`,
  });
});

// ---------- Work, Play, About ----------
page({
  path: '', current: 'Work', share: 'home', title: `${site.name} | Brand designer`, desc: site.desc,
  body: `<div class="wrap">
<div class="intro"><h1>${lines(intro)}</h1>
<div class="toggle"><span>Case studies</span><button type="button" data-open="clients" aria-haspopup="dialog">All clients</button></div></div>
${grid(work)}
<section class="numbers"><h2>${numbers.title}</h2><p>${esc(numbers.note)}</p>
<ul>${numbers.items.map(([who, n, l]) => `<li><span class="who">${who}</span><span class="fig">${n}</span><span class="what">${esc(l)}</span></li>`).join('')}</ul></section>
</div>`,
  extra: sheet(),
});

page({
  path: 'play.html', current: 'Play', share: 'home', title: `Play | ${site.name}`, desc: playIntro.join(' '),
  body: `<div class="wrap"><div class="intro"><h1>${lines(playIntro)}</h1></div>\n${grid(play)}</div>`,
});

const pct = (x, t) => `${+((x / t) * 100).toFixed(3)}%`;
const tile = ([pic, d, m]) => {
  const pos = (b, W, H) => [pct(b[0], W), pct(b[1], H), pct(b[2], W), pct(b[3], H)];
  const [x, y, w, h] = pos(d, 1296, 672);
  const phone = m ? pos(m, 350, 596) : null;
  const mm = m || d;
  return `<div class="tile${m ? '' : ' wide-only'}" style="--x:${x};--y:${y};--w:${w};--h:${h}${phone ? `;--mx:${phone[0]};--my:${phone[1]};--mw:${phone[2]};--mh:${phone[3]}` : ''}">${media(pic, '', [d[2], d[3], mm[2], mm[3]], { eager: true })}</div>`;
};
const rows = (items, two) => `<ul class="${two ? 'two' : 'one'}">${items.join('')}</ul>`;
page({
  path: 'about.html', current: 'About', share: 'home', title: `About | ${site.name}`, desc: site.desc,
  body: `<div class="wrap"><div class="intro"><h1>${lines(intro)}</h1></div>
<div class="mosaic">${mosaic.map(tile).join('')}</div>
<div class="panels">
<section class="bio"><h2>About</h2>${about.text.map((t) => `<p>${esc(t)}</p>`).join('')}</section>
<div class="pcol">
<section class="panel o3"><h2>Clients</h2><a class="all" href="/#clients">All →</a>${rows([...projects].sort((a, b) => a.name.localeCompare(b.name)).map((r) => `<li><a href="/projects/${r.slug}.html">${esc(r.name)}</a></li>`))}</section>
<section class="panel o4"><h2>What I do</h2>${rows(about.services.map((s) => `<li>${s}</li>`))}</section>
</div>
<div class="pcol">
<section class="panel o2"><h2>Studios</h2>${rows(about.studios.map(([a, b]) => `<li>${a}<small>${b}</small></li>`), true)}</section>
<section class="panel o5"><h2>Tools I built</h2><a class="all" href="/play.html">All →</a>${rows(about.tools.map(([a, b]) => `<li>${a}<small>${b}</small></li>`), true)}</section>
<section class="panel o6" id="contact"><h2>Write to me</h2>${rows([`<li><a href="mailto:${site.email}">${site.email}</a><small>Email</small></li>`, `<li><a href="${site.instagram}" rel="me">${site.handle}</a><small>Instagram</small></li>`], true)}</section>
</div>
</div></div>`,
});

const drop = (path) => rmSync(join(ROOT, path), { recursive: true, force: true });
for (const slug of hidden) drop(`projects/${slug}.html`);
if (process.argv.includes('--deploy')) {
  for (const slug of hidden) for (const f of [`img/${slug}`, `img/cards/${slug}.webp`, `img/cards/${slug}-m.webp`, `share/${slug}.jpg`]) drop(`assets/${f}`);
  for (const [pic, , , owner] of content.mosaic) if (owner && hidden.has(owner[0])) for (const e of ['', '-m']) drop(`assets/img/${pic.name}${e}.webp`);
}

if (missing.size) {
  const msg = `${missing.size} missing:\n${[...missing].join('\n')}`;
  if (!draft) { console.error(msg); process.exit(1); }
  console.log(msg);
}
console.log(`Built ${projects.length + 3} pages.`);
