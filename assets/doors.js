/* The hall: one door for each project. Click it and the project's own website opens in a new tab. */
{
  const hall = $("#hall"), list = ME.projects, slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  hall.innerHTML = `<div class="doors">${list.map(p => `
      <div class="bay" id="${slug(p.name)}">
        <a class="door" href="${esc(p.link)}" target="_blank" rel="noopener" style="--c:${p.color}" aria-label="Open the ${esc(p.name)} website, ${esc(p.tagline)} (new tab)">
          <span class="arch"><span class="way"><span class="room"><img src="images/doors/${slug(p.name)}.webp" alt="" width="440" height="264" loading="lazy"></span><span class="leaf"><span class="flutes"></span><span class="plate">${esc(p.name)}</span><span class="lever"></span></span></span></span><span class="spill"></span>
        </a>
        <p class="cap"><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span>${out(p.code, "Code ↗")}</p>
      </div>`).join("")}</div>`;

  dots(hall.querySelector(".doors"), $$(".bay"));

  /* Click: the door comes forward and swings open on its lit room. Two buttons then: close it, or open the site.
     Left alone, it takes you in and opens the site. Back on this page the door is still open, until you close it. */
  const EASE = "cubic-bezier(.3,.05,.15,1)", LOOK = 2500, wait = ms => new Promise(r => setTimeout(r, ms));
  let stage = null, busy = false;
  const inside = on => {
    document.documentElement.classList.toggle("inside", on);
    [...document.body.children].forEach(el => { if (el !== stage) el.inert = on; });
  };
  const shut = () => { inside(false); if (stage) stage.remove(); stage = null; busy = false; $$(".bay .door").forEach(d => { d.style.visibility = ""; }); };

  /* "close" or "go"; with a time given it goes by itself, but not while the visitor is on a button */
  const choose = (box, ms) => new Promise(done => {
    let t = 0;
    const off = new AbortController(), on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: off.signal });
    const end = v => { clearTimeout(t); off.abort(); box.classList.remove("ask"); done(v); };
    const start = () => { if (ms) t = setTimeout(() => { if (!document.hidden) end("go"); }, ms); };
    on(box, "click", e => end(e.target.closest(".go-in,.arch") ? "go" : "close"));
    on(document, "keydown", e => { if (e.key === "Escape") end("close"); });
    const bar = box.querySelector(".doorbar");
    on(bar, "pointerenter", () => clearTimeout(t)); on(bar, "pointerleave", start);
    on(bar, "focusin", () => clearTimeout(t)); on(bar, "focusout", start);
    box.classList.add("ask"); start();
  });

  const enter = async (door, url, name) => {
    busy = true;
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const w = Math.min((vh * .84 - 100) / 2.3, vw * .7), big = door.cloneNode(true);
    big.removeAttribute("href"); big.setAttribute("aria-hidden", "true"); big.tabIndex = -1;
    const mine = stage = document.createElement("div");
    stage.className = "stage"; stage.tabIndex = -1; stage.setAttribute("role", "dialog"); stage.setAttribute("aria-modal", "true"); stage.setAttribute("aria-label", name);
    stage.style.setProperty("--w", w + "px");
    stage.innerHTML = '<i class="dim"></i><div class="cam"></div><div class="doorbar"><button type="button" class="btn shut">Close door</button><button type="button" class="btn primary go-in">Open website</button></div><i class="flash"></i>';
    const dim = stage.querySelector(".dim"), cam = stage.querySelector(".cam"), flash = stage.querySelector(".flash");
    cam.append(big); document.body.append(stage); stage.focus({ preventScroll: true });
    stage.addEventListener("wheel", e => e.preventDefault(), { passive: false });
    stage.addEventListener("touchmove", e => e.preventDefault(), { passive: false });

    const to = big.querySelector(".arch").getBoundingClientRect();
    const small = () => {
      const f = door.querySelector(".arch").getBoundingClientRect();
      return `translate(${f.left + f.width / 2 - to.left - to.width / 2}px,${f.top + f.height / 2 - to.top - to.height / 2}px) scale(${f.width / to.width})`;
    };
    const go = (el, frames, duration, easing = EASE) => { el.animate(frames, { duration, easing, fill: "forwards" }); return wait(duration + 30); };   // by the clock: a window that is not being drawn never "finishes"
    door.style.visibility = "hidden";

    go(dim, { opacity: [0, 1] }, 600);
    go(cam, { transform: [small(), "none"] }, 720);
    await wait(380); mine.classList.add("open");
    await wait(260); inside(true);   // the page is fully covered now: do not keep drawing it
    await wait(460);

    for (let ms = LOOK; stage === mine && await choose(mine, ms) === "go"; ms = 0) {
      go(cam, { transform: ["none", "scale(3.4)"] }, 620, "cubic-bezier(.6,0,.75,.4)");
      go(flash, { opacity: [0, 0, 1] }, 600, "linear");
      await wait(560);
      if (stage !== mine) return;
      const tab = open(url, "_blank");
      if (tab) tab.opener = null; else location.href = url;   // a blocked new tab must not mean a dead door
      await wait(500);
      while (document.hidden) await new Promise(r => document.addEventListener("visibilitychange", r, { once: true }));
      if (stage !== mine) return;
      go(flash, { opacity: [1, 0] }, 420);
      await go(cam, { transform: ["scale(3.4)", "none"] }, 700);
    }
    if (stage !== mine) return;

    mine.classList.remove("open");
    await wait(620);
    inside(false);
    go(dim, { opacity: [1, 0] }, 640);
    await go(cam, { transform: ["none", small()] }, 680);
    if (stage === mine) { shut(); door.focus({ preventScroll: true, focusVisible: false }); }
  };

  $$(".bay .door").forEach(d => d.addEventListener("click", e => {
    if (calm || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (!busy) enter(d, d.href, d.querySelector(".plate").textContent);
  }));
  addEventListener("pageshow", e => { if (e.persisted) shut(); });

  /* sites on free Render servers fall asleep: knock early, so they are up by the time a door is opened */
  let knocked = 0;
  const knock = () => {
    if (document.hidden || Date.now() - knocked < 6e5) return;
    knocked = Date.now();
    list.forEach(p => { if (/\.onrender\.com/.test(p.link)) fetch(p.link, { mode: "no-cors", cache: "no-store" }).catch(() => { /* it will wake on the click */ }); });
  };
  setTimeout(knock, 1200);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) knock(); }).observe(hall);
}
