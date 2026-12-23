/* Builds the page from ME (data.js) and runs the interactions. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Groq functions in ai/, hosted on Vercel. Leave empty to switch the AI off. */
const AI_API = "https://sahil-portfolio-ai.vercel.app/api";
const out = (href, text, cls = "") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text).replace(/ ↗/g, "\u00a0↗")}</a>`;
const scrollToEl = el => el.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
const plain = s => String(s).replace(/^[^\p{L}\p{N}]+/u, "");   // drop a leading emoji
const roman = i => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][i] || i + 1;
const gap = i => `style="--delay:${(i % 3) * .1}s"`;            // neighbours fade in one after another
const inOneYear = new Date(); inOneYear.setFullYear(inOneYear.getFullYear() + 1);

/* ---------------- hero ---------------- */
let tone = "casual";
function setTone(t) {
  tone = t;
  $$(".tone button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t));
  const box = $("#introText");
  box.classList.add("swap");
  setTimeout(() => { box.innerHTML = ME.intro[t].map(p => `<p>${p}</p>`).join(""); box.classList.remove("swap"); }, 180);
  $("#caption").textContent = t === "ats" ? ME.chips.ats.map(plain).join(" · ") : ME.penNote;
  $("#caption").dataset.tone = t;
}
$$(".tone button").forEach(b => b.onclick = () => setTone(b.dataset.t));
setTone("casual");

// a fresh AI-written intro each visit; the hand-written one stays if the AI is slow or down
const decorateIntro = lines => lines.map((l, i) => {
  const h = esc(i === 0 ? l.replace(/👋/g, "").trim() : l).replace(/\bsahil\b/i, m => `<b>${m}</b>`);
  return i === 0 ? h + ' <span class="wave">👋</span>' : h;
});
if (AI_API) fetch(AI_API + "/intro", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}", signal: AbortSignal.timeout(8000) })
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(j => { ME.intro.chill = decorateIntro(j.chill); ME.intro.casual = decorateIntro(j.casual); if (tone !== "ats") setTone(tone); })
  .catch(() => { /* keep the hand-written intro */ });

{ // "I build AI that …", one ending at a time, fading from one to the next
  const el = $("#typed");
  let i = 0;
  el.textContent = ME.roles[0];
  if (!calm) setInterval(() => {
    el.classList.add("out");
    setTimeout(() => { el.textContent = ME.roles[i = (i + 1) % ME.roles.length]; el.classList.remove("out"); }, 700);
  }, 4200);
}

const rel = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function ago(iso) {
  const days = Math.round((new Date(iso) - Date.now()) / 864e5);
  if (days > -1) return "today";
  if (days > -30) return rel.format(days, "day");
  if (days > -365) return rel.format(Math.round(days / 30), "month");
  return rel.format(Math.round(days / 365), "year");
}
let latest = null;
function paintNow() {   // today's date on the masthead, and the little column of news
  const d = new Date(), zone = { timeZone: "Asia/Kolkata" };
  const hour = +new Intl.DateTimeFormat("en-GB", { ...zone, hour: "2-digit", hourCycle: "h23" }).format(d);
  const time = new Intl.DateTimeFormat("en-US", { ...zone, hour: "numeric", minute: "2-digit" }).format(d);
  const mood = [...ME.moods].reverse().find(([from]) => hour >= from);
  $("#today").textContent = "Delhi, " + new Intl.DateTimeFormat("en-GB", { ...zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
  $("#nowLine").innerHTML = `<p><small>At this hour</small>${esc(time)}, ${esc(mood[1])}</p>` +
    (latest ? `<p><small>Last dispatch</small>${out(latest.url, latest.name)}, pushed ${ago(latest.pushed)}</p>` : "");
}
paintNow(); setInterval(paintNow, 30000);

/* ---------------- tools ---------------- */
$("#stack").innerHTML = ME.stack.map(s => `<span>${esc(s)}</span>`).join(" ");

/* ---------------- about: postage stamps, facts, library card ---------------- */
const postmark = `<svg class="postmark" viewBox="0 0 130 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="38" cy="40" r="33"/><circle cx="38" cy="40" r="25"/><path d="M70 26q7-6 14 0t14 0 14 0 14 0M72 40q7-6 14 0t14 0 14 0 14 0M70 54q7-6 14 0t14 0 14 0 14 0"/></g><g fill="currentColor" font-size="10" text-anchor="middle"><text x="38" y="37">DELHI</text><text x="38" y="50">${new Date().getFullYear()}</text></g></svg>`;
const stamp = (s, i) => `<div class="stamp-wrap" ${i === 1 ? 'id="repoStat"' : ""}><div class="stamp"><div class="face"><b>${esc((s.prefix || "") + s.value + (s.suffix || ""))}</b><span>${esc(s.label)}</span></div></div>${i === 1 ? postmark : ""}</div>`;
$("#aboutBody").innerHTML =
  `<div class="figures" data-reveal>` +
    [{ value: ME.projects.filter(p => p.link).length, label: "projects with live demos" },
     { value: 15, label: "public repos on GitHub" }, ...ME.stats].map(stamp).join("") +
  `</div><div class="facts">` +
    ME.testimonials.map((t, i) => `<div class="fact" data-reveal ${gap(i)}><h3>${esc(plain(t.name))}</h3><h4>${esc(t.title)}</h4><p>${esc(t.text)}</p>${t.cert ? out(t.cert, "view certificate ↗", "more") : ""}</div>`).join("") +
  `</div>
  <div class="libcard" data-reveal>
    <div class="top">
      <div><div class="holder">${esc(ME.name)}</div><p>is entitled to draw books from the <b>${esc(ME.libraryName)}</b> and is responsible for all books taken on this card.</p></div>
      <div class="due">EXPIRES<br>${inOneYear.toLocaleDateString("en-GB")}</div>
    </div>
    <table><tr><th>Title (coursework)</th><th>Section</th><th>Returned?</th></tr>
    ${ME.books.map(b => `<tr><td>${esc(b[0])}</td><td>${esc(b[1])}</td><td>${esc(b[2])}</td></tr>`).join("")}</table>
    <p class="note">${esc(ME.libraryNote)}</p>
  </div>`;

