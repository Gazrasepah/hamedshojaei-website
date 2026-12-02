/* Shared shell for the 12GO redesign concept: header, footer, language toggle, product cards. */
(function () {
  const KEY = '12go-concept-lang';
  let lang = 'nl';
  try { lang = localStorage.getItem(KEY) || (new URLSearchParams(location.search).get('lang')) || 'nl'; } catch (e) {}
  const listeners = [];
  const G = window.GO = {
    get lang() { return lang; },
    t(nl, en) { return lang === 'en' ? en : nl; },
    onLang(fn) { listeners.push(fn); fn(lang); },
    setLang(l) {
      lang = l;
      try { localStorage.setItem(KEY, l); } catch (e) {}
      document.documentElement.lang = l;
      document.querySelectorAll('[data-en]').forEach(el => {
        if (el.dataset.nl === undefined) el.dataset.nl = el.innerHTML;
        el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.nl;
      });
      document.querySelectorAll('[data-en-ph]').forEach(el => {
        if (el.dataset.nlPh === undefined) el.dataset.nlPh = el.placeholder;
        el.placeholder = l === 'en' ? el.dataset.enPh : el.dataset.nlPh;
      });
      document.querySelectorAll('[data-en-label]').forEach(el => {
        if (el.dataset.nlLabel === undefined) el.dataset.nlLabel = el.getAttribute('aria-label');
        el.setAttribute('aria-label', l === 'en' ? el.dataset.enLabel : el.dataset.nlLabel);
      });
      document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
      listeners.forEach(fn => fn(l));
    },
    money(v) {
      const whole = Math.floor(v), cents = Math.round((v - whole) * 100);
      const sep = lang === 'en' ? ',' : '.';
      const w = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      if (lang === 'en') return '€' + w + (cents ? '.' + String(cents).padStart(2, '0') : '');
      return w + ',' + (cents ? String(cents).padStart(2, '0') : '-');
    },
    stars(r) { const f = Math.round(r); return '★★★★★'.slice(0, f) + '☆☆☆☆☆'.slice(0, 5 - f); },
    toast(msg) {
      let el = document.querySelector('.toast');
      if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
      el.innerHTML = msg; el.classList.add('on');
      clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
    }
  };

  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  };
  G.icons = I;

  const page = document.body.dataset.page;
  const navItems = [
    ['Fietsen', 'Bikes', '#'], ['E-bikes', 'E-bikes', 'e-bikes.html', 'e-bikes'], ['Racefietsen', 'Road bikes', '#'], ['Mountainbikes', 'Mountain bikes', '#'],
    ['Onderdelen', 'Parts', '#'], ['Accessoires', 'Accessories', '#'], ['Kleding', 'Clothing', '#'], ['Black Friday', 'Black Friday', '#', null, 'deal']
  ];
  const langSwitch = `<div class="lang" role="group" aria-label="Taal / Language"><button type="button" data-l="nl" aria-pressed="true">NL</button><button type="button" data-l="en" aria-pressed="false">EN</button></div>`;

  const header = `
  <a class="skip" href="#main" data-en="Skip to content">Naar de inhoud</a>
  <div class="util"><div class="wrap">
    <a href="index.html#winkel"><span class="dot" aria-hidden="true"></span><span data-en="Store open today until 18:00 · Moordrecht">Winkel vandaag open tot 18:00 · Moordrecht</span></a>
    <span class="hide-m" data-en="Order before 21:00, delivered ride-ready tomorrow">Voor 21:00 besteld, morgen rijklaar thuis</span>
    <div class="sp"><a href="index.html#reviews"><span class="stars" aria-hidden="true">★★★★★</span> <span data-en="4.6 on Trustpilot · 23,989 reviews">4,6 op Trustpilot · 23.989 reviews</span></a><a href="#" data-en="Customer service">Klantenservice</a></div>
  </div></div>
  <header class="hdr"><div class="wrap">
    <div class="hdr-top">
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu">${I.menu}</button>
      <a class="logo" href="index.html" aria-label="12GO Biking home"><img src="assets/logo-12go.svg" alt="12GO Biking" width="74" height="48"></a>
      <form class="search" role="search" onsubmit="event.preventDefault();location.href='e-bikes.html'">
        <label class="sr" for="q" data-en="Search">Zoeken</label>
        <input id="q" type="search" placeholder="Zoek op merk, model of onderdeel" data-en-ph="Search by brand, model or part" autocomplete="off">
        <button type="submit" aria-label="Zoeken" data-en-label="Search">${I.search}</button>
      </form>
      <div class="hdr-actions">
        ${langSwitch}
        <a class="icon-btn" href="#" aria-label="Favorieten" data-en-label="Favourites">${I.heart}</a>
        <a class="icon-btn" href="#" aria-label="Mijn account" data-en-label="My account">${I.user}</a>
        <a class="icon-btn" href="#" aria-label="Winkelwagen" data-en-label="Cart">${I.cart}<span class="badge-n" id="cartN" hidden>0</span></a>
      </div>
    </div>
    <nav class="nav" aria-label="Hoofdmenu">
      ${navItems.map(n => `<a href="${n[2]}" ${n[3] === page ? 'aria-current="page"' : ''} class="${n[4] || ''}" data-en="${n[1]}">${n[0]}</a>`).join('')}
      <div class="nav-sp"><a href="index.html#winkel" data-en="The megastore">De megastore</a><a href="index.html#winkel" data-en="Test track">Testbaan</a><a href="#" data-en="Workshop">Werkplaats</a></div>
    </nav>
  </div></header>
  <div class="mnav" id="mnav" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="mnav-top"><a class="logo" href="index.html"><img src="assets/logo-12go.svg" alt="12GO Biking" width="58" height="38"></a><button class="icon-btn" type="button" data-close aria-label="Sluiten" data-en-label="Close">${I.close}</button></div>
    ${navItems.map(n => `<a href="${n[2]}"><span data-en="${n[1]}">${n[0]}</span>${I.chev}</a>`).join('')}
    <a href="index.html#winkel"><span data-en="Visit the megastore">Bezoek de megastore</span>${I.chev}</a>
    ${langSwitch}
  </div>`;

  const footer = `
  <footer class="ftr"><div class="wrap">
    <div class="cols">
      <div>
        <img class="logo-w" src="assets/logo-12go.svg" alt="12GO Biking" width="84" height="54">
        <p data-en="The largest bike shop in the Netherlands. Online, and in Moordrecht near Gouda.">De grootste fietsenwinkel van Nederland. Online, en in Moordrecht bij Gouda.</p>
        <p style="margin-top:12px" data-en="Grote Esch, Moordrecht · free parking">Grote Esch, Moordrecht · gratis parkeren</p>
      </div>
      <div><h3 data-en="Shop">Winkelen</h3><ul><li><a href="e-bikes.html">E-bikes</a></li><li><a href="#" data-en="City bikes">Stadsfietsen</a></li><li><a href="#" data-en="Road bikes">Racefietsen</a></li><li><a href="#">Mountainbikes</a></li><li><a href="#" data-en="Accessories">Accessoires</a></li></ul></div>
      <div><h3 data-en="Megastore">Megastore</h3><ul><li><a href="#" data-en="Test track">Testbaan</a></li><li><a href="#" data-en="Workshop">Werkplaats</a></li><li><a href="#">Bikefitting</a></li><li><a href="#" data-en="Lunch café">Lunchcafé</a></li><li><a href="#">Bikes4Africa</a></li></ul></div>
      <div><h3 data-en="Help">Hulp</h3><ul><li><a href="#" data-en="Delivery">Bezorging</a></li><li><a href="#" data-en="Exchange &amp; returns">Ruilen &amp; retour</a></li><li><a href="#" data-en="Warranty">Garantie</a></li><li><a href="#" data-en="Bike lease &amp; Fietsplan">Fietslease &amp; Fietsplan</a></li></ul></div>
      <div><h3 data-en="Contact">Contact</h3><ul><li><a href="#" data-en="Chat with an expert">Chat met een expert</a></li><li><a href="#">WhatsApp</a></li><li><a href="#" data-en="Book an appointment">Afspraak maken</a></li></ul></div>
    </div>
    <div class="legal"><span>© 2026 12GO Biking</span><span data-en="Redesign concept — product data and photos from 12gobiking.nl, December 2026">Redesign-concept — productdata en foto’s van 12gobiking.nl, december 2026</span></div>
  </div></footer>
  <div class="concept" role="region" aria-label="Concept navigation">
    <span class="lbl" data-en="Concept">Concept</span>
    <nav class="pg" aria-label="Concept pages">
      <a href="index.html" ${page === 'home' ? 'aria-current="page"' : ''}>Home</a>
      <a href="e-bikes.html" ${page === 'e-bikes' ? 'aria-current="page"' : ''} data-en="Category">Categorie</a>
      <a href="gazelle-grenoble-c8-hmb.html" ${page === 'pdp' ? 'aria-current="page"' : ''} data-en="Product">Product</a>
      <a href="proposal/" data-en="Proposal">Voorstel</a>
    </nav>
    ${langSwitch}
  </div>`;

  document.getElementById('shell-top').outerHTML = header;
  document.getElementById('shell-bottom').outerHTML = footer;

  // menu
  const mbtn = document.querySelector('.menu-btn'), mnav = document.getElementById('mnav');
  mbtn.addEventListener('click', () => { mnav.classList.add('open'); mbtn.setAttribute('aria-expanded', 'true'); mnav.querySelector('[data-close]').focus(); });
  mnav.querySelector('[data-close]').addEventListener('click', () => { mnav.classList.remove('open'); mbtn.setAttribute('aria-expanded', 'false'); mbtn.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mnav.classList.contains('open')) mnav.querySelector('[data-close]').click(); });
  document.addEventListener('click', e => { const b = e.target.closest('.lang button'); if (b) G.setLang(b.dataset.l); });

  // cart count
  G.addToCart = (name) => {
    const n = document.getElementById('cartN'); n.hidden = false; n.textContent = +n.textContent + 1;
    G.toast(G.t('<b>Toegevoegd</b>&nbsp;' + name, '<b>Added</b>&nbsp;' + name));
  };

  // product card
  const typeName = { stad: ['Stadsfiets', 'City bike'], sport: ['Sportief', 'Sporty'], transport: ['Transportfiets', 'Cargo-ready'] };
  G.pcard = (p, opts = {}) => {
    const save = p.list ? Math.round((1 - p.price / p.list) * 100) : 0;
    const flags = [];
    if (p.deal === 'bf') flags.push(`<span class="flag">Black Friday</span>`);
    if (p.deal === 'opkoop') flags.push(`<span class="flag o">${G.t('Opkoopdeal', 'Buy-out deal')}</span>`);
    if (p.deal === 'award') flags.push(`<span class="flag l">${G.t('VAB Fiets van het Jaar', 'VAB Bike of the Year')}</span>`);
    const specs = p.motor ? `<div class="specs"><span>${p.nm} Nm</span><span>${p.gears}</span><span>${p.drive === 'riem' ? G.t('Riem', 'Belt') : G.t('Ketting', 'Chain')}</span>${p.range ? `<span>${p.range}</span>` : ''}</div>` : (p.cat ? `<div class="specs"><span>${p.cat[lang]}</span></div>` : '');
    const stock = p.stock === false
      ? `<div class="stock no">${G.t('Levertijd op aanvraag', 'Lead time on request')}</div>`
      : `<div class="stock">${p.motor ? G.t('Op voorraad · vandaag ophalen', 'In stock · collect today') : G.t('Op voorraad · morgen in huis', 'In stock · delivered tomorrow')}</div>`;
    const href = p.href || '#';
    return `<article class="pcard">
      <a href="${href}" class="ph" aria-label="${p.brand} ${p.model}"><img loading="lazy" src="${IMG}${p.img}?profile=category_page_grid_retina" alt="${p.brand} ${p.model}"><div class="flags">${flags.join('')}</div></a>
      <div class="bd">
        <span class="br">${p.brand}</span>
        <a href="${href}" class="nm">${p.model}</a>
        ${specs}
        ${p.reviews ? `<div class="rate"><span class="st" aria-hidden="true">${G.stars(p.rating)}</span>${String(p.rating).replace('.', lang === 'en' ? '.' : ',')} (${p.reviews})</div>` : ''}
        <div class="price"><b>${G.money(p.price)}</b>${p.list ? `<s>${G.money(p.list)}</s><span class="save">−${save}%</span>` : ''}</div>
        ${stock}
        ${opts.compare ? `<label class="cmp"><input type="checkbox"> ${G.t('Vergelijken', 'Compare')}</label>` : ''}
      </div>
    </article>`;
  };

  document.addEventListener('DOMContentLoaded', () => G.setLang(lang));
  if (document.readyState !== 'loading') G.setLang(lang);
})();
