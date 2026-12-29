// The lift: every project is a room with a screen, and the rooms are stacked like floors.
// Scrolling (wheel, swipe, keys or the ticks) moves a camera between floors. On the way it
// leans and pulls back, so the neighbouring rooms come into view, then it settles square on.
// "Explore" flies into the screen and opens the project.
import * as THREE from './vendor/three.module.min.js';
import { Reflector } from './vendor/Reflector.js';
import { RectAreaLightUniformsLib } from './vendor/RectAreaLightUniformsLib.js';

const root = document.querySelector('[data-lift]');
const floors = JSON.parse(document.getElementById('lift-data').textContent);
const N = floors.length;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = getComputedStyle(document.documentElement);
const BG = css.getPropertyValue('--bg').trim() || '#0e0f0d';

// ---------- room dimensions (world units) ----------
const W = 10;          // room width
const RH = 4.4;        // room height
const D = 9;           // room depth
// floor-to-floor; the gap above each room is the dark slab. Taller on a phone, where the camera stands further back.
const H = innerWidth / innerHeight < 0.85 ? 9 : 6.6;
const SW = 5.9, SH = SW / 1.6;     // the screen, 16:10 like the films
const SY = 2.2;                    // screen centre above the floor
const EYE = 2.05;                  // camera height above the floor

// ---------- state ----------
let target = 0, cur = 0, shown = -1;
const start = parseInt((location.hash.match(/^#(\d)f$/) || [])[1], 10);
if (start >= 1 && start <= N) target = cur = N - start;
let px = 0, py = 0, spx = 0, spy = 0;       // pointer, smoothed pointer
let exploring = false, exploreT = 0, exploreStart = 0, leaving = false;

// ---------- UI ----------
const ui = {
  cur: root.querySelector('.l-cur'),
  roll: root.querySelector('.l-roll'),
  proj: root.querySelector('.l-proj'),
  pname: root.querySelector('.l-pname'),
  pkind: root.querySelector('.l-pkind'),
  explore: root.querySelector('[data-explore]'),
  ticks: [...root.querySelectorAll('.l-ticks button')],
  fallback: root.querySelector('.l-fallback'),
};

function showFloor(i, dir) {
  if (i === shown) return;
  const f = floors[i];
  const first = shown === -1;
  shown = i;
  ui.explore.href = f.url;
  ui.explore.setAttribute('aria-label', `Explore ${f.name}`);
  ui.ticks.forEach((t, k) => t.setAttribute('aria-current', k === i ? 'true' : 'false'));
  ui.fallback.style.backgroundImage = `url(assets/video/loop-${f.slug}.jpg)`;
  history.replaceState(null, '', `#${f.n}f`);
  if (first) { ui.cur.textContent = f.n; ui.pname.textContent = f.name; ui.pkind.textContent = f.kind; return; }

  // the counter rolls: going down the building, numbers leave upwards
  const out = ui.cur.cloneNode(true);
  out.className = 'l-out';
  ui.roll.appendChild(out);
  ui.cur.textContent = f.n;
  const s = dir > 0 ? 1 : -1;
  ui.cur.style.transition = 'none';
  ui.cur.style.transform = `translateY(${s * 100}%)`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ui.cur.style.transition = '';
    ui.cur.style.transform = 'translateY(0)';
    out.style.transform = `translateY(${-s * 100}%)`;
    out.style.opacity = '0';
  }));
  setTimeout(() => out.remove(), 800);

  ui.proj.classList.add('is-swapping');
  setTimeout(() => {
    ui.pname.textContent = f.name;
    ui.pkind.textContent = f.kind;
    ui.proj.classList.remove('is-swapping');
  }, 260);
}

// ---------- input ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let snapTimer = 0;
const moved = () => root.classList.add('has-moved');
let gestureFrom = null;   // the floor a wheel gesture started on
const snap = () => {
  if (gestureFrom !== null) {
    const d = target - gestureFrom;
    target = Math.abs(d) > 0.18 ? gestureFrom + Math.sign(d) * Math.max(1, Math.round(Math.abs(d))) : gestureFrom;
    gestureFrom = null;
  }
  target = clamp(Math.round(target), 0, N - 1);
};
const go = (i) => { target = clamp(i, 0, N - 1); moved(); };

