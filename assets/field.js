/* A quiet field of dots behind the opening. Slow waves pass through it, and it brightens near the pointer. */
(() => {
  const canvas = document.getElementById("field"), hero = canvas.parentElement, ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GAP = 30, mouse = { x: -999, y: -999, a: 0, to: 0 };
  let w = 0, h = 0, cols = 0, rows = 0, frame = 0, visible = true;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.offsetWidth; h = hero.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP) + 1; rows = Math.ceil(h / GAP) + 1; draw(9);
  }
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    mouse.a += (mouse.to - mouse.a) * .06;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = i * GAP, y = j * GAP;
      const wave = Math.sin(x * .0062 + t * .5) + Math.sin(y * .0105 - t * .38 + x * .0025);   // -2..2
      const lift = Math.max(0, wave - .55) / 1.45;
      const d = Math.hypot(mouse.x - x, mouse.y - y), near = Math.max(0, 1 - d / 190) * mouse.a;
      const edge = Math.min(1, .25 + x / w) * Math.min(1, (h - y) / 260) * Math.min(1, .15 + y / 200);
      const a = (.09 + lift * .42) * edge + near * .5, r = 1 + lift * .7 + near * .9;
      ctx.fillStyle = near > .05 ? `rgba(255,${201 + 40 * (1 - near) | 0},${40 + 190 * (1 - near) | 0},${a})` : `rgba(242,244,241,${a})`;
      ctx.beginPath(); ctx.arc(x, y + lift * -3, r, 0, 6.283); ctx.fill();
    }
  }
  const loop = t => { draw(t / 1000); frame = requestAnimationFrame(loop); };
  const run = () => { cancelAnimationFrame(frame); if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop); };
  hero.addEventListener("pointermove", e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.to = e.pointerType === "mouse" ? 1 : 0; }, { passive: true });
  hero.addEventListener("pointerleave", () => { mouse.to = 0; });
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener("visibilitychange", run);
  size(); run();
})();
