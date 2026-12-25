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

/* ---------------- hero ---------------- */
let tone = "casual";
function setTone(t) {
  tone = t;
  $$(".tone button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t));
  const box = $("#introText");
  box.classList.add("swap");
  setTimeout(() => { box.innerHTML = ME.intro[t].map(p => `<p>${p}</p>`).join(""); box.classList.remove("swap"); }, 180);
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

{ // "I build AI that …" on a desk pad: the top sheet flips over to show the next one
  const pad = $("#pad");
  pad.innerHTML = `<span class="rings" aria-hidden="true">${"<i></i>".repeat(12)}</span><span class="size" aria-hidden="true">${ME.roles.map(r => `<span>${esc(r)}</span>`).join("")}</span><span class="sheet under" aria-hidden="true"></span><span class="sheet" id="typed">${esc(ME.roles[0])}</span>`;
  const top = $("#typed"), under = $(".sheet.under");
  let i = 0;
  if (!calm) setInterval(() => {
    if (document.hidden) return;
    const next = ME.roles[i = (i + 1) % ME.roles.length];
    under.textContent = next; pad.classList.add("flip");
    setTimeout(() => { top.textContent = next; pad.classList.remove("flip"); }, 720);
  }, 3600);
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
function paintNow() {   // what is happening right now
  const d = new Date(), zone = { timeZone: "Asia/Kolkata" };
  const hour = +new Intl.DateTimeFormat("en-GB", { ...zone, hour: "2-digit", hourCycle: "h23" }).format(d);
  const time = new Intl.DateTimeFormat("en-US", { ...zone, hour: "numeric", minute: "2-digit" }).format(d);
  $("#clock").textContent = `Delhi ${time}`;
  const mood = [...ME.moods].reverse().find(([from]) => hour >= from);
  $("#nowLine").innerHTML = `<p><small>Right now in Delhi</small>${esc(time)}, ${esc(mood[1])}</p>` +
    `<p><small>Best way to see this page</small>Scroll slowly, the sun sets</p>` +
    (latest ? `<p><small>Latest push</small>${out(latest.url, latest.name)}, pushed ${ago(latest.pushed)}</p>` : "");
}
paintNow(); setInterval(paintNow, 30000);

/* ---------------- tools ---------------- */
$("#stack").innerHTML = `<div class="belt">${[0, 1].map(n => `<ul${n ? ' aria-hidden="true"' : ""}>${ME.stack.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`).join("")}</div>`;

/* ---------------- about: numbers, facts, coursework ---------------- */
const stat = (s, i) => `<div class="stat" data-in ${i === 1 ? 'id="repoStat"' : ""}><b>${esc(s.prefix || "")}<span data-count="${s.value}">${s.value}</span>${esc(s.suffix || "")}</b><p>${esc(s.label)}</p></div>`;
$("#aboutBody").innerHTML =
  `<div class="stats">` +
    [{ value: ME.projects.filter(p => p.link).length, label: "projects with live demos" },
     { value: 15, label: "public repos on GitHub" }, ...ME.stats].map(stat).join("") +
  `</div><div class="facts">` +
    ME.testimonials.map(t => `<div class="fact" data-in><h3>${esc(plain(t.name))}</h3><h4>${esc(t.title)}</h4><p>${esc(t.text)}</p>${t.cert ? out(t.cert, "View certificate ↗", "more") : ""}</div>`).join("") +
  `</div>
  <p class="course" data-in><b>Coursework</b> ${ME.books.map(b => esc(b[0])).join(", ")}. <i>${esc(ME.libraryNote)}</i></p>`;

/* ---------------- experience: a line of jobs, with the year beside it ---------------- */
$("#timeline").innerHTML = ME.jobs.map(j => `
  <li class="job" data-year="${/\d{4}/.exec(j.dates)[0]}" data-span="${esc(j.dates.split(" · ")[0])}">
    ${j.avatar ? `<div class="face"><img src="${esc(j.avatar)}" alt="${esc(j.avatarAlt || "")}" width="260" height="260"></div>` : ""}
    <div class="jbody">
      <p class="when">${esc(j.dates.replace(" · ", ", "))}</p>
      <h3>${esc(j.role)}</h3><p class="where">${esc(j.company)}</p>
      <ul>${j.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
      <div class="jlinks">${(j.links || []).map(l => out(l.url, l.label, "more")).join("")}${j.cert ? out(j.cert, j.certLabel || "certificate ↗", "more") : ""}</div>
    </div>
  </li>`).join("");
{
  const jobs = $$(".job"), year = $("#year");
  year.innerHTML = [0, 1, 2, 3].map(() => `<span class="digit"><i>${[..."0123456789"].map(n => `<b>${n}</b>`).join("")}</i></span>`).join("");
  let at = -1;
  window.markYear = () => {   // the job nearest the middle of the screen is the one we talk about
    let best = 0, gap = 1e9;
    jobs.forEach((j, k) => { const r = j.getBoundingClientRect(), g = Math.max(r.top - innerHeight * .5, innerHeight * .5 - r.bottom, 0); if (g < gap) { gap = g; best = k; } });
    if (best === at) return;
    at = best;
    jobs.forEach((j, k) => j.classList.toggle("on", k === at));
    [...jobs[at].dataset.year].forEach((n, k) => year.children[k].firstChild.style.transform = `translateY(${-n * 10}%)`);
    $("#span").textContent = jobs[at].dataset.span;
    $("#count span").textContent = `${at + 1} of ${jobs.length}`;
    $("#count i").style.setProperty("--p", (at + 1) / jobs.length);
  };
}

/* ---------------- certificates ---------------- */
$("#credsGrid").innerHTML = ME.postsA.map(p => `
  <article class="cred" data-in>
    <p class="when">${esc(p.date)}</p>
    <div><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p></div>
    <div class="jlinks">${p.url && p.url !== "#" ? out(p.url, "View proof ↗", "more") : ""}${(p.links || []).map(l => out(l.url, l.label, "more")).join("")}</div>
  </article>`).join("");

/* ---------------- live from GitHub ---------------- */
{
  const LANG = { "Python": "#6fa3d8", "Jupyter Notebook": "#e08e5a", "TypeScript": "#5fa8d3", "JavaScript": "#e3c04f", "HTML": "#e07a5f" };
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
    <article class="repo" style="--i:${i};--lang:${LANG[r.lang] || "#8b8e8d"}">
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
    { const n = $("#repoStat [data-count]"); n.dataset.count = data.total; if (n.textContent === "15") n.textContent = data.total; }
    filters(); paint(); paintNow();
    for (const c of $$(".room")) {   // live commit line on each project
      const p = ME.projects.find(x => x.name === c.dataset.project);
      const r = repos.find(x => (p.code || "").toLowerCase().endsWith("/" + x.name.toLowerCase()));
      if (r) c.querySelector(".plive").textContent = `last push ${ago(r.pushed)}`;
    }
  });
}

/* ---------------- music ---------------- */
{
  let now = -1;
  $("#vinyls").innerHTML = ME.songs.map(([t, a, , c = {}], i) => `
    <button type="button" class="vinyl" data-in data-i="${i}" aria-label="Play ${esc(t)} by ${esc(a)}">
      <span class="disc"></span><span class="song"><b>${esc(t)}</b><small>${esc(a)}</small></span><em>${esc(c.note || "")}</em>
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
$("#foot").innerHTML = `<span>handmade by ${esc(ME.name)} · ${new Date().getFullYear()} · no cookies, only coffee</span>`;
console.log("%c^ if you're reading console logs on random websites, you're going places ;)", "font-size:14px;color:#ffc928");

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
  markYear();
  $("#aiFab").classList.toggle("away", scrollY < 320 && !$("#aiPanel").classList.contains("open"));

  let current = "";
  for (const a of links) if ($(a.hash).getBoundingClientRect().top <= innerHeight * .4) current = a.hash;
  if (innerHeight + scrollY >= h.scrollHeight - 4) current = "#contact";
  links.forEach(a => a.classList.toggle("on", a.hash === current));
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
addEventListener("load", queue);
$("#aiClose").addEventListener("click", queue);

onScroll();
