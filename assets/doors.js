/* The hall: one door for each project. Stop at a door and the others step back into the dark;
   click it and the project's own website opens in a new tab. */
{
  const hall = $("#hall"), list = ME.projects, slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  hall.innerHTML = `<div class="doors">${list.map((p, i) => `
      <div class="bay" id="${slug(p.name)}" data-i="${i}">
        <a class="door" href="${esc(p.link)}" target="_blank" rel="noopener" style="--c:${p.color}" aria-label="Open the ${esc(p.name)} website, ${esc(p.tagline)} (new tab)">
          <span class="arch"><span class="way"><span class="leaf"><span class="flutes"></span><span class="plate">${esc(p.name)}</span><span class="lever"></span></span></span></span>
        </a>
        <p class="cap"><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span>${out(p.code, "Code ↗")}</p>
      </div>`).join("")}</div>
    <div class="peek" id="peek" aria-hidden="true"></div><span class="tip" id="tip" aria-hidden="true">Open website ↗</span>`;

  /* stopping in front of a door */
  const bays = $$(".bay"), row = $(".doors"), peek = $("#peek"), tip = $("#tip"), canHover = matchMedia("(hover:hover)");
  const look = b => {
    if (!canHover.matches || innerWidth < 600) return;
    const p = list[b.dataset.i], right = b.dataset.i < 3, door = b.querySelector(".door"), gap = Math.min(40, innerWidth * .03);
    peek.innerHTML = `<h3>${esc(p.name)}</h3><p class="mono">${esc(p.tagline)}</p><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    peek.style.left = right ? door.offsetLeft + door.offsetWidth + gap + "px" : ""; peek.style.right = right ? "" : hall.offsetWidth - door.offsetLeft + gap + "px";
    peek.classList.toggle("left", !right); hall.classList.add("looking"); peek.classList.add("show");
    bays.forEach(o => o.classList.toggle("near", o === b));
  };
  const leave = () => { tip.classList.remove("show"); hall.classList.remove("looking"); peek.classList.remove("show"); bays.forEach(o => o.classList.remove("near")); };
  row.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = hall.getBoundingClientRect();
    tip.style.transform = `translate(calc(${e.clientX - r.left}px - 50%),${e.clientY - r.top + 24}px)`; tip.classList.toggle("show", !!e.target.closest(".arch"));
  });
  row.addEventListener("pointerleave", leave);
  bays.forEach(b => {
    const door = b.querySelector(".door");
    b.addEventListener("pointerenter", e => e.pointerType === "mouse" && look(b));
    door.addEventListener("focus", () => door.matches(":focus-visible") && look(b));
    door.addEventListener("blur", leave);
    /* the door swings as the site opens, and is shut again when you come back */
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