addEventListener('wheel', (e) => {
  if (exploring) return;
  e.preventDefault();
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
  if (gestureFrom === null) gestureFrom = Math.round(target);
  target = clamp(target + dy * 0.0021, -0.25, N - 0.75);
  moved();
  clearTimeout(snapTimer);
  snapTimer = setTimeout(snap, 140);
}, { passive: false });

let drag = null;
root.addEventListener('pointerdown', (e) => {
  if (exploring || e.button > 0 || e.target.closest('a, button')) return;
  drag = { y: e.clientY, t0: target, last: e.clientY, time: performance.now(), v: 0 };
});
addEventListener('pointermove', (e) => {
  px = (e.clientX / innerWidth) * 2 - 1;
  py = (e.clientY / innerHeight) * 2 - 1;
  if (!drag) return;
  const now = performance.now();
  drag.v = (drag.last - e.clientY) / Math.max(1, now - drag.time);
  drag.last = e.clientY; drag.time = now;
  target = clamp(drag.t0 + (drag.y - e.clientY) / (innerHeight * 0.55), -0.25, N - 0.75);
  moved();
});
const endDrag = () => {
  if (!drag) return;
  const step = Math.abs(drag.v) > 0.35 ? Math.sign(drag.v) : 0;
  target = step ? clamp(Math.round(drag.t0) + step, 0, N - 1) : clamp(Math.round(target), 0, N - 1);
  drag = null;
};
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);

addEventListener('keydown', (e) => {
  if (exploring || e.target.closest('input, textarea')) return;
  const k = e.key;
  if (k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) { e.preventDefault(); go(Math.round(target) + 1); }
  else if (k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) { e.preventDefault(); go(Math.round(target) - 1); }
  else if (k === 'Home') { e.preventDefault(); go(0); }
  else if (k === 'End') { e.preventDefault(); go(N - 1); }
});
ui.ticks.forEach((t, i) => t.addEventListener('click', () => go(i)));
addEventListener('hashchange', () => {
  const n = parseInt((location.hash.match(/^#(\d)f$/) || [])[1], 10);
  if (n >= 1 && n <= N) go(N - n);
});

// Email: copy the address and say so
root.querySelectorAll('[data-copy]').forEach((btn) => {
  const status = btn.querySelector('[data-copy-status]');
  let t = 0;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.classList.add('is-copied');
      status.textContent = 'Email address copied';
      clearTimeout(t);
      t = setTimeout(() => { btn.classList.remove('is-copied'); status.textContent = ''; }, 1800);
    } catch { location.href = `mailto:${btn.dataset.copy}`; }
  });
});

// ---------- scene ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: root.querySelector('.l-canvas'), antialias: true, powerPreference: 'high-performance' });
} catch {
  root.classList.add('no-gl', 'is-ready');
}

