/* The chart behind the portrait: an old astrolabe that is also a small neural network. Ink signals
   travel inwards along its lines. It darkens near the cursor; click to send a burst. */
(() => {
  const canvas = document.getElementById("net"), hero = canvas.parentElement, ctx = canvas.getContext("2d");
  const cameo = document.getElementById("cameo");
  const columns = [".masthead h1", ".folio", ".kicker", "#heroText", ".side", "#caption"].map(s => document.querySelector(s));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RAYS = 24, STEP = Math.PI * 2 / RAYS, REACH = 200, mouse = { x: -999, y: -999 };
  let w = 0, h = 0, cx = 0, cy = 0, radii = [], quiet = [], pulses = [], turn = 0, frame = 0, last = 0, spawn = 0, visible = true;

  const ink = a => `rgba(212,175,55,${Math.min(1, a * 1.7)})`;
  // star i on orbit k; every other orbit is turned half a step, which makes the diamond lattice
  const at = (k, i) => {
    const a = turn + (i + (k % 2) * .5) * STEP;
    return { x: cx + Math.cos(a) * radii[k], y: cy + Math.sin(a) * radii[k] };
  };
  // each star joins the two nearest stars on the orbit inside it
  const inward = (k, i) => k % 2 ? [[k - 1, i], [k - 1, i + 1]] : [[k - 1, i - 1], [k - 1, i]];
  const near = (x, y) => Math.max(0, 1 - Math.hypot(mouse.x - x, mouse.y - y) / REACH);

  // layout position inside the hero (ignores the fade-in animation's offset)
  const place = el => {
    let x = 0, y = 0;
    for (let n = el; n && n !== hero; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.offsetWidth; h = hero.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = place(cameo);
    cx = c.x + c.w / 2; cy = c.y + c.h / 2;
    quiet = columns.map(place);
    const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
    radii = [c.h * .65];
    for (let step = 48; radii[radii.length - 1] < far && radii.length < 11; step *= 1.22) radii.push(radii[radii.length - 1] + step);
    pulses = [];
    draw(0);
  }

  function fire(k, i) {           // one signal, from star (k, i) towards the portrait
    if (k < 1 || k >= radii.length || pulses.length > 120) return;
    const [j, n] = inward(k, i)[Math.random() * 2 | 0];
    pulses.push({ k, i, j, n, t: 0 });
  }

  const line = (x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
  const circle = r => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); };

  function draw(dt) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;

    // the astrolabe: a double ring with degree ticks
    const r0 = radii[0];
    ctx.setLineDash([]);
    ctx.strokeStyle = ink(.34); circle(r0);
    ctx.strokeStyle = ink(.2); circle(r0 + 9);
    for (let d = 0; d < 72; d++) {
      const a = turn + d * Math.PI / 36, long = d % 6 === 0, to = r0 + (long ? 9 : 4.5);
      ctx.strokeStyle = ink(long ? .5 : .26);
      line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * to, cy + Math.sin(a) * to);
    }
    // dotted orbits
    ctx.setLineDash([1.2, 7]);
    ctx.strokeStyle = ink(.24);
    for (let k = 1; k < radii.length; k++) circle(radii[k]);

    for (let k = 1; k < radii.length; k++) for (let i = 0; i < RAYS; i++) {
      const a = at(k, i);
      if (a.x < -120 || a.x > w + 120 || a.y < -120 || a.y > h + 120) continue;
      ctx.setLineDash([3, 5]);
      for (const [j, n] of inward(k, i)) {
        const b = at(j, n);
        ctx.strokeStyle = ink(.16 / (1 + k * .16) + near((a.x + b.x) / 2, (a.y + b.y) / 2) * .34);
        line(a.x, a.y, b.x, b.y);
      }
      const s = 2.6 + near(a.x, a.y) * 2.4;   // each node is a little engraved star
      ctx.setLineDash([]);
      ctx.strokeStyle = ink(.42 / (1 + k * .14) + near(a.x, a.y) * .45);
      line(a.x - s, a.y, a.x + s, a.y);
      line(a.x, a.y - s, a.x, a.y + s);
    }

    ctx.setLineDash([]);
    ctx.lineWidth = 1.4;
    for (let p = pulses.length - 1; p >= 0; p--) {
      const s = pulses[p];
      s.t += dt * 1.4;
      if (s.t >= 1) { pulses.splice(p, 1); fire(s.j, s.n); continue; }
      const a = at(s.k, s.i), b = at(s.j, s.n), tail = Math.max(0, s.t - .12);
      const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t;
      ctx.strokeStyle = "rgba(245,230,200,.35)";
      line(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail, x, y);
      ctx.fillStyle = "rgba(245,230,200,.8)";
      ctx.beginPath(); ctx.arc(x, y, 1.9, 0, Math.PI * 2); ctx.fill();
    }

    // rub the chart out behind the words, and soften it towards the edges of the sheet
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.84)";
    for (const q of quiet) ctx.fillRect(q.x - 8, q.y - 4, q.w + 16, q.h + 8);
    for (const [y0, y1] of [[0, 120], [h, h - 140]]) {
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, "rgba(0,0,0,.95)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.min(y0, y1), w, Math.abs(y1 - y0));
    }
  }

  function loop(t) {
    const dt = Math.min(t - (last || t), 50) / 1000;
    last = t;
    turn += dt * .01;             // one slow turn every ten minutes
    if ((spawn += dt) > .7) { spawn = 0; fire(2 + (Math.random() * (radii.length - 2) | 0), Math.random() * RAYS | 0); }
    draw(dt);
    frame = requestAnimationFrame(loop);
  }
  const run = () => { cancelAnimationFrame(frame); last = 0; if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop); };

  hero.addEventListener("pointermove", e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  hero.addEventListener("click", e => {
    if (still || e.target.closest("a, button")) return;
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = [1, 0], closest = Infinity;
    for (let k = 1; k < radii.length; k++) for (let i = 0; i < RAYS; i++) {
      const p = at(k, i), d = Math.hypot(p.x - x, p.y - y);
      if (d < closest) { closest = d; best = [k, i]; }
    }
    for (let o = -2; o <= 2; o++) fire(best[0], best[1] + o);
  });
  const watch = new ResizeObserver(size);
  watch.observe(hero);
  columns.forEach(el => watch.observe(el));
  document.fonts.ready.then(size);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener("visibilitychange", run);
  size(); run();
})();
