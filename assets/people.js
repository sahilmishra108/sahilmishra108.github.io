/* The crowd: people drawn from parts. They stroll, blink, follow your pointer, and wave when tapped. */
{
  const hairBack = {
    long: `<path class="k" d="M58 84C52 34 148 34 142 84L150 176H50Z"/>`,
    wavy: `<path class="k" d="M60 80C48 36 152 36 140 80C156 100 146 116 156 134C160 160 146 176 134 172H66C54 176 40 160 44 134C54 116 44 100 60 80Z"/>`,
    curly: `<g class="k">${[[62, 72], [54, 96], [58, 120], [138, 72], [146, 96], [142, 120], [78, 52], [100, 44], [122, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21"/>`).join("")}</g>`,
    bun: `<circle class="k" cx="100" cy="34" r="21"/>`,
    veil: `<path d="M50 104C44 26 156 26 150 104L164 200H36Z"/>`,
    braid: `<g class="k"><ellipse cx="146" cy="132" rx="13" ry="16"/><ellipse cx="150" cy="158" rx="12" ry="16"/><ellipse cx="152" cy="184" rx="11" ry="15"/><ellipse class="rd" cx="153" cy="204" rx="7" ry="7"/></g>`
  };
  const top = `<path class="k" d="M62 92C54 36 146 34 138 92C134 74 126 68 116 64C100 74 80 74 72 70C66 76 64 82 62 92Z"/>`;
  const hairFront = {
    long: `<path class="k" d="M62 96C56 40 144 40 138 96C132 78 118 66 100 58C82 66 68 78 62 96Z"/>`, wavy: `<path class="k" d="M62 98C54 38 146 38 138 98C136 76 120 64 86 60C76 70 66 80 62 98Z"/>`,
    curly: `<g class="k">${[[76, 60], [92, 54], [108, 54], [124, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g>`,
    bun: `<path class="k" d="M62 94C56 42 144 42 138 94C130 72 116 64 100 64S70 72 62 94Z"/>`, braid: `<path class="k" d="M62 96C54 40 148 38 139 100C134 78 120 68 104 58C84 64 68 78 62 96Z"/>`,
    veil: `<path d="M50 104C46 28 154 28 150 104L164 200H128C150 130 142 62 100 60S50 130 72 200H36Z"/>`,
    short: top, flat: `<path class="k" d="M62 86L64 52L84 40L122 38L138 54V86L130 66H70Z"/>`,
    swoop: `<path class="k" d="M62 90C52 50 70 34 104 36C146 34 146 66 138 92C134 78 128 74 120 70C96 72 84 64 80 56C78 68 66 74 62 90Z"/>`,
    bald: `<path class="n" d="M63 84C58 92 58 100 62 108M137 84C142 92 142 100 138 108M84 58Q100 52 116 58"/>`,
    old: `<path d="M62 92C54 40 146 38 138 92C132 74 122 70 114 66C98 74 82 72 74 68C66 76 64 84 62 92Z"/><path class="n" d="M82 60Q98 64 114 56"/>`,
    cap: `<path class="rd" d="M60 74C60 34 140 34 140 74Z"/><path class="k" d="M58 74H148Q164 76 164 82H58Z"/>`,
    turban: `<path d="M56 78C50 26 150 26 144 78C120 62 80 62 56 78Z"/><path class="n" d="M58 70C78 40 110 34 134 44M66 62C90 42 120 46 142 68M100 34L92 62"/>`
  };
  const line = "M28 400V214Q30 170 80 158Q100 172 120 158Q170 170 172 214V400Z";
  const wear = {
    tee: `<path class="k" d="${line}"/><path class="n" style="stroke:#fff" d="M54 400V226M146 400V226"/>`,
    white: `<path d="${line}"/><path class="n" d="M54 400V226M146 400V226M80 158Q100 184 120 158"/>`,
    shirt: `<path d="${line}"/><path d="M80 158L100 182L84 196L70 164ZM120 158L100 182L116 196L130 164Z"/><path class="n" d="M100 182V400M54 400V228M146 400V228"/><path class="f" d="M106 206h1M106 230h1"/>`,
    stripe: `<path d="${line}"/><path class="n" style="stroke-width:9" d="M32 204H168M29 230H171M29 256H171M29 282H171"/>`,
    hoodie: `<path class="k" d="${line}"/><path d="M70 162Q100 206 130 162Q140 176 126 190Q100 206 74 190Q60 176 70 162Z"/><path class="n" style="stroke:#fff" d="M88 200V230M112 200V226"/>`,
    saree: `<path class="k" d="${line}"/><path d="M118 159Q170 170 172 214V400H60Q70 216 118 159Z"/><path class="n" style="stroke-width:3" d="M110 172Q76 224 72 400"/><g class="rd" stroke="none">${[[120, 190], [146, 200], [108, 222], [136, 232], [160, 238], [98, 256], [126, 266], [152, 274]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>`,
    coat: `<path d="${line}"/><path class="k" d="M84 160L100 214L116 160Q100 172 84 160Z"/><path class="n" d="M84 160L74 200L100 236L126 200L116 160M100 236V400"/><path class="n" style="stroke:var(--red)" d="M80 160Q72 214 92 222M120 160Q128 206 118 218"/><circle class="rd" cx="118" cy="226" r="7"/>`,
    kurta: `<path d="${line}"/><path class="n" d="M88 160V166H112V160M100 168V236M54 400V228M146 400V228"/><path class="n" style="stroke-width:3" d="M92 172V232M108 172V232"/>`
  };
  const prop = {
    phone: `<path d="M112 290Q108 250 124 236L142 240Q146 270 140 290Z"/><rect class="k" x="106" y="214" width="24" height="42" rx="4" transform="rotate(-10 118 235)"/>`,
    book: `<path class="rd" d="M52 236L98 246V286L52 276Z"/><path d="M98 246L144 236V276L98 286Z"/><path class="n" style="stroke-width:3" d="M108 256L134 250M108 266L134 260"/>`,
    bell: `<path class="n" d="M44 238H88" style="stroke-width:9"/><rect class="k" x="34" y="220" width="13" height="36" rx="3"/><rect class="k" x="84" y="220" width="13" height="36" rx="3"/>`,
    chai: `<path d="M62 236H94L88 276H68Z"/><path class="rd" d="M65 250H92L88 276H68Z"/><path class="n" style="stroke-width:3" d="M72 226Q68 218 74 210M84 226Q80 218 86 210"/>`
  };
  const glasses = `<g class="n"><circle cx="85" cy="96" r="13"/><circle cx="115" cy="96" r="13"/><path d="M98 95h4M72 94L64 90M128 94L136 90"/></g>`, phones = `<path class="n" style="stroke-width:7" d="M60 94C54 26 146 26 140 94"/><rect class="rd" x="51" y="84" width="17" height="30" rx="8"/><rect class="rd" x="132" y="84" width="17" height="30" rx="8"/>`;
  const beard = `<path class="k" d="M63 100Q64 142 100 146Q136 142 137 100Q130 114 116 113Q100 108 84 113Q70 114 63 100Z"/><path d="M90 121Q100 128 110 121Z"/>`, tache = `<path class="k" d="M100 112Q90 106 80 116Q92 122 100 116Q108 122 120 116Q110 106 100 112Z"/>`, bindi = `<circle class="rd" cx="100" cy="76" r="3.4" stroke="none"/>`;
  const smile = [`<path class="n" d="M88 118Q100 130 112 118"/>`, `<path d="M86 116Q100 136 114 116Z"/>`, `<path class="n" d="M90 121Q102 125 111 117"/>`, `<path class="k" d="M88 116Q100 134 112 116Z"/>`];
  /* hair, clothes, extras, a hello */
  const cast = [
    ["wavy", "shirt", glasses, 0, "", "Namaste!"], ["turban", "kurta", beard, -1, "", "Sat sri akaal!"], ["bun", "saree", bindi, 0, "", "Chai?"], ["short", "hoodie", phones, 1, prop.phone, "Good song, this."],
    ["bald", "shirt", glasses + tache, 2, "", "Is the bus on time?"], ["long", "coat", "", 1, "", "Rounds at six."], ["curly", "stripe", "", 3, "", "Hi Sahil!"], ["flat", "tee", "", 0, prop.bell, "One more rep!"],
    ["veil", "white", "", 1, prop.book, "Shh, reading."], ["old", "kurta", glasses, 0, prop.chai, "Come, sit."], ["braid", "white", bindi, 3, "", "Nice thread."], ["swoop", "tee", beard, -1, prop.phone, "Two minutes!"],
    ["cap", "stripe", "", 1, "", "Which way to Delhi?"], ["long", "hoodie", glasses, 2, prop.book, "Exam tomorrow."], ["curly", "coat", glasses, 0, "", "Next patient, please."], ["short", "white", tache, 1, prop.chai, "Extra ginger."],
    ["bun", "shirt", "", 0, prop.phone, "Interview went well!"], ["swoop", "stripe", phones, 3, "", "Louder!"], ["old", "saree", bindi + glasses, 1, "", "Did you eat?"], ["wavy", "tee", "", 1, "", "See you around."], ["flat", "shirt", beard, -1, "", "Ship it."]
  ];
  const draw = ([hair, cloth, extra, mouth, thing]) => `<svg viewBox="0 0 200 290" aria-hidden="true"><g class="body">${hairBack[hair] || ""}
    <g class="arm"><path d="M146 214Q176 176 170 118L188 116Q202 184 172 232Z"/><path d="M168 118Q160 100 164 84Q170 78 173 90Q174 74 181 76Q186 78 184 90Q192 80 196 88Q198 104 190 118Z"/></g>
    ${wear[cloth]}<path d="M86 128V160Q100 176 114 160V128Z"/><path d="M62 92Q52 86 54 100Q58 112 66 108M138 92Q148 86 146 100Q142 112 134 108"/><path d="M63 88C63 46 137 46 137 88C137 120 122 140 100 140S63 120 63 88Z"/>
    <g class="look"><g class="lids f"><circle cx="86" cy="96" r="4.6"/><circle cx="114" cy="96" r="4.6"/></g><path class="n" d="M78 82Q86 77 93 81M107 81Q114 77 122 82M101 98Q108 107 99 109"/>${smile[mouth] || ""}</g>
    ${extra}${hairFront[hair]}${thing}</g></svg>`;

  /* him, drawn: aviators, swept hair, black polo */
  const him = $("#him");
  him.innerHTML = `<svg viewBox="0 0 320 480" aria-hidden="true">
    <path d="M262 356V480H306Q312 420 300 350Z"/><path d="M80 356V480H36Q30 420 42 350Z"/><path class="k" d="M88 480V368Q60 370 38 352Q54 232 142 214Q170 236 200 214Q288 232 304 352Q282 370 256 368V480Z"/><path class="n" style="stroke:#fff;stroke-width:4" d="M256 366V330M262 356Q284 354 300 342M88 366V330M82 356Q60 354 42 342"/>
    <path d="M146 176V224Q172 262 196 224V176Z"/><path class="k" style="stroke:#fff;stroke-width:4" d="M146 208L172 262L144 270L122 220ZM196 208L172 262L202 268L222 218Z"/><path class="n" style="stroke:#fff;stroke-width:4" d="M172 264V318"/><g fill="#fff" stroke="none"><circle cx="180" cy="284" r="3.6"/><circle cx="180" cy="306" r="3.6"/></g>
    <g class="head"><path d="M218 112Q236 102 232 124Q226 142 212 138"/><path d="M122 100C120 58 220 58 218 104C220 152 198 188 170 188S124 156 122 100Z"/>
      <g fill="#111" stroke="none"><circle cx="126" cy="150" r="0"/>${[[136, 158], [142, 168], [151, 176], [162, 181], [174, 182], [186, 178], [196, 171], [204, 161], [208, 150], [148, 163], [192, 163], [170, 173]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7"/>`).join("")}</g>
      <circle class="k" cx="150" cy="114" r="4.6" stroke="none"/><path class="n" d="M183 115Q191 107 200 115"/><path class="n" d="M168 116Q178 130 167 133"/><path d="M148 147Q170 170 194 145Q170 150 148 147Z"/>
      <g class="shades"><path class="k" d="M128 100H164Q166 130 146 130Q128 128 128 100ZM174 100H212Q212 128 194 130Q174 130 174 100Z"/><path class="n" d="M128 97H214M164 108Q169 103 174 108M212 102L224 106"/><path class="n" style="stroke:#fff;stroke-width:3.5" d="M137 108L133 116M184 108L180 116"/></g>
      <path class="k" d="M122 104C104 62 118 40 142 30C168 8 206 16 222 40C240 58 236 92 220 112C218 92 210 82 196 80C172 80 158 68 152 58C146 76 128 78 122 104Z"/><path class="n" style="stroke:#fff;stroke-width:3.5" d="M160 40Q176 60 206 64M176 30Q196 42 218 58"/></g></svg>`;

  $("#cardBack").innerHTML = him.innerHTML;   // the other side of his photo card
  const crowd = $("#crowd"), bubble = $("#bubble"), rnd = i => { const x = Math.sin(i * 91.7) * 4371.3; return x - Math.floor(x); };
  const rows = $$(".row"); const pals = [];
  rows.forEach((row, r) => {
    const n = innerWidth > 700 ? 14 : 7, html = Array.from({ length: n }, (_, i) => { const c = (i * 5 + r * 8) % cast.length, k = r * 40 + i + 1; return `<div class="pal" data-c="${c}" style="--g:${(-.3 + rnd(k) * .24).toFixed(2)};--t:${(.9 + rnd(k + 7) * .7).toFixed(2)}s;--d:-${(rnd(k + 3) * 5).toFixed(2)}s">${draw(cast[c])}</div>`; }).join("");
    row.innerHTML = html + html;
  });
  rows.forEach(row => [...row.children].forEach(el => pals.push({ el, look: el.querySelector(".look"), was: "" })));

  /* everyone looks where you point; with no pointer they look at him */
  let tx = null, ty = 0, live = false, timer = 0;
  const gaze = () => {
    if (!live) return;
    const b = crowd.getBoundingClientRect(), x = tx ?? b.left + b.width / 2, y = tx === null ? b.top + b.height * .35 : ty;
    const at = pals.map(q => { const r = q.el.getBoundingClientRect(); return r.right < -150 || r.left > innerWidth + 150 ? null : [x - r.left - r.width / 2, y - r.top - r.height * .33]; });
    pals.forEach((q, i) => { if (q.out !== !at[i]) q.el.classList.toggle("out", q.out = !at[i]); });   // nobody off screen needs drawing
    pals.forEach((q, i) => { if (!at[i]) return; const [dx, dy] = at[i], d = Math.hypot(dx, dy) + 90, t = `translate(${(dx / d * 9).toFixed(0)}px,${(dy / d * 6).toFixed(0)}px)`; if (t !== q.was) q.look.style.transform = q.was = t; });
  };
  crowd.addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; if (!timer) timer = setTimeout(() => { timer = 0; gaze(); }, 70); }, { passive: true });
  crowd.addEventListener("pointerleave", () => { tx = null; gaze(); });
  const blink = () => { for (let k = 0; k < 6; k++) { const l = pals[Math.random() * pals.length | 0].look.firstElementChild; l.classList.add("shut"); setTimeout(() => l.classList.remove("shut"), 130); } };
  let beat = 0, off = 0, talk = 0;
  new IntersectionObserver(([e]) => { live = e.isIntersecting; crowd.classList.toggle("live", live && !calm); clearInterval(beat); if (live) { gaze(); beat = setInterval(() => { gaze(); blink(); }, 1200); } }).observe(crowd);

  const hello = (pal, words) => {
    him.classList.remove("hi"); pal.classList.remove("hi"); void pal.offsetWidth; pal.classList.add("hi");
    bubble.textContent = words || cast[pal.dataset.c][5]; bubble.classList.add("on"); clearTimeout(off); cancelAnimationFrame(talk);
    const follow = () => { const b = crowd.getBoundingClientRect(), r = pal.getBoundingClientRect(), w = bubble.offsetWidth; bubble.style.transform = `translate(${clamp(r.left + r.width / 2 - w / 2, 8, b.width - w - 8)}px,${Math.max(70, r.top - b.top - 34)}px)`; talk = requestAnimationFrame(follow); };
    follow(); off = setTimeout(() => { bubble.classList.remove("on"); pal.classList.remove("hi"); setTimeout(() => cancelAnimationFrame(talk), 200); }, 2300);
  };
  crowd.addEventListener("click", e => { const p = e.target.closest(".pal"); if (p) hello(p); });
  let said = 0; him.addEventListener("click", () => { hello(him, ["Hi, I’m Sahil!", "Let’s build something.", "Thanks for scrolling."][said++ % 3]); });
}
