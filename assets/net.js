/* A small neural network, awake behind the portrait. Every time the desk pad turns to a new line, a signal
   leaves the pad and runs through the layers; it also wakes up around the pointer. */
{
  const hero = $("#top"), cv = $("#net"), g = cv.getContext("2d"), pad = $("#pad");
  let W = 0, H = 0, layers = [], nodes = [], edges = [], sparks = [], src = null, seen = true, last = 0, raf = 0;
  const mouse = { x: -999, y: -999 }, rnd = (a, b) => a + Math.random() * (b - a);

  /* one soft light, drawn once and stamped everywhere */
  const glow = document.createElement("canvas"); glow.width = glow.height = 64;
  { const c = glow.getContext("2d"), r = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,250,235,1)"); r.addColorStop(.16, "rgba(255,226,160,.85)"); r.addColorStop(.45, "rgba(255,170,90,.24)"); r.addColorStop(1, "rgba(255,150,80,0)");
    c.fillStyle = r; c.fillRect(0, 0, 64, 64); }
  const stamp = (x, y, r, a) => { g.globalAlpha = a; g.drawImage(glow, x - r, y - r, r * 2, r * 2); };

  function lay() {
    const box = hero.getBoundingClientRect(), p = pad.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    if (Math.abs(box.width - W) < 1 && Math.abs(box.height - H) < 1) return;
    W = box.width; H = box.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W >= 600, mid = wide && W <= 960 && H > 520, cta = $(".cta").getBoundingClientRect().bottom - box.top;
    /* wide screens: from the pad to the right; tablets: across the empty middle; phones: down from the buttons */
    const from = mid ? W * .05 : wide ? p.right - box.left + W * .045 : cta + 34, to = wide ? W * 1.01 : H - 26;
    const lo = wide ? H * (mid ? .32 : .45) : 14, hi = wide ? H * (mid ? .66 : .93) : W - 14;
    const n = Math.max(4, Math.round((to - from) / (wide ? 104 : 62))), many = wide ? [4, 6, 7, 6, 7, 5, 7, 6] : [5, 7, 6, 7];
    src = wide && !mid ? { x: p.right - box.left, y: p.top - box.top + p.height / 2 } : null;
    layers = Array.from({ length: n }, (_, i) => {
      const k = many[i % many.length], u = from + (to - from) * i / (n - 1);
      return Array.from({ length: k }, (_, j) => {
        const v = lo + (hi - lo) * (j + .5) / k + rnd(-.24, .24) * (hi - lo) / k, a = u + rnd(-15, 15);
        return { bx: wide ? a : v, by: wide ? v : a, x: 0, y: 0, r: rnd(1.9, 3.7), hot: 0, a: rnd(0, 6.28), s: rnd(.25, .6), out: [] };
      });
    });
    nodes = layers.flat(); edges = []; sparks = [];
    layers.slice(0, -1).forEach((l, i) => l.forEach(m => [...layers[i + 1]].sort((p, q) => Math.hypot(p.bx - m.bx, p.by - m.by) - Math.hypot(q.bx - m.bx, q.by - m.by)).slice(0, 3)
      .forEach(q => { const e = { m, q, hot: 0 }; edges.push(e); m.out.push(e); })));
    if (src) { const s = { x: src.x, y: src.y, out: [] }; layers[0].forEach(q => s.out.push({ m: s, q, hot: 0 })); edges.push(...s.out); src = s; }
    draw(performance.now(), 0);
  }

  const send = (e, power) => { if (sparks.length < 130) sparks.push({ e, t: 0, power, len: Math.hypot(e.q.bx - (e.m.bx ?? e.m.x), e.q.by - (e.m.by ?? e.m.y)) }); };
  const fire = (node, power) => { node.hot = 1; [...node.out].sort(() => Math.random() - .5).slice(0, power > .72 ? 2 : 1).forEach(e => send(e, power)); };
  const signal = () => { if (seen && !document.hidden) src ? src.out.forEach(e => send(e, 1)) : (layers[0] || []).forEach(m => fire(m, 1)); };

  function draw(now, dt) {
    const t = now / 1000;
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.lineWidth = 1;
    for (const m of nodes) {
      m.x = m.bx + Math.sin(t * m.s + m.a) * 9; m.y = m.by + Math.cos(t * m.s * .8 + m.a * 2) * 8;
      const d = Math.hypot(m.x - mouse.x, m.y - mouse.y);
      if (d < 150) { m.hot = Math.max(m.hot, 1 - d / 150); if (Math.random() < dt * 1.6) fire(m, .7); }
      m.hot = Math.max(0, m.hot - dt * 1.15);
    }
    g.beginPath(); for (const { m, q } of edges) { g.moveTo(m.x, m.y); g.lineTo(q.x, q.y); }
    g.strokeStyle = "rgba(255,236,216,.34)"; g.stroke();
    g.strokeStyle = "#ffe9bd";
    for (const e of edges) if ((e.hot = Math.max(0, e.hot - dt * 1.3)) > .03) { g.globalAlpha = e.hot * .75; g.lineWidth = 1 + e.hot * .8; g.beginPath(); g.moveTo(e.m.x, e.m.y); g.lineTo(e.q.x, e.q.y); g.stroke(); }
    g.fillStyle = "#fff3e2"; g.globalAlpha = .9; g.beginPath(); for (const m of nodes) { g.moveTo(m.x + m.r, m.y); g.arc(m.x, m.y, m.r, 0, 6.29); } g.fill();
    g.globalCompositeOperation = "lighter";
    for (const m of nodes) if (m.hot > .03) stamp(m.x, m.y, 9 + m.hot * 17, m.hot);
    const due = [];
    sparks = sparks.filter(s => {
      s.t += dt * 300 / Math.max(40, s.len); const { m, q } = s.e, k = Math.min(1, s.t);
      s.e.hot = Math.max(s.e.hot, s.power * .8);
      stamp(m.x + (q.x - m.x) * k, m.y + (q.y - m.y) * k, 9 * s.power + 3, 1);
      if (s.t < 1) return true;
      due.push([q, s.power * .95]); return false;
    });
    for (const [m, power] of due) if (m.hot < .85) { if (power > .3) fire(m, power); else m.hot = 1; }
    g.globalAlpha = 1;
  }

  const GAP = touch ? 30 : 14;   // a slow drift: 30 pictures a second are plenty on a phone, and leave room for scrolling
  const loop = now => { raf = 0; if (!seen || document.hidden) return; if (now - last < GAP) { raf = requestAnimationFrame(loop); return; } draw(now, Math.min(.05, (now - last) / 1000)); last = now; raf = requestAnimationFrame(loop); };
  const run = () => { if (!calm && !raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  lay(); new ResizeObserver(lay).observe(hero); if (document.fonts) document.fonts.ready.then(() => { W = 0; lay(); });
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio > .12; run(); }, { threshold: [0, .12, .2] }).observe(hero);
  document.addEventListener("visibilitychange", run); document.addEventListener("flip", signal);
  hero.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  hero.addEventListener("pointerleave", () => { mouse.x = -999; });
  hero.addEventListener("pointerdown", e => { const b = hero.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (!calm) nodes.forEach(m => { if (Math.hypot(m.x - x, m.y - y) < 90) fire(m, 1); }); });
  setTimeout(signal, 1100); run();
}
