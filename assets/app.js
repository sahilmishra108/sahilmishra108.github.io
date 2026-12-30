/* Builds the page from ME (data.js) and runs the small interactions. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Groq functions in ai/, hosted on Vercel. Leave empty to switch the AI off. */
const AI_API = "https://sahil-portfolio-ai.vercel.app/api";
const touch = matchMedia("(pointer: coarse)").matches;
/* One scroll loop for the whole page. measure() reads positions once (and again when the layout changes);
   move() runs at most once a frame and only writes, so scrolling never has to stop and lay the page out. */
const onPage = (() => {
  const jobs = []; let queued = false, stale = true;
  const run = () => {
    queued = false;
    if (stale) { stale = false; jobs.forEach(j => j.measure()); }
    const y = scrollY; jobs.forEach(j => j.move(y));
  };
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  const again = () => { stale = true; wake(); };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", again); addEventListener("load", again);
  new ResizeObserver(again).observe(document.body);
  return job => { jobs.push(job); again(); };
})();
const pageTop = el => el.getBoundingClientRect().top + scrollY;
const out = (href, text, cls = "more") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text).replace(/ ↗/g, "\u00a0↗")}</a>`;

/* "I build AI that …" on a desk pad: the top sheet flips over to show the next one */
{
  const pad = $("#pad");
  pad.innerHTML = `<span class="rings" aria-hidden="true">${"<i></i>".repeat(12)}</span><span class="size" aria-hidden="true">${ME.roles.map(r => `<span>${esc(r)}</span>`).join("")}</span><span class="sheet under" aria-hidden="true"></span><span class="sheet" id="typed">${esc(ME.roles[0])}</span>`;
  const top = $("#typed"), under = $(".sheet.under");
  let i = 0;
  if (!calm) setInterval(() => {
    if (document.hidden) return;
    const next = ME.roles[i = (i + 1) % ME.roles.length];
    under.textContent = next; pad.classList.add("flip"); document.dispatchEvent(new Event("flip"));
    setTimeout(() => { top.textContent = next; pad.classList.remove("flip"); }, 720);
  }, 3600);
}

/* the story: a line of jobs, with the year beside it */
$("#timeline").innerHTML = ME.jobs.map(j => `
  <li class="job" data-year="${/\d{4}/.exec(j.dates)[0]}">
    <div class="face"><img src="${esc(j.avatar)}" alt="${esc(j.avatarAlt)}" width="260" height="260" loading="lazy" decoding="async"></div>
    <p class="mono">${esc(j.dates.replace(" · ", ", "))}</p>
    <h3>${esc(j.role)}</h3><p class="where">${esc(j.company)}</p>
    <ul>${j.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    <div class="jlinks">${j.links.map(([text, url]) => out(url, text)).join("")}</div>
  </li>`).join("") + `<li class="rail" aria-hidden="true"><i></i><b></b></li>`;
{
  const jobs = $$(".job"), year = $("#year");
  year.innerHTML = [0, 1, 2, 3].map(() => `<span class="digit"><i>${[..."0123456789"].map(n => `<b>${n}</b>`).join("")}</i></span>`).join("");
  let at = -1, spans = [], half = 0;
  const measure = () => { half = innerHeight * .5; spans = jobs.map(j => { const top = pageTop(j); return [top, top + j.offsetHeight]; }); };
  const move = y => {   // the job nearest the middle of the screen is the one we talk about
    let best = 0, gap = 1e9;
    const mid = y + half;
    spans.forEach(([top, end], k) => { const g = Math.max(top - mid, mid - end, 0); if (g < gap) { gap = g; best = k; } });
    if (best === at) return;
    at = best;
    jobs.forEach((j, k) => j.classList.toggle("on", k === at));
    [...jobs[at].dataset.year].forEach((n, k) => year.children[k].firstChild.style.transform = `translateY(${-n * 10}%)`);
  };
  onPage({ measure, move });
}

/* about, certificates, contact */
$("#aboutBody").innerHTML = `
  <div class="words" data-in>${ME.about.map(p => `<p>${esc(p)}</p>`).join("")}</div>
  <dl class="skills" data-in>${ME.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
$("#wall").innerHTML = ME.certificates.map(c => `
  <a class="framed" data-in href="${esc(c.url)}" target="_blank" rel="noopener">
    <span class="frame"><img src="${esc(c.img)}" alt="Certificate: ${esc(c.title)}" width="1120" height="800" loading="lazy" decoding="async"></span>
    <b>${esc(c.title)}</b><span>${esc(c.text)}</span>
  </a>`).join("");
$("#passes").innerHTML = ME.extras.map(x => `
  <li class="hook" style="--c:${x.color}"><article class="pass">
    <p class="event">${esc(x.at)}</p>
    <div><h3>${esc(x.role)}</h3><p class="org">${esc(x.org)}</p><p>${esc(x.text)}</p>${x.date ? `<p class="mono">${esc(x.date)}</p>` : ""}</div>
  </article></li>`).join("");
$("#links").innerHTML = ME.contacts.map(([kind, text, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener"><span class="tag"><b>${esc(kind)}</b><small>${esc(text)}</small></span></a>`).join("");
constellation($("#links"), [[2, 34], [14, 62, "down"], [25, 47], [37, 36, "up"], [50, 52], [62, 64, "down"], [75, 48], [87, 36, "up"], [98, 58]], [[30, 1], [9, 12, "right"], [21, 38, "right"], [8, 63, "right"], [20, 88, "right"], [4, 99]]);

/* on a phone the doors and the passes slide sideways: dots show where you are */
const dots = (row, items) => {
  const bar = document.createElement("div"); bar.className = "dots"; bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>".repeat(items.length); row.after(bar);
  const mark = () => {
    const mid = row.getBoundingClientRect().left + row.clientWidth / 2, end = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
    let at = 0, best = 1e9;
    items.forEach((el, i) => { const r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < best) { best = d; at = i; } });
    if (row.scrollLeft < 4) at = 0; else if (end) at = items.length - 1;
    [...bar.children].forEach((d, i) => d.classList.toggle("on", i === at));
  };
  let queued = false;
  row.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } }, { passive: true }); addEventListener("resize", mark); mark();
};
dots($("#passes"), $$(".hook"));

/* the record player: pick a song and the arm comes down; pick it again to stop */
{
  let now = -1;
  $("#songs").innerHTML = ME.songs.map(([t, a], i) => `<li><button type="button" data-i="${i}" aria-pressed="false"><b>${esc(t)}</b><small>${esc(a)}</small></button></li>`).join("");
  const paint = () => { $("#deck").classList.toggle("on", now > -1); $$("#songs button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === now)); };
  const stop = () => { now = -1; $("#npVideo").innerHTML = ""; $("#np").classList.remove("show"); paint(); };
  $("#songs").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (+b.dataset.i === now) return stop();
    const [t, a, id] = ME.songs[now = +b.dataset.i];
    $("#npVideo").innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(id)}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(t)}"></iframe>`;
    $("#npTitle").textContent = t; $("#npArtist").textContent = a; $("#np").classList.add("show"); paint();
  };
  $("#npClose").onclick = stop;
}

/* menu */
const menu = open => { $(".nav").classList.toggle("open", open); $("#menuBtn").setAttribute("aria-expanded", open); };
$("#menuBtn").onclick = () => menu(!$(".nav").classList.contains("open"));
[...$("#navLinks").children].forEach((a, i) => a.style.setProperty("--i", i));
$("#navLinks").onclick = () => menu(false);
document.addEventListener("pointerdown", e => { if (!e.target.closest(".nav")) menu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && $(".nav").classList.contains("open")) { menu(false); $("#menuBtn").focus(); } });

/* scroll: the bar, where we are, the year */
const links = $$('#navLinks a[href^="#"]');
{
  const nav = $(".nav"); let tops = [], line = 0, solid = null, current = null;
  onPage({
    measure() { line = innerHeight * .4; tops = links.map(a => pageTop($(a.hash))); },
    move(y) {
      if (solid !== (solid = y > 30)) nav.classList.toggle("solid", solid);
      let now = -1; tops.forEach((top, k) => { if (top - y <= line) now = k; });
      if (now !== current) { current = now; links.forEach((a, k) => a.classList.toggle("on", k === now)); }
    }
  });
}
