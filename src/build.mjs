// Builds the site from one source.
//   node src/build.mjs
// Output at the site root: index.html, work.html, about.html, contact.html, projects/<slug>.html
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projects as allProjects, capabilities } from './projects.mjs';
import { maksBody } from './maks.mjs';
// featured projects first, so numbering matches everywhere
const projects = [...allProjects.filter((p) => p.featured), ...allProjects.filter((p) => !p.featured)];

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const index = JSON.parse(readFileSync(join(ROOT, 'assets/img/index.json'), 'utf8'));
const V = Date.now().toString(36); // cache-busting stamp for css/js links
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nn = (i) => String(i + 1).padStart(2, '0');
const featured = projects.filter((p) => p.featured);

// ---------- media helpers ----------
function dims(p, name) {
  const d = index[p]?.[name];
  if (!d) throw new Error(`Missing image ${p}/${name}`);
  const [w, h] = d;
  const w1 = Math.min(w, 2400);
  return { w: w1, h: Math.round((h * w1) / w), sm: Math.min(w, 900) };
}
function img(a, p, name, { sizes = '100vw', alt = '', cls = '', eager = false, pos = '' } = {}) {
  const d = dims(p, name);
  const base = `${a}img/${p}/${name}`;
  const srcset = d.sm < d.w ? `${base}-sm.webp ${d.sm}w, ${base}.webp ${d.w}w` : `${base}.webp ${d.w}w`;
  return `<img src="${base}.webp" srcset="${srcset}" sizes="${sizes}" width="${d.w}" height="${d.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${pos ? ` style="object-position:${pos}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
// A muted loop. `toggle` adds a pause button (films longer than a few seconds).
function film(a, src, { label = '', toggle = true, cls = '', hover = false } = {}) {
  return `<video class="${cls}" muted loop playsinline preload="none" poster="${a}video/${src}.jpg" ${hover ? 'data-hover-play' : 'data-autoplay'} aria-label="${esc(label)}"><source src="${a}video/${src}.mp4" type="video/mp4"></video>${toggle ? `<button class="vid-toggle" type="button" aria-label="Pause film" data-state="paused"><span aria-hidden="true"></span></button>` : ''}`;
}
const arrow = `<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const larr = `<svg class="arr arr-l" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const rarr = `<svg class="arr arr-r" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;

const letters = (word, tag) => `<${tag} class="w" aria-hidden="true">${[...word].map((c) => `<span class="ch">${c}</span>`).join('')}</${tag}>`;

// ---------- chrome ----------
function head({ a, title, desc, path, ogImg, extra = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site.domain}/${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${site.domain}/${path}">
<meta property="og:image" content="${site.domain}/assets/${ogImg}">
${ogImg.startsWith('share') ? `<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="${esc(title)}">\n` : ''}<meta property="og:site_name" content="Hamed Shojaei">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${site.domain}/assets/${ogImg}">
<meta name="theme-color" content="#0e0f0d">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${a}icon.svg" type="image/svg+xml">
<link rel="preload" href="${a}fonts/mozilla-headline-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a}fonts/mozilla-text-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}css/site.css?v=${V}">
<script>document.documentElement.classList.add('js');addEventListener('pageswap',(e)=>{if(e.viewTransition&&!document.documentElement.classList.contains('vt-lift'))e.viewTransition.skipTransition()})</script>
<script src="${a}js/site.js?v=${V}" defer></script>${extra ? `\n${extra}` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;
}

function header({ b, current }) {
  const link = (href, label, key) => `<a href="${b}${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<header class="site-head">
  <div class="wrap head-row">
    <a class="mark" href="${b}index.html" aria-label="${site.name}, home">Hamed Shojaei<span class="dot" aria-hidden="true">.</span></a>
    <nav class="nav" aria-label="Main">
      ${link('work.html', 'Work', 'work')}
      ${link('about.html', 'About', 'about')}
      ${link('contact.html', 'Contact', 'contact')}
    </nav>
  </div>
</header>`;
}

function contactBand({ b }) {
  return `<section class="cta" aria-labelledby="cta-h">
  <div class="wrap cta-in">
    <p class="label">New project</p>
    <h2 id="cta-h" class="cta-h"><span class="ln">Have a brand that</span> <span class="ln">needs a <em>reason?</em></span></h2>
    <div class="cta-row">
      <a class="mail-link" href="mailto:${site.email}">${site.email}</a>
      <a class="btn" href="${b}contact.html">Start a project ${arrow}</a>
    </div>
  </div>
</section>`;
}

function footer({ b }) {
  return `<footer class="site-foot">
  <div class="wrap">
    <p class="foot-word" aria-hidden="true">Hamed <em>Shojaei</em></p>
    <div class="foot-row">
      <p>Brand designer. Selected work ${site.year}.</p>
      <ul class="foot-links">
        <li><a href="${b}work.html">Work</a></li>
        <li><a href="mailto:${site.email}">Email</a></li>
        <li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></li>
      </ul>
      <div class="foot-copy">
        <p>&copy; ${site.year} ${site.name}</p>
        <p class="foot-credit">Website by <a class="text-link" href="https://pooria-ghahramani.com" target="_blank" rel="noopener">Pooria</a></p>
      </div>
    </div>
  </div>
</footer>
</body>
</html>`;
}

// ---------- /12go: a private pitch for 12GO Biking (not linked from the site, not indexed) ----------
// The proposal and the clickable prototype are plain static files in 12go/proposal and 12go/prototype.
// Links are absolute so hamedshojaei.com/12go works with or without the trailing slash.
function pitch12go() {
  const a = '/assets/', b = '/';
  const card = (n, title, text, href, cta, extra = '') => `<article class="pitch-card">
    <p class="pitch-n" aria-hidden="true">${n}</p>
    <h2 class="pitch-h"><a href="${href}">${title}</a></h2>
    <p class="pitch-t">${text}</p>
    <div class="pitch-foot"><a class="btn" href="${href}">${cta} ${arrow}</a>${extra}</div>
  </article>`;
  return `${head({ a, title: 'Redesign for 12GO Biking, by Hamed Shojaei', desc: 'A redesign proposal for 12gobiking.nl and a clickable prototype of the homepage, e-bike category and product page.', path: '12go/', ogImg: 'share.jpg', extra: '<meta name="robots" content="noindex, nofollow">' })}
${header({ b, current: '' })}
<main id="main">
<section class="page-hero wrap" aria-labelledby="pg-h" data-enter>
  <p class="label">For 12GO Biking &middot; December 2026</p>
  <h1 id="pg-h" class="page-h"><span class="ln">Make the website sell</span> <span class="ln">what the <em>store</em> already sells.</span></h1>
  <p class="lead pitch-lead">A redesign proposal for 12gobiking.nl, and a clickable prototype of the three pages that earn the most: the homepage, the e-bike category and the product page.</p>
</section>

<section class="pitch wrap" aria-label="Proposal and prototype">
  ${card('01', 'Proposal', 'What the audit found, what we keep, the approach inside your current Magento theme, the timeline and the investment. In Dutch and English.', '/12go/proposal/', 'Read the proposal')}
  ${card('02', 'Prototype', 'The redesign, clickable. Try it on your phone and on a desktop, in Dutch or English.', '/12go/prototype/', 'Open the prototype', `<p class="pitch-links label"><a href="/12go/prototype/">Home</a><a href="/12go/prototype/e-bikes.html">E-bikes</a><a href="/12go/prototype/gazelle-grenoble-c8-hmb.html">Product</a></p>`)}
</section>
</main>
${footer({ b })}`;
}

// ---------- home: the lift ----------
// One room per project, stacked like floors. Scrolling moves a camera between them (assets/js/lift.js).
// The first project is the top floor; the counter reads 7/7 and counts down.
function home() {
  const a = 'assets/';
  const N = projects.length;
  const floors = projects.map((p, i) => ({ n: N - i, slug: p.slug, name: p.name, kind: p.kind, url: `projects/${p.slug}.html` }));
  const dot = `<span class="l-dot" aria-hidden="true"></span>`;
  return `${head({ a, title: `${site.name}, brand designer`, desc: 'Hamed Shojaei designs brand identities, packaging and campaigns built on research and one clear idea. Selected work: MAKS, Ramzinex, BODAYGA, Rada Coin, KAJ Mehr, ESPARLOUS and Letro.', path: '', ogImg: 'share.jpg', extra: `<link rel="stylesheet" href="${a}css/lift.css?v=${V}">\n<link rel="modulepreload" href="${a}js/vendor/three.module.min.js">\n<script type="module" src="${a}js/lift.js?v=${V}"></script>` })}
<div class="lift" data-lift>
  <canvas class="l-canvas" aria-hidden="true"></canvas>
  <div class="l-fallback" aria-hidden="true"></div>
  <div class="l-grain" aria-hidden="true"></div>
  <div class="l-veil" aria-hidden="true"></div>
  <div class="l-mask" aria-hidden="true"></div>

  <header class="l-top">
    <h1 class="l-name name-fx"><a href="index.html" aria-label="${site.name}, brand designer">${letters('Hamed', 'span')} ${letters('Shojaei', 'em')}</a></h1>
    <p class="l-tag">Hamed Shojaei is a brand designer.<br>Identities built on research and one clear idea.</p>
    <nav class="l-nav" aria-label="Main">
      <a href="work.html">Work${dot}</a>
      <a href="about.html">About${dot}</a>
      <a href="contact.html">Contact${dot}</a>
    </nav>
  </header>

  <main id="main" class="l-main">
    <p class="l-count" aria-hidden="true"><span class="l-roll"><span class="l-cur">${N}</span></span><span class="l-slash">/</span><span>${N}</span></p>
    <p class="l-proj" aria-live="polite"><span class="l-pname">${esc(projects[0].name)}</span><span class="l-pkind">${esc(projects[0].kind)}</span></p>
    <ol class="sr" aria-label="Projects">
      ${floors.map((f) => `<li><a href="${f.url}">${f.n}F: ${esc(f.name)}, ${esc(f.kind)}</a></li>`).join('\n      ')}
    </ol>
  </main>

  <footer class="l-bottom">
    <button class="l-email" type="button" data-copy="${site.email}"><span class="l-e-idle">Email</span><span class="l-e-done" aria-hidden="true">Copied</span><span class="sr" aria-live="polite" data-copy-status></span></button>
    <a class="l-explore" href="${floors[0].url}" data-explore>Explore <span class="l-tri" aria-hidden="true"></span></a>
    <nav class="l-ticks" aria-label="Floors">
      ${floors.map((f, i) => `<button type="button" data-floor="${i}" aria-label="${f.n}F, ${esc(f.name)}"${i === 0 ? ' aria-current="true"' : ''}><span></span></button>`).join('')}
    </nav>
  </footer>
  <p class="l-hint" aria-hidden="true">Scroll</p>
</div>
<script type="application/json" id="lift-data">${JSON.stringify(floors)}</script>
</body>
</html>`;
}

// ---------- work ----------
function work() {
  const b = '', a = 'assets/';
  // layout pattern per row: wide + narrow, then narrow + wide
  const cards = projects
    .map((p, i) => {
      const alone = i === projects.length - 1 && i % 2 === 0; // odd count: the last card takes the row
      const wide = alone || (Math.floor(i / 2) % 2 === 0 ? i % 2 === 0 : i % 2 === 1);
      return `<li class="wcard ${wide ? 'is-wide' : 'is-narrow'}${alone ? ' is-full' : ''}">
      <a href="projects/${p.slug}.html" class="hov">
        <span class="media">${film(a, wide ? `loop-${p.slug}` : `loop-${p.slug}-v`, { label: `${p.name} work in motion`, toggle: false, hover: true })}</span>
        <span class="wcap">
          <span class="wcap-top"><span class="cap-n">${nn(i)}</span><span class="wcap-name">${esc(p.name)}</span></span>
          <span class="wcap-kind">${esc(p.kind)}</span>
          <span class="wcap-scope">${p.scope.slice(0, 4).map(esc).join(' &middot; ')}</span>
        </span>
      </a>
    </li>`;
    })
    .join('\n    ');

  return `${head({ a, title: `Work by ${site.name}`, desc: 'Seven brand identity projects by Hamed Shojaei across fintech, commerce, power tools, gold, travel, architecture and digital products.', path: 'work.html', ogImg: 'share.jpg' })}
${header({ b, current: 'work' })}
<main id="main">
<section class="work-hero wrap" aria-labelledby="w-h" data-enter>
  <p class="label">Selected work ${site.year}</p>
  <h1 id="w-h" class="page-h">Work</h1>
  <div class="work-intro">
    <p class="lead">Seven identities across fintech, commerce, power tools, gold, travel, architecture and digital product. Each one starts with research and ends in a system the client can use every day.</p>
    <ul class="work-sectors" aria-label="Sectors">${projects.map((p) => `<li>${esc(p.sector)}</li>`).join('')}</ul>
  </div>
</section>
<ol class="wgrid wrap" aria-label="All projects">
    ${cards}
</ol>
</main>
${contactBand({ b })}
${footer({ b })}`;
}

// ---------- project ----------
function galleryBlock(p, blk, a) {
  const r = blk.ratio ? ` style="--r:${blk.ratio}"` : '';
  switch (blk.t) {
    case 'full':
      return `<figure class="g g-full">${img(a, p.slug, blk.img, { alt: `${p.name} brand work` })}</figure>`;
    case 'wide':
      return `<figure class="g g-wide wrap">${img(a, p.slug, blk.img, { sizes: '(max-width: 760px) 100vw, 80vw', alt: `${p.name} brand work` })}</figure>`;
    case 'tall':
      return `<figure class="g g-tall wrap">${img(a, p.slug, blk.img, { sizes: '(max-width: 760px) 100vw, 640px', alt: `${p.name} campaign layout` })}</figure>`;
    case 'pair':
    case 'trio':
    case 'quad': {
      const sz = { pair: '50vw', trio: '33vw', quad: '25vw' }[blk.t];
      return `<div class="g g-${blk.t} wrap"${r}>${blk.imgs.map((n) => `<figure>${img(a, p.slug, n, { sizes: `(max-width: 760px) 100vw, ${sz}`, alt: `${p.name} brand application` })}</figure>`).join('')}</div>`;
    }
    case 'video':
      return `<div class="g ${blk.narrow ? 'g-narrow' : 'g-wide'} wrap"><figure class="vid" style="--r:${blk.ratio || '16/9'}">${film(a, blk.src, { label: `${p.name} film` })}</figure></div>`;
    case 'vpair':
      return `<div class="g g-pair wrap" style="--r:16/9">${blk.srcs.map((s) => `<figure class="vid" style="--r:16/9">${film(a, s, { label: `${p.name} film` })}</figure>`).join('')}</div>`;
    case 'text': {
      const s = p.story[blk.i];
      return `<div class="g g-text wrap"><p class="label">${s.label}</p><div><h2 class="h3">${s.h}</h2>${[].concat(s.p).map((t) => `<p>${t}</p>`).join('')}</div></div>`;
    }
  }
  throw new Error('Unknown block ' + blk.t);
}

function standardBody(p, i, a, b) {
  const lead = !p.storyInGallery && p.story[0] ? p.story[0] : null;
  return `<section class="p-hero" aria-labelledby="p-h">
  <div class="wrap p-top" data-enter>
    <p class="label"><a class="crumb" href="${b}work.html">Work</a> / ${nn(i)} &mdash; ${esc(p.kind)}</p>
    <h1 id="p-h" class="p-h">${esc(p.name)}</h1>
    <p class="p-line"><em>${esc(p.line)}</em></p>
  </div>
  ${p.heroVideo === `loop-${p.slug}` ? '' : `<div class="wrap"><figure class="vid p-film" style="--r:${p.heroRatio}">${film(a, p.heroVideo, { label: `${p.name} film` })}</figure></div>`}
</section>

<section class="p-story wrap" aria-label="About the project">
  <dl class="p-meta">
    <div><dt class="label">Client</dt><dd>${esc(p.name)}</dd></div>
    <div><dt class="label">Sector</dt><dd>${esc(p.sector)}</dd></div>
    <div><dt class="label">Scope</dt><dd>${p.scope.map(esc).join('<br>')}</dd></div>
  </dl>
  <div class="p-text">
    <p class="lead">${esc(p.intro)}</p>
    ${lead ? `<p class="label">${lead.label}</p><h2 class="h3">${lead.h}</h2><p>${lead.p}</p>` : ''}
  </div>
</section>

<div class="gallery">
${p.gallery.map((blk) => galleryBlock(p, blk, a)).join('\n')}
</div>`;
}

function projectPage(p, i) {
  const b = '../', a = '../assets/';
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return `${head({ a, title: `${p.name}: ${p.kind} by ${site.name}`, desc: p.intro, path: `projects/${p.slug}.html`, ogImg: `share/${p.slug}.jpg`, extra: p.page === 'tools' ? `<link rel="stylesheet" href="${a}css/maks.css?v=${V}">\n<script src="${a}js/maks.js?v=${V}" defer></script>` : '' })}
${header({ b, current: 'work' })}
<main id="main" class="project">
<section class="p-stage" aria-label="${esc(p.name)} film">
  <figure class="stage-frame"><video muted loop playsinline autoplay preload="auto" poster="${a}video/loop-${p.slug}.jpg" data-autoplay data-stage="${p.slug}" aria-label="${esc(p.name)} work in motion"><source src="${a}video/loop-${p.slug}.mp4" type="video/mp4"></video></figure>
  <script>/* from the lift's Explore: show its last frame before the first paint, the film still autoplays and site.js moves it to that moment */(()=>{try{const s=JSON.parse(sessionStorage.getItem('lift-film')||'null');if(!s||s.slug!==${JSON.stringify(p.slug)}||Date.now()-s.at>8000)return;document.documentElement.classList.add('from-lift');const f=document.currentScript.previousElementSibling;if(s.still){const i=new Image();i.className='stage-still';i.alt='';i.src=s.still;f.append(i);}}catch(e){}})()</script>
  <div class="stage-bar wrap">
    <p class="label"><span class="stage-n">${projects.length - i}/${projects.length}</span> ${esc(p.name)}</p>
    <a class="label stage-back" href="${b}index.html#${projects.length - i}f">Back to the lift</a>
    <a class="label stage-down" href="#p-h">Scroll</a>
  </div>
</section>
${p.page === 'tools' ? maksBody({ p, a, b, img, esc, n: nn(i) }) : standardBody(p, i, a, b)}

<nav class="pnav wrap" aria-label="More projects">
  <a class="pnav-prev" href="${prev.slug}.html"><span class="label">${larr} Previous</span><span class="pnav-name">${esc(prev.name)}</span></a>
  <a class="pnav-all" href="${b}work.html"><span class="label">All projects</span><span class="pnav-name">Work</span></a>
  <a class="pnav-next" href="${next.slug}.html"><span class="label">Next ${rarr}</span><span class="pnav-name">${esc(next.name)}</span></a>
</nav>
</main>
${contactBand({ b })}
${footer({ b })}`;
}

// ---------- about & contact ----------
function about() {
  const b = '', a = 'assets/';
  return `${head({ a, title: `About ${site.name}, brand designer`, desc: 'Hamed Shojaei is a brand designer working across strategy, identity, packaging, signage and campaigns.', path: 'about.html', ogImg: 'share.jpg' })}
${header({ b, current: 'about' })}
<main id="main">
<section class="page-hero wrap" aria-labelledby="ab-h" data-enter>
  <p class="label">About</p>
  <h1 id="ab-h" class="page-h"><span class="ln">I give brands a <em>reason</em></span> <span class="ln">to look the way they do.</span></h1>
</section>

<section class="about wrap" aria-label="Biography">
  <div class="about-text">
    <p class="lead">I&rsquo;m Hamed Shojaei, a brand designer. My recent work runs from a crypto exchange and a cannabis marketplace to gold coin packaging, a travel brand and an architecture practice.</p>
    <p>Each project starts the same way. I find out what the audience actually needs to believe, look for one idea that says it, and push that idea through every place the brand appears: the app, the pack, the poster, the office door.</p>
    <p>For Ramzinex that idea was the angle of a university gate. For BODAYGA it was a busy corner shop. For KAJ Mehr it was a mask. Different markets, the same habit: research first, then one clear idea, carried all the way.</p>
  </div>
  <figure class="about-fig vid" style="--r:4/5">${film(a, 'loop-ramzinex-v', { label: 'Ramzinex work in motion', toggle: false })}</figure>
</section>

<section class="about-lists wrap" aria-label="Capabilities and clients">
  <div>
    <h2 class="label">What I do</h2>
    <ul class="cap-list">${capabilities.map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
  <div>
    <h2 class="label">Selected clients</h2>
    <ul class="cap-list">${projects.map((p) => `<li><a href="projects/${p.slug}.html">${esc(p.name)}</a></li>`).join('')}</ul>
  </div>
</section>

<section class="quote wrap" aria-label="A line I keep">
  <blockquote><p>&ldquo;Reality is created by the mind; we can change our reality by changing our mind.&rdquo;</p><footer class="label">Plato, on the first page of my portfolio</footer></blockquote>
</section>
</main>
${contactBand({ b })}
${footer({ b })}`;
}

function contact() {
  const b = '', a = 'assets/';
  return `${head({ a, title: `Contact ${site.name}`, desc: 'Start a brand identity, packaging or campaign project with Hamed Shojaei.', path: 'contact.html', ogImg: 'share.jpg' })}
${header({ b, current: 'contact' })}
<main id="main">
<section class="contact wrap" aria-labelledby="ct-h" data-enter>
  <p class="label">Contact</p>
  <h1 id="ct-h" class="page-h"><span class="ln">Let&rsquo;s talk</span> <span class="ln">about your <em>brand.</em></span></h1>
  <div class="contact-grid">
    <div>
      <p class="lead">A few lines are enough: who you are, what you want to change, and when you need it.</p>
      <a class="mail-link big" href="mailto:${site.email}?subject=New%20project">${site.email}</a>
    </div>
    <ul class="contact-list">
      <li><span class="label">Email</span><a href="mailto:${site.email}">${site.email}</a></li>
      <li><span class="label">Instagram</span><a href="${site.instagram}" target="_blank" rel="noopener">${site.instagramHandle}</a></li>
      <li><span class="label">Work</span><a href="work.html">See all projects</a></li>
    </ul>
  </div>
</section>
</main>
${footer({ b })}`;
}

// ---------- write ----------
for (const old of ['mono', 'color', 'projects']) {
  const d = join(ROOT, old);
  if (existsSync(d)) rmSync(d, { recursive: true });
}
mkdirSync(join(ROOT, 'projects'), { recursive: true });
writeFileSync(join(ROOT, 'index.html'), home());
writeFileSync(join(ROOT, 'work.html'), work());
writeFileSync(join(ROOT, 'about.html'), about());
writeFileSync(join(ROOT, 'contact.html'), contact());
mkdirSync(join(ROOT, '12go'), { recursive: true });
writeFileSync(join(ROOT, '12go', 'index.html'), pitch12go());
projects.forEach((p, i) => writeFileSync(join(ROOT, 'projects', `${p.slug}.html`), projectPage(p, i)));
console.log('Built', 4 + projects.length, 'pages');
