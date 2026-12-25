/* The hall: one door for each project. Stop at a door and the others step back into the dark;
   open it and its room fills the screen. Back, Escape or the browser's back button returns to the hall. */
{
  const hall = $("#hall"), rooms = $("#rooms"), slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const list = ME.projects.map(p => ({ ...p, ...ME.doors[p.name], id: slug(p.name) }));

  /* five different doors, drawn on a 170 × 357 leaf */
  const sunk = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" fill-opacity=".13"/><path d="M${x} ${y + h}V${y}H${x + w}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2.4"/><path d="M${x} ${y + h}H${x + w}V${y}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.6"/><rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" fill="#fff" fill-opacity=".045"/>`;
  const LOOKS = [
    sunk(18, 18, 60, 92) + sunk(92, 18, 60, 92) + sunk(18, 168, 60, 170) + sunk(92, 168, 60, 170),
    [28, 56, 84, 112, 140].map(x => `<path d="M${x} 0V357" stroke="#000" stroke-opacity=".45" stroke-width="2"/><path d="M${x + 1.6} 0V357" stroke="#fff" stroke-opacity=".13"/>`).join("") + [34, 306].map(y => `<rect y="${y}" width="128" height="15" fill="#15171a"/><path d="M0 ${y}H128" stroke="#fff" stroke-opacity=".25"/>${[12, 44, 76, 108].map(x => `<circle cx="${x}" cy="${y + 7.5}" r="3" fill="#4a4d52"/>`).join("")}`).join(""),
    [16, 124, 192, 260].map((y, k) => sunk(18, y, 134, k ? 54 : 54)).join("") + sunk(18, 328, 134, 14),
    `<circle cx="85" cy="68" r="43" fill="#000" fill-opacity=".35"/><circle class="pane" cx="85" cy="68" r="34"/><circle cx="85" cy="68" r="38.5" fill="none" stroke="#c79a4b" stroke-width="7"/><path d="M85 30V106M47 68H123" stroke="#8b6528" stroke-width="4"/>` + sunk(18, 176, 134, 160),
    [0, 1, 2].map(c => [0, 1].map(r => `<rect class="pane" x="${18 + c * 46}" y="${18 + r * 48}" width="42" height="44"/>`).join("")).join("") + `<rect x="16" y="16" width="138" height="96" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="2.4"/>` + sunk(18, 172, 134, 74) + sunk(18, 262, 134, 74)
  ];
  const leaf = k => `<svg viewBox="0 0 170 357" preserveAspectRatio="none" aria-hidden="true"><rect width="170" height="357" fill="var(--c)"/><rect width="170" height="357" fill="url(#sheen)"/>${LOOKS[k % LOOKS.length]}<rect x=".8" y=".8" width="168.4" height="355.4" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1.6"/></svg>`;
  const fan = `<svg class="fan" viewBox="0 0 170 85" aria-hidden="true"><path class="pane" d="M0 85A85 85 0 0 1 170 85Z"/><g stroke="#0d0e10" stroke-width="4" fill="none"><path d="M85 85V0M85 85L25 25M85 85L145 25"/><path d="M53 85a32 32 0 0 1 64 0"/></g></svg>`;

  hall.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="sheen" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></svg>
    <div class="doors">${list.map((p, i) => `
      <a class="door" href="#${p.id}" data-i="${i}" style="--c:${p.color}" aria-label="Open ${esc(p.name)}, ${esc(p.tagline)}">
        <span class="arch">${fan}<span class="way"><span class="leaf look${i % 5}">${leaf(i)}<span class="plate">${esc(p.name)}</span><span class="knob"></span></span></span></span>
        <span class="under-door"><b>${esc(p.name)}</b>${esc(p.tagline)}</span>
      </a>`).join("")}</div>
    <div class="peek" id="peek" aria-hidden="true"></div>`;

  rooms.innerHTML = list.map((p, i) => `
    <article class="room" id="room-${p.id}" data-project="${esc(p.name)}" style="--c:${p.color}" role="dialog" aria-modal="true" aria-label="${esc(p.name)}" tabindex="-1" hidden>
      <div class="room-in">
        <div class="ptext">
          <p class="pmeta">${esc(p.years.replace(/ · /g, ", "))}</p>
          <h2>${esc(p.name)}</h2><p class="tagline">${esc(p.tagline)}</p>
          ${p.story.map(s => `<p>${esc(s)}</p>`).join("")}
          <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="pbtns">${p.link ? out(p.link, "Live demo ↗", "btn primary") : ""}${p.code ? out(p.code, "Code ↗", "btn") : ""}<span class="plive"></span></div>
        </div>
        <figure class="desk">
          <div class="monitor"><img src="${esc(p.img)}" alt="${esc(p.imgAlt || p.name)}" loading="lazy"></div><span class="stand" aria-hidden="true"></span>
          <figcaption><span class="art" aria-hidden="true">${PHOTO_ART[p.art] || ""}</span>${esc(p.shotCap)}</figcaption>
        </figure>
      </div>
      <div class="room-bar"><button type="button" class="btn back">← <span>Back to the doors</span></button><button type="button" class="btn next" data-n="${(i + 1) % list.length}">Next door<b>: ${esc(list[(i + 1) % list.length].name)}</b></button></div>
    </article>`).join("");

  /* stopping in front of a door */
  const doors = $$(".door"), peek = $("#peek"), canHover = matchMedia("(hover:hover)");
  const look = d => {
    if (!canHover.matches || innerWidth <= 960) return;
    const p = list[d.dataset.i], right = d.dataset.i < 3, box = d.querySelector(".arch");
    peek.innerHTML = `<h3>${esc(p.name)}</h3><p>${esc(p.tagline)}</p><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const x = d.offsetLeft + box.offsetLeft;
    peek.style.left = right ? x + box.offsetWidth + 34 + "px" : ""; peek.style.right = right ? "" : hall.offsetWidth - x + 34 + "px";
    peek.classList.toggle("left", !right); hall.classList.add("looking"); peek.classList.add("show");
    doors.forEach(o => o.classList.toggle("near", o === d));
  };
  const leave = () => { hall.classList.remove("looking"); peek.classList.remove("show"); doors.forEach(o => o.classList.remove("near")); };
  doors.forEach(d => { d.addEventListener("pointerenter", e => e.pointerType === "mouse" && look(d)); d.addEventListener("focus", () => d.matches(":focus-visible") && look(d)); d.addEventListener("blur", leave); });
  $(".doors").addEventListener("pointerleave", leave);

  /* going in and out */
  const page = [$("main"), $("footer"), $(".nav"), $("#lamp"), $("#aiFab")];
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
    if (e.key === "Tab") {   // keep the keyboard in the room
      const f = [...$$(".room")[inside].querySelectorAll("a[href],button")], a = document.activeElement;
      if (e.shiftKey && (a === f[0] || !f.includes(a))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  addEventListener("popstate", () => read()); 
  if (location.hash) read(true);
}
