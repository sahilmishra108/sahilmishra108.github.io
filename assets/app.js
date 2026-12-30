/* Builds the page from ME (data.js) and moves it. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const AI_API = "https://sahil-portfolio-ai.vercel.app/api";
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pageTop = el => el.getBoundingClientRect().top + scrollY;
const link = (url, text, cls = "") => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
if (calm) document.documentElement.classList.add("calm");

/* ---- content ---- */
{
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-"), clean = t => { t = t.replace(" ↗", ""); return t[0].toUpperCase() + t.slice(1); };
  $$(".hi-r p").forEach((p, i) => { p.textContent = ME.about[i]; });
  $("#stack").innerHTML = ME.projects.map(p => `<article class="file"><button type="button" class="fold" aria-haspopup="dialog" aria-label="About ${esc(p.name)}"><i></i><img src="images/${slug(p.name)}.webp" alt="" loading="lazy" decoding="async"><span class="lid"><b>${esc(p.name)}</b></span></button>
    <p>${esc(clean(p.tagline))}${link(p.code, "Code")}</p></article>`).join("");
  const toss = i => { const x = Math.sin(i * 47.3) * 991; return (x - Math.floor(x)) * 2 - 1; };
  $("#skills").innerHTML = ME.skills.map(([k, v], g) => `<div><h3>${esc(k)}</h3><ul>${v.split(", ").map((w, i) => `<li style="--i:${i};--x:${(toss(i + g * 9) * 60).toFixed(0)}px;--a:${(toss(i * 3 + g) * 40).toFixed(0)}deg;--b:${(toss(i + 5 + g * 7) * 2.4).toFixed(1)}deg">${esc(w)}</li>`).join("")}</ul></div>`).join("");
  $("#jobs").innerHTML = `<svg aria-hidden="true"><path class="way"/><path class="run"/></svg><div class="intro"><h2>How I got here</h2><p>From a classroom in Delhi to buses in Andhra Pradesh.</p></div>` + [...ME.jobs].reverse().map(j => `<article class="job"><img class="hero" src="images/${esc(j.avatar.split("/").pop())}" alt="${esc(j.avatarAlt)}" width="260" height="260" decoding="async"><div>
    <b class="yr" aria-label="${/\d{4}/.exec(j.dates)[0]}">${[.../\d{4}/.exec(j.dates)[0]].map((n, i) => `<i style="--i:${i}" aria-hidden="true"><span>${n}</span></i>`).join("")}</b><h3>${esc(j.role)}</h3><small>${esc(j.company)}, ${esc(j.dates.replace(" · ", ", "))}</small>
    <ul>${j.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul><p class="out">${j.links.map(([t, u]) => link(u, clean(t))).join("")}</p></div></article>`).join("") + `<div class="job next"><div><b class="yr">Now</b><h3>Open to work</h3><small>AI/ML roles and collaborations</small><p class="out"><a class="btn" href="#contact">Get in touch</a></p></div></div>`;
  $("#certs").innerHTML = `<svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M-10 0Q250 74 500 44T1010 6"/></svg>` + ME.certificates.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener"><img src="images/${esc(c.img.split("/").pop())}" alt="" width="1120" height="800" loading="lazy"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></a>`).join("");
  $("#extras").innerHTML = ME.extras.map(x => `<li><h3>${esc(x.role)}</h3><b>${esc(x.org)}<small>${esc([x.at, x.date].filter(Boolean).join(", "))}</small></b><p>${esc(x.text)}</p></li>`).join("");
  $("#links").innerHTML = ME.contacts.map(([k, t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(k)}<small>${esc(t)}</small></a></li>`).join("");
  $("#songs").innerHTML = ME.songs.map(([t, a], i) => `<li><button type="button" data-i="${i}" aria-pressed="false">${esc(t)}<small>${esc(a)}</small></button></li>`).join("");
}

/* ---- songs ---- */
{
  let now = -1; const box = $("#player");
  const set = i => {
    now = i; box.hidden = i < 0; $$("#songs button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
    if (i < 0) { box.innerHTML = ""; return; }
    const id = esc(ME.songs[i][2]);
    box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" title="${esc(ME.songs[i][0])}"></iframe><p><a href="https://youtu.be/${id}" target="_blank" rel="noopener">Open on YouTube</a><button type="button">Stop</button></p>`;
    box.querySelector("button").onclick = () => set(-1);
  };
  $("#songs").onclick = e => { const b = e.target.closest("button"); if (b) set(+b.dataset.i === now ? -1 : +b.dataset.i); };
}

/* ---- one scroll loop: measure() reads, move() only writes ---- */
const onPage = (() => {
  const jobs = [], wheel = !calm && matchMedia("(hover:hover)").matches; let queued = false, stale = true, soft = scrollY;
  /* soft follows the real position with a little ease, so a mouse wheel's steps become a glide (touch is smooth already) */
  const run = () => {
    queued = false; if (stale) { stale = false; jobs.forEach(j => j.measure()); }
    const y = scrollY; soft = wheel ? soft + (y - soft) * .16 : y; if (Math.abs(y - soft) < .4) soft = y;
    jobs.forEach(j => j.move(y, soft)); if (soft !== y) wake();
  };
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, again = () => { stale = true; wake(); };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", again); addEventListener("load", again);
  new ResizeObserver(again).observe(document.body); if (document.fonts) document.fonts.ready.then(again);
  return j => { jobs.push(j); again(); };
})();

/* the capsule: its word tumbles over to the section you are in, and it opens into the menu */
{
  const cap = $("#cap"), btn = $("#menuBtn"), name = $("#capName"), spots = [["#top", "Sahil"], ["#tools", "Skills"], ["#projects", "Projects"], ["#story", "Experience"], ["#creds", "Certificates"], ["#music", "On repeat"], ["#contact", "Contact"], ["#crowd", "Hello!"]];
  let tops = [], line = 0, now = -1, off = null;
  const set = on => { cap.classList.toggle("on", on); btn.setAttribute("aria-expanded", on); btn.textContent = on ? "Close" : "Menu"; };
  $$("#menu a").forEach((a, i) => a.style.setProperty("--i", i));
  btn.onclick = () => set(!cap.classList.contains("on")); $("#menu").onclick = () => set(false);
  document.addEventListener("pointerdown", e => { if (!cap.contains(e.target)) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  onPage({ measure() { line = innerHeight * .5; tops = spots.map(([s]) => pageTop($(s))); }, move(y) {
    let k = 0; tops.forEach((t, i) => { if (y + line > t) k = i; });
    if (k !== now) { now = k; name.innerHTML = [...spots[k][1]].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join(""); }
    const ask = y > innerHeight * 1.2 && k < spots.length - 1 && !(k === 3 && innerWidth > 900); if (ask !== off) { off = ask; $("#ask").classList.toggle("on", ask); }
  } });
  $("#ask").onclick = () => $("#heroAsk").click();
}

/* ---- the opening ---- */
{
  const stage = $(".stage"), card = $("#card3"), acts = $(".acts"), role = $(".role"), left = $(".hi-l"), right = $(".hi-r");
  let n = 0;
  const words = $$(".word").map(w => { w.innerHTML = [...w.textContent].map(c => `<b style="--i:${n++};--r:${(n * 47 % 30) - 15}deg">${c}</b>`).join(""); return { el: w, bs: [...w.children], base: 80, mid: [], now: [], to: [] }; });
  let W = 0, H = 0, len = 1, p = 0, phone = false, seen = true;
  const wide = (w, v) => w.bs.forEach((b, i) => { b.style.fontStretch = v[i].toFixed(1) + "%"; });

  function fit() {   // choose the letter width that fills the space
    const want = phone ? W - 40 : W * .66;
    for (const w of words) {
      let lo = 50, hi = 150;
      w.el.style.transform = "none"; w.el.style.marginLeft = -want / 2 + "px";
      for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2; wide(w, w.bs.map(() => m)); w.el.offsetWidth > want ? hi = m : lo = m; }
      w.base = lo; w.now = w.bs.map(() => lo); w.to = [...w.now]; wide(w, w.now);
      const box = w.el.getBoundingClientRect(), s = stage.getBoundingClientRect(); w.top = box.top - s.top; w.high = box.height;
      w.mid = w.bs.map(b => { const r = b.getBoundingClientRect(); return r.left + r.width / 2; });
    }
  }
  /* letters near the pointer grow wide and the others make room */
  const lean = (x, y) => { for (const w of words) {
    const near = y > w.top - 60 && y < w.top + w.high + 60 && p < .08;
    const g = w.mid.map(m => near ? Math.exp(-(((x - m) / (W * (phone ? .16 : .07))) ** 2)) : 0), avg = g.reduce((a, b) => a + b, 0) / g.length;
    w.to = g.map(v => clamp(w.base + (v - avg) * 62, 50, 150));
  } wake(); };

  let cw = 1, ch = 1, raf = 0;
  function step() {   // letters ease to their new widths, then rest
    raf = 0; let go = false;
    for (const w of words) { let moved = false; w.now = w.now.map((v, i) => { const t = v + (w.to[i] - v) * .16; if (Math.abs(t - v) > .05) moved = true; return t; }); if (moved) { wide(w, w.now); go = true; } }
    if (go && seen) raf = requestAnimationFrame(step);
  }
  const wake = () => { if (!raf && seen && !calm) raf = requestAnimationFrame(step); };

  const weave = $(".weave");
  onPage({
    measure() {
      const w = stage.clientWidth, h = stage.clientHeight, ready = document.fonts?.status === "loaded";
      if (w !== W || h !== H || (!this.font && ready)) {
        W = w; H = h; phone = innerWidth <= 700; this.font = ready; cw = card.offsetWidth; ch = card.offsetHeight; fit();
        const base = words[1].top + words[1].high; this.y0 = base - H / 2 + ch * .5 * .86 + (phone ? 30 : -14); this.move(scrollY);
        weave.innerHTML = Array.from({ length: 9 }, (_, i) => { const y = H * (i + .5) / 9; return `<path d="M-20 ${y}C${W * .25} ${y - 60 + i * 14} ${W * .3} ${y + 90 - i * 9} ${W * .55} ${y}S${W * .8} ${y - 70 + i * 12} ${W + 20} ${y + 20}"/>`; }).join("");
      }
      len = $(".open").offsetHeight - H;
    },
    move(real, y = real) {
      if (calm) { if (phone) card.style.transform = `translateY(${-H * .24}px) scale(.8)`; return; }
      if (y > len + H && real > len + H) return;
      p = clamp(y / (len * .8));
      const e = p * p * (3 - 2 * p), up = p * H * .95, fade = clamp(1 - p * 5), show = clamp((p - .62) * 3.2);
      words[0].el.style.transform = `translate3d(0,${-up * 1.15}px,0)`; words[1].el.style.transform = `translate3d(0,${-up}px,0)`;
      const tf = { y: this.y0 * (1 - e) + (phone ? (H < 700 ? -H * .2 : -H * .235) : 10) * e, s: .86 + ((phone ? (H < 700 ? .66 : .84) : 1.12) - .86) * e, r: 360 * e };
      card.style.transform = `translate3d(0,${tf.y}px,0) rotateX(${Math.sin(p * Math.PI) * 9}deg) rotateY(${tf.r}deg) scale(${tf.s})`;
      acts.style.opacity = role.style.opacity = fade; acts.style.visibility = fade ? "" : "hidden"; weave.style.transform = `translateY(${-p * 90}px)`;
      left.style.opacity = right.style.opacity = show; left.style.transform = `translateX(${phone ? 0 : (show - 1) * 90}px)`; right.style.transform = `translate(${phone ? 0 : (1 - show) * 90}px,${phone ? (1 - show) * 40 : 0}px)`;
    }
  });
  const point = e => { const s = stage.getBoundingClientRect(); lean(e.clientX - s.left, e.clientY - s.top); };
  stage.addEventListener("pointermove", point, { passive: true }); stage.addEventListener("pointerdown", point, { passive: true });
  const away = () => { lean(-999, -999); }; stage.addEventListener("pointerleave", away); stage.addEventListener("pointercancel", away);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage); document.addEventListener("visibilitychange", wake);
  /* no pointer on a phone: a ripple runs through the name by itself */
  if (!calm && matchMedia("(hover:none)").matches) setInterval(() => { if (!seen || p > .05 || document.hidden) return; const t0 = performance.now(), go = () => { const t = (performance.now() - t0) / 1600; if (t > 1) return away(); for (const w of words) lean2(w, t); requestAnimationFrame(go); }; go(); }, 4200);
  function lean2(w, t) { const x = (t * 1.5 - .25) * W, g = w.mid.map(m => Math.exp(-(((x - m) / (W * .17)) ** 2))), avg = g.reduce((a, b) => a + b, 0) / g.length; w.to = g.map(v => clamp(w.base + (v - avg) * 55, 50, 150)); wake(); }
}

/* ---- chips land when you reach them; on a touch screen the folder in the middle opens ---- */
{
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: .3 }); $$(".kit div").forEach(d => io.observe(d));
  if (matchMedia("(hover:none)").matches) { const mid = new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" }); $$(".file").forEach(f => mid.observe(f)); }
}

