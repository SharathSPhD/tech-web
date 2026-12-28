/**
 * The butterfly. Everything is redrawn on one canvas each frame, so nothing is
 * ever a stretched copy of an earlier frame. A single value `p` runs from 0
 * (whole butterfly) to 1 (chapter open) and drives both the camera and the
 * circle the chapter opens through, so going back is the same path reversed.
 */
const SIZE = 720;
const HINGE = { L: 357, R: 380 };
const CENTRE = { x: 370, y: 372 };
const ZOOM = 3.2;
const FLIGHT_MS = 950;

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (t) => Math.min(1, Math.max(0, t));

export function mountFlight(root) {
  const chapters = JSON.parse(root.querySelector('[data-chapters]').textContent);
  const canvas = root.querySelector('canvas');
  const stage = root.querySelector('[data-stage]');
  const front = root.querySelector('[data-front]');
  const cell = root.querySelector('[data-cell]');
  const tip = root.querySelector('[data-tip]');
  const panels = [...cell.querySelectorAll('[data-panel]')];
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  let W = 0, H = 0, dpr = 1;
  let rest = { x: 0, y: 0, s: 1 };
  let p = 0, target = 0, current = 0, hover = -1;
  let raf = 0, last = 0, visible = true, pushed = false, opener = null;
  let wingTime = 0;
  // On the homepage each hexagon leads to a page rather than a panel.
  const leads = !!chapters[0].href;

  const art = {};
  const loads = ['plate', 'wingL', 'wingR', 'body', 'word'].map((name) => {
    const img = new Image();
    img.src = `${root.dataset.art}/${name}.webp`;
    art[name] = img;
    return img.decode().catch(() => {});
  });

  function measure() {
    const box = root.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    W = box.width;
    H = box.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    rest = {
      s: Math.min(st.width / 580, st.height / 600),
      x: st.left - box.left + st.width / 2,
      y: st.top - box.top + st.height / 2,
    };
    draw();
  }

  /** Screen position of an artwork point when the whole butterfly is showing. */
  const atRest = (c) => ({
    x: rest.x + (c.x - CENTRE.x) * rest.s,
    y: rest.y + (c.y - CENTRE.y) * rest.s,
  });

  function draw() {
    const c = chapters[current];
    const e = smooth(p);
    const from = atRest(c);
    const s = rest.s * Math.pow(ZOOM, e);
    const px = mix(from.x, W / 2, e);
    const py = mix(from.y, Math.min(H, innerHeight) / 2, e);
    const ox = px - c.x * s;
    const oy = py - c.y * s;

    const beat = wingTime % 4;
    const flap = beat < 2.2 ? Math.sin((beat / 2.2) * Math.PI) ** 2 : 0;
    const fold = Math.cos(flap * 0.56 * (1 - e));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high';
    const base = (hinge, k) =>
      ctx.setTransform(dpr * s * k, 0, 0, dpr * s, dpr * (ox + hinge * s * (1 - k)), dpr * oy);
    const put = (img, x = 0, size = SIZE) => {
      if (img.complete && img.naturalWidth) ctx.drawImage(img, x, x, size, size);
    };

    base(0, 1);
    put(art.plate, -480, 1680);
    for (const side of ['L', 'R']) {
      base(HINGE[side], fold);
      put(art[`wing${side}`]);
      chapters.forEach((h, i) => {
        if (h.x < 368 === (side === 'L')) spot(h, i);
      });
    }
    base(0, 1);
    put(art.body);
    put(art.word);

    // The chapter opens out of its own hexagon.
    const grow = smooth(clamp((p - 0.12) / 0.88));
    const reach = Math.hypot(W, H);
    const radius = mix(0, reach, grow * grow);
    cell.style.visibility = p > 0.12 ? 'visible' : 'hidden';
    cell.style.clipPath = p >= 1 ? 'none' : `circle(${radius}px at ${px}px ${py}px)`;
    front.style.opacity = String(1 - clamp(p * 3));
  }

  function spot(h, i) {
    const pulse = 0.5 + 0.5 * Math.sin(wingTime * 3 + i);
    const rgb = h.hex ? '95,212,234' : '246,207,138';
    ctx.beginPath();
    if (h.hex) {
      for (let j = 0; j < 6; j++) {
        ctx.lineTo(h.x + h.r * Math.cos((j * Math.PI) / 3), h.y + h.r * Math.sin((j * Math.PI) / 3));
      }
      ctx.closePath();
    } else {
      ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
    }
    if (hover === i) {
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      ctx.fill();
    }
    for (const [width, alpha] of [[10, 0.12], [6, 0.2], [2.4 + pulse * 1.4, 0.95]]) {
      ctx.lineWidth = width;
      ctx.strokeStyle = `rgba(${rgb},${alpha})`;
      ctx.stroke();
    }
  }

  function tick(now) {
    raf = 0;
    const dt = Math.min(50, now - (last || now));
    last = now;
    if (!still.matches) wingTime += dt / 1000;
    if (p !== target) {
      const step = still.matches ? 1 : dt / (leads ? 700 : FLIGHT_MS);
      p = target > p ? Math.min(target, p + step) : Math.max(target, p - step);
      if (p === target) settle();
      if (leads && p === 1) return location.assign(chapters[current].href);
    }
    draw();
    wake();
  }

  function wake() {
    const moving = p !== target || (p < 1 && !still.matches);
    if (moving && visible && !raf) raf = requestAnimationFrame(tick);
    if (!moving || !visible) last = 0;
  }

  function settle() {
    if (p === 0) panels.forEach((el) => (el.hidden = true));
  }

  function show(i) {
    const hop = target === 1;
    if (!hop) opener = document.activeElement;
    current = i;
    panels.forEach((el, j) => (el.hidden = j !== i));
    cell.scrollTop = 0;
    if (leads) cell.style.setProperty('--glow', chapters[i].color);
    front.inert = true;
    tip.hidden = true;
    target = 1;
    root.dataset.open = chapters[i].id;
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
    draw();
    wake();
    if (!leads) panels[i].querySelector(hop ? '[data-next]' : '[data-back]').focus({ preventScroll: true });
  }

  function hide() {
    if (target === 0) return;
    target = 0;
    pushed = false;
    front.inert = false;
    delete root.dataset.open;
    wake();
    opener?.focus?.({ preventScroll: true });
  }

  const plain = () => location.pathname + location.search;

  function go(i) {
    if (leads) return show(i);
    const hash = `#${chapters[i].id}`;
    if (target === 1) history.replaceState(null, '', plain() + hash);
    else {
      history.pushState(null, '', plain() + hash);
      pushed = true;
    }
    show(i);
  }

  function back() {
    if (target === 0) return;
    if (pushed) history.back();
    else {
      history.replaceState(null, '', plain());
      hide();
    }
  }

  function route() {
    if (leads) return;
    const i = chapters.findIndex((c) => `#${c.id}` === location.hash);
    if (i < 0) hide();
    else if (target === 0 || i !== current) show(i);
  }

  // Coming back with the browser's Back button can revive this page mid-flight.
  addEventListener('pageshow', (ev) => {
    if (!ev.persisted || !leads) return;
    p = target = 0;
    front.inert = false;
    draw();
    wake();
  });

  function hit(ev) {
    const box = root.getBoundingClientRect();
    const x = ev.clientX - box.left;
    const y = ev.clientY - box.top;
    return chapters.findIndex((c) => {
      const at = atRest(c);
      return Math.hypot(at.x - x, at.y - y) < Math.max(c.r * rest.s * 1.1, 20);
    });
  }

  canvas.addEventListener('click', (ev) => {
    const i = hit(ev);
    if (i < 0 || target !== 0) return;
    if (leads && still.matches) location.assign(chapters[i].href);
    else go(i);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    hover = target === 0 ? hit(ev) : -1;
    canvas.style.cursor = hover >= 0 ? 'pointer' : '';
    tip.hidden = hover < 0;
    if (hover >= 0) {
      const at = atRest(chapters[hover]);
      tip.textContent = chapters[hover].name;
      tip.style.transform = `translate(${at.x}px, ${at.y - chapters[hover].r * rest.s - 12}px) translate(-50%, -100%)`;
    }
    if (still.matches) draw();
  });
  canvas.addEventListener('pointerleave', () => {
    hover = -1;
    tip.hidden = true;
  });
  root.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-go],[data-back],[data-next]');
    if (!el) return;
    if (leads) {
      if (still.matches || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
    }
    if (el.hasAttribute('data-back')) back();
    else if (el.hasAttribute('data-next')) go((current + 1) % chapters.length);
    else go(Number(el.dataset.go));
  });
  addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !leads) back();
  });
  addEventListener('popstate', route);
  addEventListener('hashchange', route);

  new ResizeObserver(measure).observe(root);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(root);

  measure();
  Promise.all(loads).then(() => {
    root.dataset.ready = '';
    draw();
    wake();
    route();
  });
}
