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

  /* the door swings open on its lit room, then the site opens; it is shut again when you come back */
  $$(".bay").forEach(b => b.querySelector(".door").addEventListener("click", e => {
    if (calm || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (b.classList.contains("open")) return;
    const url = e.currentTarget.href;
    b.classList.add("open");
    setTimeout(() => {
      const w = open(url, "_blank");
      if (w) w.opener = null; else location.href = url;   // a blocked new tab must not mean a dead door
      setTimeout(() => b.classList.remove("open"), 900);
    }, 880);
  }));
  addEventListener("pageshow", () => $$(".bay").forEach(b => b.classList.remove("open")));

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