/* ---- how I got here: pinned, and travelling sideways on a wide screen; down the page on a small one ---- */
{
  const sec = $("#story"), box = $("#jobs"), svg = box.querySelector("svg"), run = svg.querySelector(".run"), way = svg.querySelector(".way"), jobs = $$(".job");
  let L = 1, top = 0, H = 1, side = false, trip = 0, map = [], knots = [], head = null;
  const NS = "http://www.w3.org/2000/svg", dot = (x, y, r, cls) => { const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", r); c.setAttribute("class", cls); svg.append(c); return c; };
  onPage({
    measure() {
      H = innerHeight; side = !calm && innerWidth > 900 && H >= 600; sec.classList.toggle("side", side);
      if (!side) box.style.transform = "";
      trip = side ? box.scrollWidth - innerWidth : 0;
      const tall = side ? H + trip * 1.05 + "px" : ""; if (sec.style.height !== tall) sec.style.height = tall;
      top = pageTop(side ? sec : box);
      const w = box.scrollWidth, h = box.offsetHeight, mid = j => j.offsetLeft + (j.querySelector(".hero")?.offsetWidth || 120) / 2;
      const P = side ? [[-20, H * .3], [box.querySelector(".intro").offsetWidth * .72, H * .17], ...jobs.map((j, i) => [mid(j), H * (i % 2 ? .13 : .21)]), [w + 20, H * .1]]
        : [[20, box.querySelector(".intro").offsetHeight + 24], ...jobs.map((j, i) => [i % 2 ? 30 : 12, j.offsetTop + 50]), [20, h]];
      let d = `M${P[0]}`; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], s = 24 * (i % 2 ? 1 : -1), k = side ? (b[0] - a[0]) * .5 : (b[1] - a[1]) * .4; d += side ? `C${a[0] + k} ${a[1]} ${b[0] - k} ${b[1]} ${b}` : `C${a[0] + s} ${a[1] + k} ${b[0] - s} ${b[1] - k} ${b}`; }
      svg.style.width = w + "px"; way.setAttribute("d", d); run.setAttribute("d", d); L = run.getTotalLength(); run.style.strokeDasharray = L;
      map = Array.from({ length: 121 }, (_, i) => run.getPointAtLength(L * i / 120)[side ? "x" : "y"]);
      svg.querySelectorAll("circle").forEach(c => c.remove());
      knots = P.slice(side ? 2 : 1, -1).map(([x, y], i) => ({ c: dot(x, y, 9, "knot"), at: side ? x : y, j: jobs[i] })); head = dot(P[0][0], P[0][1], 7, "bead");
    },
    move(real, y) {
      const went = clamp((y - top) / (trip * 1.05 || 1)) * trip;
      if (side) box.style.transform = `translate3d(${-went}px,0,0)`;
      if (y + H < top - 200) { run.style.strokeDashoffset = L; return; }
      const lead = side ? innerWidth * (.3 + .4 * clamp((y - top + H * .6) / (H * .6)) ) + went + (went > trip - 200 ? (went - trip + 200) * 2 : 0) : y + H * .62 - top, to = calm ? 1e9 : lead;
      let k = map.findIndex(v => v > to); k = k < 0 ? 120 : k ? k - 1 + (to - map[k - 1]) / (map[k] - map[k - 1] || 1) : 0;
      const at = L * clamp(k / 120), pt = run.getPointAtLength(at); run.style.strokeDashoffset = L - at; head.setAttribute("cx", pt.x); head.setAttribute("cy", pt.y);
      let now = -1; knots.forEach((q, i) => { const on = to >= q.at - (side ? 60 : 90); if (on) now = i; q.c.classList.toggle("on", to >= q.at); if (on && !q.seen) { q.seen = true; q.j.classList.add("seen"); } });
      knots.forEach((q, i) => q.j.classList.toggle("on", i === now));
    }
  });
  new IntersectionObserver(([e]) => $("#certs").classList.toggle("live", e.isIntersecting)).observe($("#certs"));
}

