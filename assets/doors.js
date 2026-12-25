/* The hall: one door for each project. Stop at a door and the others step back into the dark;
   open it and its room fills the screen. Back, Escape or the browser's back button returns to the hall. */
{
  const hall = $("#hall"), rooms = $("#rooms"), slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const list = ME.projects.map(p => ({ ...p, ...ME.doors[p.name], id: slug(p.name) }));

  hall.innerHTML = `<div class="doors">${list.map((p, i) => `
      <a class="door" href="#${p.id}" data-i="${i}" style="--c:${p.color}" aria-label="Open ${esc(p.name)}, ${esc(p.tagline)}">
        <span class="arch"><span class="way"><span class="leaf"><span class="flutes"></span><span class="plate">${esc(p.name)}</span><span class="lever"></span></span></span></span>
        <span class="under-door"><b>${esc(p.name)}</b>${esc(p.tagline)}</span>
      </a>`).join("")}</div>
    <div class="peek" id="peek" aria-hidden="true"></div><span class="tip" id="tip" aria-hidden="true">Click to open</span>`;

  rooms.innerHTML = list.map((p, i) => `
    <article class="room" id="room-${p.id}" data-project="${esc(p.name)}" style="--c:${p.color}" role="dialog" aria-label="${esc(p.name)}" tabindex="-1" hidden>
      <div class="room-in">
        <h2>${esc(p.name)}</h2><p class="lead">${esc(p.story[0])}</p>
        <div class="case">
          <div class="ptext">
            <p class="mono">${esc(p.years.replace(/ · /g, ", "))}</p>
            <h3>${esc(p.tagline[0].toUpperCase() + p.tagline.slice(1))}</h3>
            ${p.story.slice(1).map(s => `<p>${esc(s)}</p>`).join("")}
            <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            <div class="pbtns">${p.link ? out(p.link, "Live demo ↗", "btn primary") : ""}${p.code ? out(p.code, "Code ↗", "btn") : ""}</div>
            <p class="plive"></p>
          </div>
          <figure class="desk">
            <div class="monitor"><img src="${esc(p.img)}" alt="${esc(p.imgAlt || p.name)}" loading="lazy"></div><span class="stand" aria-hidden="true"></span>
            <figcaption><span class="art" aria-hidden="true">${PHOTO_ART[p.art] || ""}</span>${esc(p.shotCap)}</figcaption>
          </figure>
        </div>
      </div>
      <div class="room-bar"><button type="button" class="btn back">← <span>Back to the doors</span></button><button type="button" class="btn next" data-n="${(i + 1) % list.length}">Next door<b>: ${esc(list[(i + 1) % list.length].name)}</b></button></div>
    </article>`).join("");

  /* stopping in front of a door */
  const doors = $$(".door"), peek = $("#peek"), canHover = matchMedia("(hover:hover)");
  const look = d => {
    if (!canHover.matches || innerWidth < 600) return;
    const p = list[d.dataset.i], right = d.dataset.i < 3, box = d.querySelector(".arch"), gap = Math.min(40, innerWidth * .03);
    peek.innerHTML = `<h3>${esc(p.name)}</h3><p class="mono">${esc(p.tagline)}</p><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const x = d.offsetLeft + box.offsetLeft;
    peek.style.left = right ? x + box.offsetWidth + gap + "px" : ""; peek.style.right = right ? "" : hall.offsetWidth - x + gap + "px";
    peek.classList.toggle("left", !right); hall.classList.add("looking"); peek.classList.add("show");
    doors.forEach(o => o.classList.toggle("near", o === d));
  };
  const tip = $("#tip");
  $(".doors").addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = hall.getBoundingClientRect(); tip.style.transform = `translate(calc(${e.clientX - r.left}px - 50%),${e.clientY - r.top + 24}px)`; tip.classList.toggle("show", !!e.target.closest(".arch")); });
  const leave = () => { tip.classList.remove("show"); hall.classList.remove("looking"); peek.classList.remove("show"); doors.forEach(o => o.classList.remove("near")); };
  doors.forEach(d => { d.addEventListener("pointerenter", e => e.pointerType === "mouse" && look(d)); d.addEventListener("focus", () => d.matches(":focus-visible") && look(d)); d.addEventListener("blur", leave); });
  $(".doors").addEventListener("pointerleave", leave);

  /* going in and out */
  const page = [$("main"), $("footer")];   // the menu, the cord and the chat stay in reach
  let inside = -1, timer = 0;
  const hole = i => {   // the doorway, as a clip shape
    const r = doors[i].querySelector(".way").getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return "inset(48% 48% 48% 48%)";
    return `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px)`;
  };
  const show = i => $$(".room").forEach((r, k) => { r.hidden = k !== i; });
  function enter(i, quick) {
    clearTimeout(timer); const swap = inside > -1; inside = i;
    const el = $$(".room")[i];
    const go = () => {
      rooms.hidden = false; show(i); el.scrollTop = 0; document.documentElement.classList.add("in-room"); page.forEach(x => { x.inert = true; });
      if (!calm && !quick) {
        if (swap) el.animate([{ opacity: 0, transform: "translateX(40px)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,.8,.3,1)" });
        else {
          el.animate([{ clipPath: hole(i) }, { clipPath: "inset(0px 0px 0px 0px)" }], { duration: 760, easing: "cubic-bezier(.7,0,.2,1)" });
          el.querySelector(".room-in").animate([{ opacity: 0, transform: "scale(.93)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 160, easing: "cubic-bezier(.22,.8,.3,1)", fill: "backwards" });
        }
      }
      el.focus({ preventScroll: true });
    };
    doors.forEach((d, k) => d.classList.toggle("open", k === i)); leave();
    if (calm || quick || swap) go(); else timer = setTimeout(go, 430);
  }
  function exit() {
    if (inside < 0) return;
    clearTimeout(timer); const i = inside, el = $$(".room")[i]; inside = -1;
    document.documentElement.classList.remove("in-room"); page.forEach(x => { x.inert = false; });
    const done = () => { rooms.hidden = true; show(-1); doors.forEach(d => d.classList.remove("open")); };
    if (rooms.hidden) done();
    else {
      const there = !location.hash || location.hash === "#projects";
      if (!there) { done(); return; }   // left through the menu
      doors[i].scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      if (calm) done(); else { const a = el.animate([{ clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: hole(i) }], { duration: 560, easing: "cubic-bezier(.6,0,.2,1)" }); a.onfinish = a.oncancel = done; }
    }
    doors[i].focus({ preventScroll: true });
  }
  const read = quick => { const i = list.findIndex(p => "#" + p.id === location.hash); if (i > -1) { if (i !== inside) enter(i, quick); } else exit(); };
  hall.addEventListener("click", e => { const d = e.target.closest(".door"); if (!d || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); history.pushState({ hall: 1 }, "", d.hash); read(); });
  const back = () => { if (history.state && history.state.hall) history.back(); else { history.replaceState(null, "", "#projects"); read(); } };
  rooms.addEventListener("click", e => {
    if (e.target.closest(".back")) back();
    const n = e.target.closest(".next"); if (n) { history.replaceState(history.state, "", "#" + list[n.dataset.n].id); read(); }
  });
  addEventListener("keydown", e => {
    if (inside < 0) return;
    if (e.key === "Escape") back();
  });
  addEventListener("popstate", () => read()); 
  if (location.hash) read(true);
}
