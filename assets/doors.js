/* The hall: one door for each project. Click it and the project's own website opens in a new tab. */
{
  const hall = $("#hall"), list = ME.projects, slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  hall.innerHTML = `<div class="doors">${list.map(p => `
      <div class="bay" id="${slug(p.name)}">
        <a class="door" href="${esc(p.link)}" target="_blank" rel="noopener" style="--c:${p.color}" aria-label="Open the ${esc(p.name)} website, ${esc(p.tagline)} (new tab)">
          <span class="arch"><span class="way"><span class="leaf"><span class="flutes"></span><span class="plate">${esc(p.name)}</span><span class="lever"></span></span></span></span>
        </a>
        <p class="cap"><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span>${out(p.code, "Code ↗")}</p>
      </div>`).join("")}</div>`;

  /* the door swings as the site opens, and is shut again when you come back */
  $$(".bay").forEach(b => {
    const door = b.querySelector(".door");
    const swing = () => { b.classList.add("open"); clearTimeout(b.shut); b.shut = setTimeout(() => b.classList.remove("open"), 1500); };
    door.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) swing(); });
    door.addEventListener("click", swing);
  });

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
