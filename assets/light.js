/* One evening: the sun goes down as you scroll, it is night by the time you reach the story and the
   bulb comes on, and at the very end Sahil signs the page. */
{
  const work = $("#work"), line = $("#timeline"), evening = $(".evening");
  let queued = false;
  function draw() {
    queued = false;
    const night = work.offsetTop + innerHeight * .1;   // where it is fully dark
    evening.style.setProperty("--t", Math.min(1, Math.max(0, scrollY / night)).toFixed(4));
    const r = line.getBoundingClientRect();   // the bright dot runs down the line with you
    line.style.setProperty("--at", Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height)).toFixed(4));
  }
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); draw();
  new IntersectionObserver(([e]) => work.classList.toggle("glowing", e.isIntersecting), { rootMargin: "0px 0px -42% 0px" }).observe(work);

  /* the signature plays once when it comes into view, then stays on the glass */
  const box = $("#sign"), film = box.querySelector("video"), again = box.querySelector("button");
  const play = () => { again.hidden = true; film.currentTime = 0; const p = film.play(); if (p) p.catch(() => { film.controls = true; }); };
  film.addEventListener("ended", () => { again.hidden = false; });
  again.onclick = play;
  if (calm) film.controls = true;
  else new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: .45 }).observe(film);
}
