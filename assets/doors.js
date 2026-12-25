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

  /* Click: the door comes forward and grows, swings open, and you go into its lit room; then the site opens.
     When you come back you are taken out again and the door returns to its place. */
  const EASE = "cubic-bezier(.3,.05,.15,1)", wait = ms => new Promise(r => setTimeout(r, ms));
  let stage = null, busy = false;
  const inside = on => document.documentElement.classList.toggle("inside", on);
  const shut = () => { inside(false); if (stage) stage.remove(); stage = null; busy = false; $$(".bay .door").forEach(d => { d.style.visibility = ""; }); };

  const enter = async (door, url) => {
    busy = true;
    const from = door.querySelector(".arch").getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = innerHeight;
    const w = Math.min((vh * .86 - 11) / 2.3, vw * .74), big = door.cloneNode(true);
    big.removeAttribute("href"); big.removeAttribute("aria-label");
    const mine = stage = document.createElement("div");
    stage.className = "stage"; stage.inert = true; stage.setAttribute("aria-hidden", "true");
    stage.style.setProperty("--w", w + "px");
    stage.innerHTML = '<i class="dim"></i><div class="cam"></div><i class="flash"></i>';
    const [dim, cam, flash] = stage.children;
    cam.append(big); document.body.append(stage);

    const to = big.querySelector(".arch").getBoundingClientRect(), k = from.width / to.width;
    const small = `translate(${from.left + from.width / 2 - to.left - to.width / 2}px,${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${k})`;
    const go = (el, frames, duration, easing = EASE) => el.animate(frames, { duration, easing, fill: "forwards" }).finished.catch(() => { /* taken away early */ });
    door.style.visibility = "hidden";

    go(dim, { opacity: [0, 1] }, 600);
    go(cam, { transform: [small, "none"] }, 720);
    await wait(380); mine.classList.add("open");
    await wait(260); inside(true);   // the page is fully covered now: do not keep drawing it
    await wait(560);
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
    go(cam, { transform: ["scale(3.4)", "none"] }, 700);
    await wait(420); mine.classList.remove("open");
    await wait(480);
    inside(false);
    go(dim, { opacity: [1, 0] }, 640);
    await go(cam, { transform: ["none", small] }, 680);
    if (stage === mine) shut();
  };

  $$(".bay .door").forEach(d => d.addEventListener("click", e => {
    if (calm || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (!busy) enter(d, d.href);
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
