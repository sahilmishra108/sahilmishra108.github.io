/* Builds the page from ME (data.js) and runs the small interactions. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Groq functions in ai/, hosted on Vercel. Leave empty to switch the AI off. */
const AI_API = "https://sahil-portfolio-ai.vercel.app/api";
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
    under.textContent = next; pad.classList.add("flip");
    setTimeout(() => { top.textContent = next; pad.classList.remove("flip"); }, 720);
  }, 3600);
}

/* the story: a line of jobs, with the year beside it */
$("#timeline").innerHTML = ME.jobs.map(j => `
  <li class="job" data-year="${/\d{4}/.exec(j.dates)[0]}">
    <div class="face"><img src="${esc(j.avatar)}" alt="${esc(j.avatarAlt)}" width="260" height="260"></div>
    <p class="mono">${esc(j.dates.replace(" · ", ", "))}</p>
    <h3>${esc(j.role)}</h3><p class="where">${esc(j.company)}</p>
    <ul>${j.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    <div class="jlinks">${j.links.map(([text, url]) => out(url, text)).join("")}</div>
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
  };
}

/* about, certificates, contact */
$("#aboutBody").innerHTML = `
  <div class="words" data-in>${ME.about.map(p => `<p>${esc(p)}</p>`).join("")}</div>
  <dl class="skills" data-in>${ME.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
$("#credsGrid").innerHTML = ME.certificates.map(c => `
  <article class="cred" data-in>
    <p class="when">${esc(c.date)}</p>
    <div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>
    <div class="jlinks">${out(c.url, "View certificate ↗")}</div>
  </article>`).join("");
$("#links").innerHTML = ME.contacts.map(([kind, text, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener"><small>${esc(kind)}</small>${esc(text)}</a>`).join("");

/* menu */
const menu = open => { $(".nav").classList.toggle("open", open); $("#menuBtn").setAttribute("aria-expanded", open); };
$("#menuBtn").onclick = () => menu(!$(".nav").classList.contains("open"));
$("#navLinks").onclick = () => menu(false);

/* scroll: the bar, where we are, the year */
const links = $$('#navLinks a[href^="#"]');
let queued = false;
function onScroll() {
  queued = false;
  $(".nav").classList.toggle("solid", scrollY > 30);
  markYear();
  let current = "";
  for (const a of links) if ($(a.hash).getBoundingClientRect().top <= innerHeight * .4) current = a.hash;
  links.forEach(a => a.classList.toggle("on", a.hash === current));
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
addEventListener("load", queue);
onScroll();
