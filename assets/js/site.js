// Small, dependency-free behaviour layer.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Entrance: reveal [data-enter] blocks once fonts are ready (600ms at most).
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 600))])
    .then(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

  // 2. Header hides on scroll down, returns on scroll up.
  const head = document.querySelector('.site-head');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (head && !reduce) head.classList.toggle('is-hidden', y > lastY && y > 240);
    lastY = y;
  }, { passive: true });
  addEventListener('focusin', () => head && head.classList.remove('is-hidden'));

  // 3. Films: muted loops play while on screen. A button (where present) pauses and resumes.
  const vids = [...document.querySelectorAll('video[data-autoplay]')];
  const setState = (v, playing) => {
    const b = v.parentElement.querySelector('.vid-toggle');
    if (!b) return;
    b.dataset.state = playing ? 'playing' : 'paused';
    b.setAttribute('aria-label', playing ? 'Pause film' : 'Play film');
  };
  vids.forEach((v) => {
    v.userPaused = reduce; // under reduced motion, films wait for a press
    v.addEventListener('play', () => setState(v, true));
    v.addEventListener('pause', () => setState(v, false));
    const b = v.parentElement.querySelector('.vid-toggle');
    b && b.addEventListener('click', () => {
      if (v.paused) { v.userPaused = false; v.play().catch(() => {}); }
      else { v.userPaused = true; v.pause(); }
    });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting && !v.userPaused) { v.preload = 'auto'; v.play().catch(() => {}); }
        else if (!isIntersecting && !v.paused) v.pause();
      });
    }, { threshold: 0.2 });
    vids.forEach((v) => io.observe(v));
  }

  // 3b. Grid films: on a mouse they play only while their card is hovered;
  //     on touch screens they play while on screen, like the others.
  const hoverVids = [...document.querySelectorAll('video[data-hover-play]')];
  if (finePointer && !reduce) {
    hoverVids.forEach((v) => {
      const card = v.closest('.hov') || v.parentElement;
      card.addEventListener('pointerenter', () => { v.preload = 'auto'; v.play().catch(() => {}); });
      card.addEventListener('pointerleave', () => v.pause());
      card.addEventListener('focusin', () => v.play().catch(() => {}));
      card.addEventListener('focusout', () => v.pause());
    });
  } else if (!reduce && 'IntersectionObserver' in window) {
    const io2 = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.5 });
    hoverVids.forEach((v) => io2.observe(v));
  }

  // 5. The name: near the pointer, letters swap weight (light "Hamed" turns heavy, heavy "Shojaei" turns light)
  //    and widen a little. Mozilla Headline's weight (200-700) and width (75-125) axes do the work.
  const name = document.querySelector('.name-fx');
  if (name && !reduce) {
    const chars = [...name.querySelectorAll('.ch')];
    const cur = chars.map(() => 0);
    const from = chars.map((c) => (c.closest('em') ? 640 : 260));
    const to = chars.map((c) => (c.closest('em') ? 220 : 700));
    let px = null, py = null, lastMove = -1e9, raf = 0, visible = true;
    const D0 = 100, D1 = 114;
    const tick = (now) => {
      const fs = parseFloat(getComputedStyle(name).fontSize);
      const R = fs * 1.5;
      const idle = now - lastMove > 2600 || px === null;
      const nr = name.getBoundingClientRect();
      // idle: a slow, soft swell travels across the name
      const waveX = nr.left + ((now / 7000) % 1.3 - 0.15) * nr.width;
      let busy = false;
      chars.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let t;
        if (idle) {
          const d = (cx - waveX) / (fs * 1.4);
          t = 0.55 * Math.exp(-d * d);
        } else {
          const d = Math.hypot(px - cx, (py - cy) * 1.3);
          const k = Math.max(0, 1 - d / R);
          t = k * k * (3 - 2 * k);
        }
        cur[i] += (t - cur[i]) * (idle ? 0.06 : 0.14);
        if (Math.abs(t - cur[i]) > 0.002) busy = true;
        c.style.fontVariationSettings = `"wght" ${(from[i] + (to[i] - from[i]) * cur[i]).toFixed(1)}, "wdth" ${(D0 + (D1 - D0) * cur[i]).toFixed(1)}`;
      });
      raf = (visible && (idle || busy)) ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
    addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; lastMove = performance.now(); kick(); }, { passive: true });
    document.addEventListener('pointerleave', () => { px = null; kick(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(name);
    }
    kick();
  }

})();
