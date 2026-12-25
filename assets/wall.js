/* The wall behind the page: charcoal bricks with real relief. A low sun shines on it at the top of the page,
   sinks as you scroll, and once it has set the bulb switches on. Pulling the cord lights the whole room
   and the bricks turn out to be painted cream. Drawn only when something moves. */
(() => {
  const canvas = document.getElementById("wall"), lamp = document.getElementById("lamp"), glass = document.getElementById("glass");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  let U = null;
  if (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform vec2 r, sun, bulb, brick; uniform float k, shift, R, set, on, power, room; uniform sampler2D z;
      vec4 cell(vec2 i){ return texture2D(z, (mod(i, 64.) + .5) / 64.); }
      float n(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.-2.*f); vec4 c = cell(i); return mix(mix(c.r, c.g, f.x), mix(c.b, c.a, f.x), f.y); }
      float grit(vec2 p){ return n(p*.09)*.45 + n(p*.31)*.35 + n(p*.83)*.2; }
      vec2 id(vec2 p){ float y = floor(p.y / brick.y); return vec2(floor(p.x / brick.x + .5 * mod(y, 2.)), y); }
      // height of the wall: raised bricks with worn edges, sunken mortar
      float H(vec2 p){
        vec2 i = id(p), q = vec2(p.x + .5 * mod(i.y, 2.) * brick.x, p.y) - (i + .5) * brick;
        vec2 e = abs(q) - brick * .5 + vec2(6.5) + (n(p*.16) - .5) * 2.6;
        float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - 3.;
        return smoothstep(2.2, -2.4, d) * (2.6 + cell(i + 7.).r * 1.3) + grit(p) * 1.5;
      }
      void main(){
        vec2 s = vec2(gl_FragCoord.x, r.y - gl_FragCoord.y) / k, p = s + vec2(0., shift);
        float h = H(p); vec3 N = normalize(vec3(h - H(p + vec2(1., 0.)), h - H(p + vec2(0., 1.)), .85));
        float face = smoothstep(1.6, 3.2, h);
        vec4 c = cell(id(p));
        float tone = mix(.5, .72 + c.g * .62, face) * (.72 + grit(p + 90.) * .56);
        vec3 stone = mix(vec3(.040, .040, .043), mix(vec3(.044, .045, .050), vec3(.050, .045, .044), c.b), face) * tone;
        stone = mix(stone, vec3(.66, .60, .50) * (.86 + .16 * tone) * mix(.80, 1., face), room);
        vec3 light = mix(vec3(.20, .205, .225), vec3(2.7, 2.62, 2.5), room) * (.62 + .38 * dot(N, normalize(vec3(-.35, -.75, .7))));
        // the sun: a warm disc on the wall, redder as it goes down
        vec2 v = s - sun; float d = length(v) / R;
        vec3 core = mix(vec3(1., .51, .13), vec3(1., .27, .08), set), rim = mix(vec3(.86, .13, .05), vec3(.50, .035, .05), set);
        vec3 glow = mix(core, rim, smoothstep(.1, .95, d + v.y / R * .22));
        float lit = max(0., dot(N, normalize(vec3(-.45, -.5, .72))));
        light += glow * lit * (smoothstep(1.02, .95, d) * power + exp(-d * 1.25) * mix(1.4, .9, set)) * (1. - room);
        light *= mix(vec3(1.), mix(vec3(1., .80, .50), vec3(1., .66, .46), set), room * smoothstep(1.02, .95, d) * mix(.95, .6, set));
        // the bulb: a small light close to the wall, so the bricks throw relief
        vec2 b = bulb - s; float m = length(b) / R;
        vec3 L = normalize(vec3(b, R * .30));
        light += vec3(1., .66, .33) * on * mix(1., .12, room) * max(0., dot(N, L)) * 1.98 / (.16 + m * m * 2.1);
        light += vec3(1., .60, .30) * on * .05;
        vec3 o = stone * light;
        o = o / (1. + o * .55);
        o = pow(o, vec3(1. / 2.2));
        o += (texture2D(z, gl_FragCoord.xy / 64.).r - .5) / 160.;
        gl_FragColor = vec4(o, 1.);
      }`));
    gl.linkProgram(p);
    if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      // 64 × 64 random values; each cell also holds its right, lower and diagonal neighbours
      const N = 64, v = new Uint8Array(N * N), out = new Uint8Array(N * N * 4);
      for (let i = 0, s = 20817; i < v.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; v[i] = s >>> 24; }
      const g = (x, y) => v[(y % N) * N + x % N];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out.set([g(x, y), g(x + 1, y), g(x, y + 1), g(x + 1, y + 1)], (y * N + x) * 4);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
      for (const [q, w] of [["TEXTURE_MIN_FILTER", "NEAREST"], ["TEXTURE_MAG_FILTER", "NEAREST"], ["TEXTURE_WRAP_S", "REPEAT"], ["TEXTURE_WRAP_T", "REPEAT"]]) gl.texParameteri(gl.TEXTURE_2D, gl[q], gl[w]);
      U = {}; for (const q of ["r", "sun", "bulb", "brick", "k", "shift", "R", "set", "on", "power", "room"]) U[q] = gl.getUniformLocation(p, q);
    }
  }
  if (!U) canvas.remove();   // the plain charcoal background stays

  let w = 1, h = 1, k = 1, end = 1, small = false;
  const root = document.documentElement, cord = document.getElementById("cord");
  let room = root.classList.contains("lit") ? 1 : 0;
  let set = null, y = null, lit = false, on = 0, since = 0, turn = 0, spin = 0, lastY = scrollY, frame = 0;
  const FLICKER = [0, .75, .08, .55, .12, .9, .45, 1];   // how an old bulb comes on

  function size() {
    w = innerWidth; h = canvas.isConnected ? canvas.clientHeight || innerHeight : innerHeight; small = w <= 960; k = Math.min(devicePixelRatio || 1, 1.5);
    end = Math.max(1, document.getElementById("work").offsetTop - h * .55);
    if (U) { canvas.width = w * k; canvas.height = h * k; gl.viewport(0, 0, canvas.width, canvas.height); }
    wake();
  }
  let last = 0;
  function step(now) {
    const dt = Math.min(.2, Math.max(.008, (now - last) / 1000)); last = now;   // seconds since the last picture, so slow machines keep pace
    const goal = Math.min(1, Math.max(0, scrollY / end)), ease = still ? 1 : .14;
    set = set === null ? goal : set + (goal - set) * ease;
    y = y === null ? scrollY : y + (scrollY - y) * (still ? 1 : .35);
    if (!lit && set > .9) { lit = true; since = now; } else if (lit && set < .82) { lit = false; since = now; }
    const age = (now - since) / 1000;
    if (still) on = lit ? 1 : 0;
    else if (lit) { const f = age / .09, i = Math.floor(f); on = i >= 7 ? 1 : FLICKER[i] + (FLICKER[i + 1] - FLICKER[i]) * (f - i); }
    else on = Math.max(0, on - dt * 3.6);
    // the cord swings a little when the page moves
    const push = scrollY - lastY; lastY = scrollY;
    if (!still) { spin += Math.max(-60, Math.min(60, push)) * .012 - turn * .018; spin *= .965; turn = Math.max(-9, Math.min(9, turn + spin)); }
    cord.classList.toggle("past", scrollY > 260);
    lamp.style.transform = `rotate(${turn.toFixed(2)}deg)`; const want = root.classList.contains("lit") ? 1 : 0;
    room = still ? want : want > room ? Math.min(1, room + dt / .4) : Math.max(0, room - dt / .4);
    lamp.style.setProperty("--on", Math.max(on, room).toFixed(3));
    if (U) {
      const R = small ? w * .37 : Math.min(h * .33, w * .24), top = small ? h * .19 : h * .37, b = glass.getBoundingClientRect();
      gl.uniform2f(U.r, canvas.width, canvas.height); gl.uniform1f(U.k, k); gl.uniform1f(U.shift, (y * .22) % 5632);
      gl.uniform2f(U.brick, small ? 88 : 128, small ? 32 : 44);
      gl.uniform2f(U.sun, w * (small ? .74 : .75), top + (h + R * 1.05 - top) * set); gl.uniform1f(U.R, R); gl.uniform1f(U.set, set);
      gl.uniform2f(U.bulb, b.left + b.width / 2, b.top + b.height / 2); gl.uniform1f(U.on, Math.max(on, room)); gl.uniform1f(U.room, room * room * (3 - 2 * room));
      gl.uniform1f(U.power, (small ? 5.6 : 7.6) - (small ? 3.7 : 5.5) * Math.min(1, set / .26));   // strong at the opening, softer once text passes over it
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    const busy = want !== room || Math.abs(goal - set) > .0004 || Math.abs(scrollY - y) > .3 || (lit ? on < 1 : on > 0) || Math.abs(spin) > .004 || Math.abs(turn) > .05;
    frame = busy ? requestAnimationFrame(step) : 0;
  }
  function wake() { if (!frame) frame = requestAnimationFrame(step); }
  /* the cord: pull it (or tap, or press Enter) to switch the room light */
  function flip() {
    const lit = root.classList.toggle("lit");
    cord.setAttribute("aria-pressed", lit); cord.classList.add("used");
    document.querySelector('meta[name="theme-color"]').content = lit ? "#e6dfd2" : "#18191b";
    try { localStorage.setItem("room", lit ? "lit" : "dark"); } catch { /* private mode */ }
    spin += .5; wake();
  }
  cord.setAttribute("aria-pressed", !!room);
  let from = null, pulled = 0;
  cord.addEventListener("pointerdown", e => { from = e.clientY; pulled = 0; cord.setPointerCapture(e.pointerId); cord.classList.add("held"); });
  cord.addEventListener("pointermove", e => { if (from === null) return; pulled = Math.max(0, Math.min(64, e.clientY - from)); cord.style.setProperty("--pull", pulled + "px"); });
  const drop = ok => { if (from === null) return; from = null; cord.classList.remove("held"); cord.style.setProperty("--pull", "0px"); if (ok && pulled > 16) flip(); else if (ok && pulled < 5) tug(); };
  function tug() { cord.style.setProperty("--pull", "26px"); setTimeout(() => { cord.style.setProperty("--pull", "0px"); flip(); }, still ? 0 : 170); }
  cord.addEventListener("pointerup", () => drop(true)); cord.addEventListener("pointercancel", () => drop(false));
  cord.addEventListener("click", e => { if (e.detail === 0) tug(); });
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", size);
  new ResizeObserver(size).observe(document.querySelector("main"));   // late pictures and lists move the projects down
  size();
})();