/* ---- headings and rows rise into place once ---- */
if (!calm) {
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add("up"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("section:not(.open) > h2,.extras li,.music li,.contact li,.file,.foot h2").forEach(el => { el.classList.add("rise"); el.style.setProperty("--n", [...el.parentElement.children].indexOf(el) % 3); io.observe(el); });
}

/* ---- open a folder: its screenshot grows to fill the page and the story of the project comes in beside it ---- */
{
  const box = $("#peek"), files = $$(".file"), rest = [$(".cap"), $("main"), $("footer"), $("#ask")], N = ME.projects.length, EASE = "cubic-bezier(.3,.9,.25,1)";
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); let at = -1, busy = false, pushed = false;
  const fill = i => {
    const p = ME.projects[i], f = INFO[p.name];
    box.innerHTML = `<div class="wrap"><button type="button" class="x" aria-label="Close">×</button>
      <div class="pic"><img src="images/${slug(p.name)}.webp" alt="Screenshot of ${esc(p.name)}"></div>
      <div class="txt"><h2 id="peekName">${esc(p.name)}</h2><p class="tag">${esc(p.tagline[0].toUpperCase() + p.tagline.slice(1))}</p><p class="what">${esc(f.what)}</p>
        <ul class="pts">${f.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <p class="go">${link(p.link, "See it live", "btn")}${link(p.code, "View code", "btn line")}</p><ul class="with" aria-label="Built with">${f.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${/onrender/.test(p.link) ? `<p class="note">Runs on free hosting, so it can take about a minute to wake up.</p>` : ""}
        <p class="turn"><button type="button" data-go="-1">Previous</button><button type="button" data-go="1">Next: ${esc(ME.projects[(i + 1) % N].name)}</button></p></div></div>`;
    [...box.querySelector(".txt").children].forEach((c, k) => c.style.setProperty("--i", k));
    if (/onrender/.test(p.link)) fetch(p.link, { mode: "no-cors" }).catch(() => {});   // knock, so it is awake sooner
  };
  /* from the folder's paper to the big picture, by moving and scaling only */
  const fly = (i, back) => {
    const pic = box.querySelector(".pic"), a = files[i].querySelector("img").getBoundingClientRect(), b = pic.getBoundingClientRect();
    if (calm || a.bottom < 0 || a.top > innerHeight) return pic.animate({ opacity: back ? [1, 0] : [0, 1] }, { duration: calm ? 1 : 260, fill: "both" }).finished;
    const s = a.width / b.width, small = { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${s})`, clipPath: `inset(0 0 ${Math.max(0, b.height - a.height / s)}px 0 round 14px)` }, big = { transform: "none", clipPath: "inset(0 0 0 0 round 14px)" };
    return pic.animate(back ? [big, small] : [small, big], { duration: back ? 420 : 620, easing: EASE, fill: "both" }).finished;
  };
  const open = async i => {
    if (busy) return; busy = true; at = i; fill(i); box.hidden = false; box.scrollTop = 0; rest.forEach(e => { e.inert = true; }); document.documentElement.classList.add("held");
    try { history.pushState({ peek: 1 }, ""); pushed = true; } catch { pushed = false; }
    void box.offsetWidth; box.classList.add("on"); files[i].classList.add("gone"); box.focus({ preventScroll: true });
    await fly(i).catch(() => {}); busy = false;
  };
  const shut = async () => {
    if (at < 0 || busy) return; busy = true; const i = at; box.scrollTop = 0; box.classList.remove("on");
    await fly(i, true).catch(() => {}); box.hidden = true; box.innerHTML = ""; files.forEach(f => f.classList.remove("gone")); rest.forEach(e => { e.inert = false; }); document.documentElement.classList.remove("held");
    files[i].querySelector(".fold").focus({ preventScroll: true }); at = -1; busy = false;
  };
  const leave = () => { if (pushed) { pushed = false; history.back(); } shut(); };
  const turn = async d => {
    if (busy) return; busy = true; const wrap = box.firstElementChild, o = calm ? 1 : 200;
    await wrap.animate({ opacity: [1, 0], transform: ["none", `translateX(${-d * 50}px)`] }, { duration: o, easing: "ease-in", fill: "forwards" }).finished;
    files.forEach(f => f.classList.remove("gone")); at = (at + d + N) % N; files[at].classList.add("gone"); fill(at); box.scrollTop = 0;
    box.firstElementChild.animate({ opacity: [0, 1], transform: [`translateX(${d * 60}px)`, "none"] }, { duration: calm ? 1 : 420, easing: EASE }); busy = false;
  };
  files.forEach((f, i) => f.querySelector(".fold").addEventListener("click", () => open(i)));
  box.addEventListener("click", e => { const t = e.target.closest("[data-go]"); if (t) turn(+t.dataset.go); else if (e.target.closest(".x") || e.target === box) leave(); });
  addEventListener("keydown", e => { if (at < 0) return; if (e.key === "Escape") leave(); if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); });
  addEventListener("popstate", () => { if (at >= 0) { pushed = false; shut(); } });
}
