// Films that play while on screen, and the clients sheet.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const films = [...document.querySelectorAll('[data-film]')];
if (films.length) {
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !target.dataset.held) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.2 });
  for (const film of films) {
    if (calm.matches) film.dataset.held = '1';
    if (!film.closest('a')) { // on a card the whole picture is a link
      const hold = document.createElement('button');
      hold.type = 'button';
      hold.className = 'hold';
      hold.setAttribute('aria-label', 'Pause film');
      hold.setAttribute('aria-pressed', String(!!film.dataset.held));
      hold.addEventListener('click', () => {
        if (film.dataset.held) { delete film.dataset.held; film.play().catch(() => {}); } else { film.dataset.held = '1'; film.pause(); }
        hold.setAttribute('aria-pressed', String(!!film.dataset.held));
      });
      film.after(hold);
    }
    seen.observe(film);
  }
}

const sheet = document.getElementById('clients');
if (sheet) {
  const open = () => { if (!sheet.open) { sheet.showModal(); sheet.scrollTop = 0; } };
  document.querySelector('[data-open="clients"]').addEventListener('click', open);
  sheet.querySelector('[data-close]').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) sheet.close(); });
  sheet.addEventListener('close', () => { if (location.hash === '#clients') history.replaceState(null, '', location.pathname); });
  if (location.hash === '#clients') open();
  addEventListener('hashchange', () => { if (location.hash === '#clients') open(); });

  const chips = [...sheet.querySelectorAll('[data-filter]')];
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
      for (const li of sheet.querySelectorAll('[data-field]')) li.hidden = chip.dataset.filter !== 'All' && li.dataset.field !== chip.dataset.filter;
    });
  }
}