const videos = [];
const screens = [];

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 24, 46);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  RectAreaLightUniformsLib.init();
  scene.add(new THREE.AmbientLight('#ffffff', 0.06));
  scene.add(new THREE.HemisphereLight('#d6dcd3', '#0a0b0a', 0.3));

  // ---------- materials: cast concrete, drawn once on a canvas ----------
  const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  function concrete(size, tone, blotch, grain) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d');
    g.fillStyle = `rgb(${tone},${tone},${tone})`; g.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i++) {                       // soft cloudy patches
      const r = 8 + rand() * size * 0.12, x = rand() * size, y = rand() * size;
      const k = rand() < 0.5 ? 0 : 255;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${k},${k},${k},${blotch * rand()})`); gr.addColorStop(1, `rgba(${k},${k},${k},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const img = g.getImageData(0, 0, size, size), d = img.data;   // fine grain and the odd pore
    for (let i = 0; i < d.length; i += 4) {
      let n = (rand() - 0.5) * grain;
      if (rand() < 0.0025) n -= 40;
      d[i] += n; d[i + 1] += n; d[i + 2] += n;
    }
    g.putImageData(img, 0, 0);
    // the faint lines where the formwork panels met
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(size / 2, 0); g.lineTo(size / 2, size); g.moveTo(0, size / 2); g.lineTo(size, size / 2); g.stroke();
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }
  const tex = (base, rx, ry, srgb = true) => { const t = base.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const wallBase = concrete(512, 150, 0.16, 26);
  const floorBase = concrete(512, 120, 0.22, 34);

  const wallMat = new THREE.MeshStandardMaterial({ color: '#7d8a80', map: tex(wallBase, 2, 1), roughnessMap: tex(wallBase, 2, 1, false), roughness: 1, metalness: 0 });
  const backMat = new THREE.MeshStandardMaterial({ color: '#7d8a80', map: tex(wallBase, 2, 1), roughnessMap: tex(wallBase, 2, 1, false), roughness: 1 });
  const sideMat = new THREE.MeshStandardMaterial({ color: '#7d8a80', map: tex(wallBase, 2, 1), roughnessMap: tex(wallBase, 2, 1, false), roughness: 1 });
  const ceilMat = new THREE.MeshStandardMaterial({ color: '#5b625c', map: tex(wallBase, 2, 2), roughness: 1 });
  const floorTop = new THREE.MeshStandardMaterial({ color: '#4a4f4b', map: tex(floorBase, 2, 2), roughnessMap: tex(floorBase, 2, 2, false), roughness: 0.62, metalness: 0, transparent: true, opacity: 0.8, depthWrite: false });
  const slabMat = new THREE.MeshStandardMaterial({ color: '#0d0f0d', roughness: 0.95 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#0c0d0c', roughness: 0.6 });
  const doorMat = new THREE.MeshStandardMaterial({ color: '#141614', roughness: 0.45, metalness: 0.2 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#1b1f1c', roughness: 0.7 });
  const loader = new THREE.TextureLoader();

  // the screens' light: three soft area lights that follow the floors nearest the camera
  const lamps = [0, 1, 2].map(() => {
    const l = new THREE.RectAreaLight('#ffffff', 0, SW * 1.02, SH * 1.02);
    scene.add(l);
    return l;
  });

  // average colour of a film frame, for the light it throws
  const probe = document.createElement('canvas'); probe.width = 8; probe.height = 5;
  const pctx = probe.getContext('2d', { willReadFrequently: true });
  const average = (src, out) => {
    try {
      pctx.drawImage(src, 0, 0, 8, 5);
      const d = pctx.getImageData(0, 0, 8, 5).data;
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      const n = d.length / 4;
      out.setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace);
      // keep some light even from a dark frame
      const m = Math.max(out.r, out.g, out.b);
      if (m < 0.35) out.multiplyScalar(0.35 / Math.max(m, 0.02));
    } catch { /* not ready yet */ }
  };

  const box = (w, h, d, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; };
  const plane = (w, h, mat) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const reflectSize = Math.round(Math.min(1024, innerWidth * Math.min(devicePixelRatio, 2) * 0.5));

  floors.forEach((f, i) => {
    const room = new THREE.Group();
    room.position.y = -i * H;
    scene.add(room);

    // shell
    const back = plane(W, RH, backMat); back.position.set(0, RH / 2, -D); room.add(back);
    const left = plane(D, RH, sideMat); left.rotation.y = Math.PI / 2; left.position.set(-W / 2, RH / 2, -D / 2); room.add(left);
    const right = plane(D, RH, sideMat); right.rotation.y = -Math.PI / 2; right.position.set(W / 2, RH / 2, -D / 2); room.add(right);
    const ceil = plane(W, D, ceilMat); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, RH, -D / 2); room.add(ceil);

    // the solid slab under the floor, so nothing shows through between storeys
    box(W + 1.6, H - RH, D + 0.8, slabMat, 0, -(H - RH) / 2 - 0.004, -D / 2 + 0.2, room);
    // the thick front portal
    box(W + 1.6, 0.55, 0.8, slabMat, 0, RH + 0.27, 0.2, room);
    box(0.8, RH + 0.55, 0.8, slabMat, -W / 2 - 0.4, (RH + 0.55) / 2, 0.2, room);
    box(0.8, RH + 0.55, 0.8, slabMat, W / 2 + 0.4, (RH + 0.55) / 2, 0.2, room);

    // floor: a real mirror under a layer of polished concrete
    const mirror = new Reflector(new THREE.PlaneGeometry(W, D), { color: 0x8a8a8a, textureWidth: reflectSize, textureHeight: Math.round(reflectSize * 0.62), clipBias: 0.003 });
    mirror.rotation.x = -Math.PI / 2; mirror.position.set(0, 0, -D / 2); room.add(mirror);
    const top = plane(W, D, floorTop); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.004, -D / 2); room.add(top);

    // skirting along the walls
    box(W, 0.09, 0.03, trimMat, 0, 0.045, -D + 0.015, room);
    box(0.03, 0.09, D, trimMat, -W / 2 + 0.015, 0.045, -D / 2, room);
    box(0.03, 0.09, D, trimMat, W / 2 - 0.015, 0.045, -D / 2, room);

    // a door in each side wall: frame, a slightly glossy leaf, a handle
    const door = (side) => {
      const x = side * (W / 2 - 0.02), z = -D * 0.36;
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -side * Math.PI / 2; room.add(g);
      box(1.3, 2.55, 0.02, doorMat, 0, 1.275, 0.012, g);
      box(0.07, 2.62, 0.06, trimMat, -0.685, 1.31, 0.03, g);
      box(0.07, 2.62, 0.06, trimMat, 0.685, 1.31, 0.03, g);
      box(1.44, 0.07, 0.06, trimMat, 0, 2.6, 0.03, g);
      box(0.14, 0.025, 0.05, trimMat, side * 0.48, 1.05, 0.05, g);
    };
    door(-1); door(1);

    // the screen, its poster first, then the film once it plays
    const glow = new THREE.Color('#888888');
    const poster = loader.load(`assets/video/loop-${f.slug}.jpg`, (t) => average(t.image, glow));
    poster.colorSpace = THREE.SRGBColorSpace;
    const screenMat = new THREE.MeshBasicMaterial({ map: poster, toneMapped: false, fog: false });
    const screen = plane(SW, SH, screenMat); screen.position.set(0, SY, -D + 0.07); room.add(screen);
    box(SW + 0.14, SH + 0.14, 0.06, darkMat, 0, SY, -D + 0.035, room);

    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.src = `assets/video/loop-${f.slug}.mp4`;
    v.addEventListener('playing', () => {
      if (screenMat.map instanceof THREE.VideoTexture) return;
      const vt = new THREE.VideoTexture(v);
      vt.colorSpace = THREE.SRGBColorSpace;
      screenMat.map = vt; screenMat.needsUpdate = true;
    }, { once: true });
    videos.push(v);
    screens.push({ screen, mirror, glow, live: glow.clone(), y: -i * H });
  });

  // ---------- frame loop ----------
  let zRest = 6;
  const resize = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // On a tall screen, a wider lens and the whole back wall in frame, so it still reads as a room
    const portrait = camera.aspect < 0.85;
    camera.fov = portrait ? 60 : 40;
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
    zRest = portrait ? (W * 0.56) / tanH - D : Math.max(5.2, (SW * 0.62) / tanH - D);
    scene.fog.near = zRest + 18; scene.fog.far = zRest + 40;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener('resize', resize);

  const syncVideos = (i) => videos.forEach((v, k) => {
    if (Math.abs(k - i) <= 1 && !document.hidden) { if (v.paused) { v.preload = 'auto'; v.play().catch(() => {}); } }
    else if (!v.paused) v.pause();
  });
  document.addEventListener('visibilitychange', () => syncVideos(shown));

  let last = performance.now(), prevShown = -1, frame = 0;
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 4.2);
    cur += (target - cur) * k;
    if (Math.abs(target - cur) < 0.0005) cur = target;

    const i = clamp(Math.round(cur), 0, N - 1);
    if (i !== prevShown) { showFloor(i, i - prevShown); syncVideos(i); prevShown = i; }

    const d = reduce ? 0 : target - cur;                     // how far the lift still has to go
    const travel = Math.min(1.25, Math.abs(d));
    const pk = 1 - Math.exp(-dt * 3);
    spx += ((reduce ? 0 : px) - spx) * pk;
    spy += ((reduce ? 0 : py) - spy) * pk;

    // the normal pose: pulled back while travelling, leaning into the move, turning with the pointer
    const eye = -cur * H + EYE;
    const pos = new THREE.Vector3(spx * 0.55, eye - spy * 0.2, zRest + travel * 7.5);
    const aim = new THREE.Vector3(spx * 0.25, eye + 0.05 - spy * 0.15 - d * 0.6, -D);
    let roll = clamp(d, -1, 1) * -0.16 + spx * -0.015, yaw = -spx * 0.035;
    if (exploring) {
      // fly to the exact spot where the screen fills the project page's frame
      exploreT = Math.min(1, (now - exploreStart) / (FLY * 1000));   // by the clock, so a slow frame rate can't cut it short
      const e = exploreT < 0.5 ? 4 * exploreT ** 3 : 1 - (-2 * exploreT + 2) ** 3 / 2;
      const end = landing(-Math.round(cur) * H);
      pos.lerp(end, e);
      aim.lerp(new THREE.Vector3(0, end.y, end.z - 10), e);
      roll *= 1 - e; yaw *= 1 - e;
      mask.style.opacity = clamp((exploreT - 0.82) / 0.18, 0, 1).toFixed(3);
      if (exploreT >= 1 && !leaving) { leaving = true; land(); }
    }
    camera.position.copy(pos);
    camera.lookAt(aim);
    camera.rotateZ(roll);
    camera.rotation.y += yaw;

    const base = Math.round(cur);
    frame++;
    screens.forEach((s, k) => {
      const near = Math.abs(k - cur) < 1.35;
      s.mirror.visible = near;
      if (near && frame % 6 === k % 6 && videos[k].readyState >= 2 && !videos[k].paused) average(videos[k], s.glow);
      s.live.lerp(s.glow, 0.08);
    });
    lamps.forEach((l, j) => {
      const k = base - 1 + j, s = screens[k];
      if (!s) { l.intensity = 0; return; }
      l.position.set(0, s.y + SY, -D + 0.12);
      l.lookAt(0, s.y + SY, 10);
      l.color.copy(s.live);
      l.intensity = 7.5;
    });
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame((t) => { last = t; tick(t); requestAnimationFrame(() => root.classList.add('is-ready')); });

  // ---------- explore: fly into the screen, then open the project ----------
  // The project page centres the same film at a known size (site.css, .stage-frame).
  // Work out that rectangle here, then the camera position that makes the 3D screen fill it exactly.
  const FLY = 1.15;
  const landingRect = () => {
    const vw = innerWidth, vh = innerHeight, phone = vw <= 760;
    const headH = phone ? 60 : 68, avail = vh - headH;
    const w = phone ? vw - 32 : Math.min(0.64 * vw, avail * 1.152);
    const h = w / 1.6;
    return { x: (vw - w) / 2, y: headH + (avail - h) / 2, w, h };
  };
  function landing(floorY) {
    const r = landingRect(), vh = innerHeight;
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dz = (SW * vh) / (2 * tanV * r.w);                       // distance at which SW world units span r.w pixels
    const perPx = (2 * dz * tanV) / vh;                            // world units per pixel at that distance
    const offset = (r.y + r.h / 2 - vh / 2) * perPx;               // frame sits below centre: raise the camera
    return new THREE.Vector3(0, floorY + SY + offset, -D + 0.07 + dz);
  }
  const mask = root.querySelector('.l-mask');
  // Landed: freeze the film's current frame into the frame, hand it to the project page, then go.
  // The page shows this exact picture before its first paint and lets the film take over from it.
  const land = () => {
    const i = Math.round(cur), f = floors[i], v = videos[i], r = landingRect();
    const saved = { slug: f.slug, t: v.currentTime, at: Date.now() };
    try {
      if (v.readyState >= 2) {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const c = document.createElement('canvas');
        c.width = Math.round(r.w * dpr); c.height = Math.round(r.h * dpr);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        saved.still = c.toDataURL('image/jpeg', 0.86);
        c.className = 'l-still';
        mask.replaceChildren(c);
      }
    } catch { /* a tainted or unready frame: go without the still */ }
    try { sessionStorage.setItem('lift-film', JSON.stringify(saved)); } catch {}
    document.documentElement.classList.add('vt-lift');   // let this one navigation cross-fade (see head script)
    requestAnimationFrame(() => { location.href = ui.explore.href; });
  };

  ui.explore.addEventListener('click', (e) => {
    if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (exploring) return;
    snap(); cur = target;
    const r = landingRect();
    Object.assign(mask.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` });
    exploring = true; exploreT = 0; exploreStart = performance.now(); leaving = false;
    root.classList.add('is-leaving');
  });
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    exploring = false; exploreT = 0; leaving = false;
    mask.style.opacity = '0'; mask.replaceChildren();
    root.classList.remove('is-leaving');
    document.documentElement.classList.remove('vt-lift');
  });
} else {
  // no WebGL: the counter and the still still move with the scroll
  const loop = () => {
    cur = target;
    const i = clamp(Math.round(cur), 0, N - 1);
    if (i !== shown) showFloor(i, i - shown);
    requestAnimationFrame(loop);
  };
  loop();
}