/* ---------------- animated playground plates ---------------- */
$("#tiles").innerHTML = ME.photos.map((p, i) => `
  <button type="button" class="play" data-reveal data-go="${esc(p.go)}" ${gap(i)}>
    <span class="art">${PHOTO_ART[p.art] || p.emoji}</span>
    <span class="fig">Fig. ${i + 1}</span>
    <span class="cap">${esc(p.cap)}</span>
    <span class="go">${p.go[0] === "#" ? "see the work" : "see " + esc(p.go)} ☞</span>
  </button>`).join("");
$("#tiles").onclick = e => {
  const b = e.target.closest("[data-go]"); if (!b) return;
  const go = b.dataset.go;
  scrollToEl(go[0] === "#" ? $(go) : $(`[data-project="${go}"]`));
};

/* ---------------- projects ---------------- */
$("#projectList").innerHTML = ME.projects.map((p, i) => `
  <article class="pcard" data-reveal data-project="${esc(p.name)}">
    <div class="ptext">
      <div class="pnum"><b>No. ${roman(i)}</b><em>${esc(p.years)}</em></div>
      <h3>${esc(p.name)}</h3><h4>${esc(p.tagline)}</h4>
      ${p.story.map(s => `<p>${esc(s)}</p>`).join("")}
      <div class="tags dots">${p.tags.map(t => `<span>${esc(t)}</span>`).join(" ")}</div>
      <div class="pbtns">${p.link ? out(p.link, "Live demo ↗", "btn primary") : ""}${p.code ? out(p.code, "Code ↗", "btn") : ""}<span class="plive"></span></div>
    </div>
    <figure class="shot">
      <div class="print">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.imgAlt || p.name)}">` : ""}</div>
      <figcaption>${esc(p.shotCap)}</figcaption>
    </figure>
  </article>`).join("");
const cards = $$(".pcard");

/* ---------------- experience timeline ---------------- */
$("#timeline").insertAdjacentHTML("beforeend", ME.jobs.map(j => `
  <article class="job" data-reveal>
    <span class="node">${j.avatar ? `<img src="${esc(j.avatar)}" alt="">` : esc(j.company[0])}</span>
    <div class="jbody">
      <div class="when">${esc(j.dates)}</div>
      <h3>${esc(j.role)} <em>@ ${esc(j.company)}</em></h3>
      <ul>${j.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
      <div class="jlinks">${(j.links || []).map(l => out(l.url, l.label, "more")).join("")}${j.cert ? out(j.cert, j.certLabel || "certificate ↗", "more") : ""}</div>
    </div>
  </article>`).join(""));

/* ---------------- certificates, each under a wax seal ---------------- */
$("#credsGrid").innerHTML = ME.postsA.map((p, i) => `
  <article class="cred" data-reveal style="--delay:${(i % 2) * .1}s">
    <div class="when">${esc(p.date)}</div>
    <h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p><p class="aside">${esc(p.aside)}</p>
    <div class="jlinks">${p.url && p.url !== "#" ? out(p.url, "view proof ↗", "more") : ""}${(p.links || []).map(l => out(l.url, l.label, "more")).join("")}</div>
    <span class="wax" aria-hidden="true">${esc(ME.initials)}</span>
  </article>`).join("");

/* ---------------- live from GitHub ---------------- */
{
  const LANG = { "Python": "#2f5d8a", "Jupyter Notebook": "#a4501b", "TypeScript": "#245f86", "JavaScript": "#8f6d08", "HTML": "#a2381c" };
  const short = l => l === "Jupyter Notebook" ? "Jupyter" : l;
  const KEY = "gh-repos-v1", TTL = 30 * 60 * 1000, FIRST = 6;
  const profile = `https://github.com/${ME.github.user}`;
  let repos = [], filter = "All", all = false;

  const load = async () => {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY)); } catch { /* no cache */ }
    if (cached && Date.now() - cached.at < TTL) return cached;
    try {
      const r = await fetch(`https://api.github.com/users/${ME.github.user}/repos?per_page=100&sort=pushed`, { signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error(r.status);
      const own = (await r.json()).filter(x => !x.fork);
      const fresh = { at: Date.now(), total: own.length, list: own.filter(x => !ME.github.hide.includes(x.name)).map(x => ({
        name: x.name, about: x.description || "", lang: x.language || "", stars: x.stargazers_count, pushed: x.pushed_at,
        url: x.html_url, home: /^https?:\/\//i.test(x.homepage || "") ? x.homepage : "" })) };
      try { localStorage.setItem(KEY, JSON.stringify(fresh)); } catch { /* private mode */ }
      return fresh;
    } catch { return cached; }   // rate-limited or offline: an old copy beats nothing
  };
  const row = (r, i) => `
    <article class="repo" style="--i:${i};--lang:${LANG[r.lang] || "#6f5536"}">
      <h3>${out(r.url, r.name)}</h3>
      <p>${esc(r.about || "No description yet. The code will have to speak for itself.")}</p>
      <div class="meta">${r.lang ? `<span><i></i>${esc(short(r.lang))}</span>` : ""}${r.stars ? `<span>★ ${r.stars}</span>` : ""}<span>pushed ${ago(r.pushed)}</span></div>
      <div class="jlinks">${out(r.url, "code ↗", "more")}${r.home ? out(r.home, "live ↗", "more") : ""}</div>
    </article>`;
  const paint = () => {
    const q = $("#ghSearch").value.trim().toLowerCase();
    const hits = repos.filter(r => (filter === "All" || r.lang === filter) && (!q || `${r.name} ${r.about} ${r.lang}`.toLowerCase().includes(q)));
    const narrowed = q || filter !== "All";
    $("#ghGrid").innerHTML = hits.length ? (narrowed || all ? hits : hits.slice(0, FIRST)).map(row).join("") : `<p class="empty">Nothing matches that. Yet.</p>`;
    $("#ghMore").hidden = narrowed || hits.length <= FIRST;
    $("#ghMore").textContent = all ? "show fewer" : `show all ${hits.length}`;
  };
  const filters = () => $("#ghFilters").innerHTML = ["All", ...new Set(repos.map(r => r.lang).filter(Boolean))]
    .map(l => `<button type="button" data-l="${esc(l)}" aria-pressed="${l === filter}">${esc(short(l))}</button>`).join("");
  $("#ghFilters").onclick = e => { const b = e.target.closest("button"); if (b) { filter = b.dataset.l; filters(); paint(); } };
  $("#ghSearch").oninput = () => paint();
  $("#ghMore").onclick = () => { all = !all; paint(); if (!all) scrollToEl($("#code")); };
  $("#ghGrid").innerHTML = `<div class="ghost"></div>`.repeat(3);

  load().then(data => {
    if (!data || !data.list.length) {
      $("#ghGrid").innerHTML = `<p class="empty">GitHub is being shy right now. ${out(profile, "See everything on my profile ↗")}</p>`;
      $(".live-tools").hidden = true; $("#repoStat").remove();
      return;
    }
    repos = data.list; latest = repos[0];
    $("#repoStat b").textContent = data.total;
    filters(); paint(); paintNow();
    for (const c of cards) {   // live commit line on each project
      const p = ME.projects.find(x => x.name === c.dataset.project);
      const r = repos.find(x => (p.code || "").toLowerCase().endsWith("/" + x.name.toLowerCase()));
      if (r) c.querySelector(".plive").textContent = `last push ${ago(r.pushed)}`;
    }
  });
}

/* ---------------- music: each song is a newspaper clipping ---------------- */
{
  let now = -1;
  $("#vinyls").innerHTML = ME.songs.map(([t, a, , c = {}], i) => `
    <button type="button" class="vinyl" data-reveal data-i="${i}" aria-label="Play ${esc(t)} by ${esc(a)}" ${gap(i)}>
      <span class="paper">
        <span class="mast"><b>${esc(c.paper || "On Repeat")}</b><small>${c.page ? "page " + esc(c.page) : "today"}</small></span>
        <strong>${esc(c.head || t)}</strong>
        <span class="blurb">${esc(c.blurb || "")}</span>
        <span class="track"><span class="disc"></span><span><b>${esc(t)}</b><small>${esc(a)}</small></span></span>
        <em>${esc(c.note || "")}</em>
      </span>
    </button>`).join("");
  const paint = () => $$(".vinyl").forEach(v => v.classList.toggle("on", +v.dataset.i === now));
  const stop = () => { now = -1; $("#npVideo").innerHTML = ""; $("#np").classList.remove("show"); paint(); };
  $("#vinyls").onclick = e => {
    const v = e.target.closest(".vinyl"); if (!v) return;
    const i = +v.dataset.i;
    if (i === now) return stop();
    const [t, a, id] = ME.songs[now = i];
    $("#npVideo").innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(id)}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(t)}"></iframe>`;
    $("#npTitle").textContent = t; $("#npArtist").textContent = a;
    $("#np").classList.add("show");
    paint();
  };
  $("#npClose").onclick = stop;
}

/* ---------------- contact + footer ---------------- */
const kind = href => href.startsWith("mailto:") ? "Email" : href.includes("linkedin.com") ? "LinkedIn" : href.includes("github.com") ? "GitHub" : "Elsewhere";
$("#links").innerHTML = ME.contacts.map(([, label, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener"><small>${kind(href)}</small>${esc(label)}</a>`).join("");
$("#idea").onsubmit = e => {
  e.preventDefault();
  location.href = `mailto:${ME.contacts[0][1]}?subject=${encodeURIComponent("Let's build something")}&body=${encodeURIComponent(e.target.querySelector("input").value)}`;
};
$("#quote").innerHTML = `“${esc(ME.quote[0])}”<small>${esc(ME.quote[1])}</small>`;
$("#foot").innerHTML = `<b class="wax">${esc(ME.initials)}</b><span>handmade by ${esc(ME.name)} · ${new Date().getFullYear()} · no cookies, only coffee</span>`;
console.log("%c^ if you're reading console logs on random websites, you're going places ;)", "font-size:14px;color:#7c2217");

/* ---------------- menu, chat shortcut ---------------- */
const menu = open => { $(".nav").classList.toggle("open", open); $("#menuBtn").setAttribute("aria-expanded", open); };
$("#menuBtn").onclick = () => menu(!$(".nav").classList.contains("open"));
$("#navLinks").onclick = () => menu(false);
$("#heroAsk").onclick = () => { if (!$("#aiPanel").classList.contains("open")) $("#aiFab").click(); };

/* ---------------- scroll: progress, nav, timeline ---------------- */
const links = $$('#navLinks a[href^="#"]');
let queued = false;
function onScroll() {
  queued = false;
  const h = document.documentElement;
  $("#progress").style.transform = `scaleX(${scrollY / Math.max(1, h.scrollHeight - innerHeight)})`;
  $(".nav").classList.toggle("solid", scrollY > 30);
  $("#aiFab").classList.toggle("away", scrollY < 320 && !$("#aiPanel").classList.contains("open"));

  let current = "";
  for (const a of links) if ($(a.hash).getBoundingClientRect().top <= innerHeight * .4) current = a.hash;
  if (innerHeight + scrollY >= h.scrollHeight - 4) current = "#contact";
  links.forEach(a => a.classList.toggle("on", a.hash === current));

  const t = $("#timeline").getBoundingClientRect();
  $("#beamFill").style.transform = `scaleY(${Math.min(1, Math.max(0, (innerHeight * .65 - t.top) / t.height))})`;
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
addEventListener("load", queue);
$("#aiClose").addEventListener("click", queue);

/* ---------------- fade in as things arrive ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
}), { threshold: .1 });
$$("[data-reveal], .title").forEach(el => io.observe(el));
onScroll();
