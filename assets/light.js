/* One evening: the sun goes down as you scroll, it is night by the time you reach the story and the
   bulb comes on, and at the very end Sahil signs the page. */
{
  const work = $("#work"), line = $("#timeline"), evening = $(".evening");
  const sky = [[".dusk", .12, 1.75, 1], [".night", .58, 2.4, 1], [".stars", .55, 2.2, .95]].map(([s, from, speed, max]) => ({ el: evening.querySelector(s), from, speed, max, was: -1 }));
  const fill = line.querySelector(".rail i"), dot = line.querySelector(".rail b");
  let night = 1, top = 0, tall = 1, half = 0, late = null, ran = -1;
  onPage({
    measure() { half = innerHeight * .5; night = work.offsetTop + innerHeight * .1; top = pageTop(line); tall = line.offsetHeight; ran = -1; },   // night: where it is fully dark
    move(y) {
      const t = Math.min(1, Math.max(0, y / night));
      for (const s of sky) { const o = Math.min(s.max, Math.max(0, (t - s.from) * s.speed)); if (o !== s.was) s.el.style.opacity = s.was = o; }
      if (late !== (late = t >= 1)) evening.classList.toggle("late", late);
      const at = Math.min(1, Math.max(0, (y + half - top) / tall));   // the bright dot runs down the line with you
      if (at !== ran) { ran = at; fill.style.transform = `scaleY(${at})`; dot.style.transform = `translateY(${at * tall}px)`; }
    }
  });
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
