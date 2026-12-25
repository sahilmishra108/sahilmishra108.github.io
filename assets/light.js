/* Light in the room: the cord switches it, the sun in the opening goes down as you scroll,
   and the bulb over the story comes on when you get there. */
{
  const root = document.documentElement, cord = $("#cord"), hero = $("#top"), work = $("#work"), line = $("#timeline");
  function flip() {
    const lit = root.classList.toggle("lit");
    cord.setAttribute("aria-pressed", lit); cord.classList.add("used");
    $('meta[name="theme-color"]').content = lit ? "#fbfaf7" : "#0d1112";
    try { localStorage.setItem("room", lit ? "lit" : "dark"); } catch { /* private mode */ }
  }
  cord.setAttribute("aria-pressed", root.classList.contains("lit"));
  let from = null, pulled = 0;
  const pull = n => cord.style.setProperty("--pull", n + "px");
  const tug = () => { pull(26); setTimeout(() => { pull(0); flip(); }, calm ? 0 : 170); };
  cord.addEventListener("pointerdown", e => { from = e.clientY; pulled = 0; cord.setPointerCapture(e.pointerId); cord.classList.add("held"); });
  cord.addEventListener("pointermove", e => { if (from !== null) pull(pulled = Math.max(0, Math.min(64, e.clientY - from))); });
  const drop = ok => { if (from === null) return; from = null; cord.classList.remove("held"); pull(0); if (ok && pulled > 16) flip(); else if (ok && pulled < 5) tug(); };
  cord.addEventListener("pointerup", () => drop(true)); cord.addEventListener("pointercancel", () => drop(false));
  cord.addEventListener("click", e => { if (e.detail === 0) tug(); });   // keyboard

  let queued = false, sway = 0, last = scrollY;
  function draw() {
    queued = false;
    const H = hero.offsetHeight, s = Math.min(1, Math.max(0, scrollY / (H * .62)));
    if (scrollY < H) { hero.style.setProperty("--set", s.toFixed(3)); hero.style.setProperty("--sink", (s * H * .72).toFixed(1) + "px"); }
    cord.classList.toggle("past", scrollY > 260);
    const r = line.getBoundingClientRect();   // the bright dot runs down the line with you
    line.style.setProperty("--at", Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height)).toFixed(4));
    if (!calm) { sway = Math.max(-7, Math.min(7, (scrollY - last) * .16)); last = scrollY; cord.style.setProperty("--sway", sway.toFixed(2) + "deg"); clearTimeout(draw.t); draw.t = setTimeout(() => cord.style.setProperty("--sway", "0deg"), 60); }
  }
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); draw();
  new IntersectionObserver(([e]) => work.classList.toggle("glowing", e.isIntersecting), { rootMargin: "0px 0px -42% 0px" }).observe(work);
}
