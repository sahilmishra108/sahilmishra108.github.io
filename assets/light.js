/* One evening: the sun goes down as you scroll, it is night by the time you reach the story and the
   bulb comes on, and at the very end Sahil signs the page. */
{
  const work = $("#work"), line = $("#timeline"), evening = $(".evening");
  let queued = false, was = "";
  function draw() {
    queued = false;
    const night = work.offsetTop + innerHeight * .1;   // where it is fully dark
    const t = Math.min(1, Math.max(0, scrollY / night)).toFixed(3);
    if (t !== was) { evening.style.setProperty("--t", was = t); evening.classList.toggle("late", t >= 1); }
    const r = line.getBoundingClientRect();   // the bright dot runs down the line with you
    line.style.setProperty("--at", Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height)).toFixed(4));
  }
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); draw();
  new IntersectionObserver(([e]) => work.classList.toggle("glowing", e.isIntersecting), { rootMargin: "0px 0px -42% 0px" }).observe(work);

  /* the signature plays once when it comes into view, then stays on the glass */
  const box = $("#sign"), film = box.querySelector("video"), again = box.querySelector("button");
  const play = () => { again.hidden = true; if (film.currentTime) film.currentTime = 0; const p = film.play(); if (p) p.catch(() => { film.controls = true; }); };
  film.addEventListener("ended", () => { again.hidden = false; });
  again.onclick = play;
  if (calm) film.controls = true;
  else {
    /* fetch the whole film a few screens early, and start only once it can run to the end without stopping */
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); film.preload = "auto"; film.load(); } }, { rootMargin: "0px 0px 350% 0px" }).observe(film);
    new IntersectionObserver(([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (film.readyState > 3) return play();
      const go = () => { if (!go.done) { go.done = true; play(); } };
      film.addEventListener("canplaythrough", go, { once: true }); setTimeout(go, 6000);
    }, { threshold: .45 }).observe(film);
  }
}
