/* The moving colour behind the opening: slow, folded light in teal, crimson, ember and saffron. */
(() => {
  const canvas = document.getElementById("field"), hero = canvas.parentElement;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return;   // the CSS gradient behind the canvas stays
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform vec2 r, m; uniform float t; uniform sampler2D z;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.-2.*f);            // corner values come from a small table, so every graphics chip agrees
      vec4 k = texture2D(z, (i + .5) / 64.); return mix(mix(k.r, k.g, f.x), mix(k.b, k.a, f.x), f.y); }
    float fbm(vec2 p){ float v = 0., a = .5; for(int i=0;i<4;i++){ v += a*n(p); p = mat2(.8,.6,-.6,.8)*p*2.02; a *= .5; } return v; }
    void main(){
      vec2 uv = gl_FragCoord.xy / r, p = uv * vec2(max(r.x / r.y, .8), 1.) * 1.35;
      p += (m - .5) * .22;
      vec2 q = vec2(fbm(p + t*.05), fbm(p + vec2(5.2, 1.3) - t*.04));
      vec2 w = vec2(fbm(p + 2.6*q + vec2(1.7, 9.2) + t*.06), fbm(p + 2.6*q + vec2(8.3, 2.8) - t*.05));
      float f = fbm(p + 2.4*w), wide = step(1., r.x / r.y), b = mix(uv.y, uv.x, wide) - .5;   // warmer towards the light
      vec3 c = mix(vec3(.012,.075,.095), vec3(.02,.36,.38), smoothstep(.25, .72, f));
      c = mix(c, vec3(.13,.09,.40), smoothstep(.42, .78, q.x) * .75);
      c = mix(c, vec3(.66,.05,.17), smoothstep(.40, .68, w.y + b*.16 + (1.-wide)*.09));
      c = mix(c, vec3(.96,.31,.13), smoothstep(.50, .78, w.x * .55 + f * .6 + b*.12 + (1.-wide)*.07));
      c = mix(c, vec3(1.,.70,.18), smoothstep(.60, .88, w.x * .62 + f * .62 + b*.10));
      c *= .62 + .75 * smoothstep(.2, .75, f);                                   // folds
      float side = mix(smoothstep(.3, 1.05, uv.y) * .85 + .1, smoothstep(.34, .95, uv.x), wide);
      c = mix(vec3(.018,.075,.09) + c * .26, c, side);                             // calm where the words are
      c = mix(vec3(.027,.098,.114), c, smoothstep(0., .36, uv.y));                 // melts into the page
      c += (h(gl_FragCoord.xy + fract(t)) - .5) * .045;                            // film grain
      gl_FragColor = vec4(c, 1.);
    }`));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
  {   // 64 × 64 random values; each cell also holds its right, upper and diagonal neighbours
    const N = 64, v = new Uint8Array(N * N), out = new Uint8Array(N * N * 4);
    let s = 20817;
    for (let k = 0; k < v.length; k++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; v[k] = s >>> 24; }
    const g = (x, y) => v[(y % N) * N + x % N];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out.set([g(x, y), g(x + 1, y), g(x, y + 1), g(x + 1, y + 1)], (y * N + x) * 4);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
    for (const [k, w] of [["TEXTURE_MIN_FILTER", "NEAREST"], ["TEXTURE_MAG_FILTER", "NEAREST"], ["TEXTURE_WRAP_S", "REPEAT"], ["TEXTURE_WRAP_T", "REPEAT"]]) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl[w]);
  }
  const U = k => gl.getUniformLocation(p, k), ur = U("r"), um = U("m"), ut = U("t");
  const at = { x: .5, y: .5, tx: .5, ty: .5 };
  let frame = 0, last = 0, clock = 14, visible = true;
  function draw() {
    at.x += (at.tx - at.x) * .04; at.y += (at.ty - at.y) * .04;
    gl.uniform2f(ur, canvas.width, canvas.height); gl.uniform2f(um, at.x, at.y); gl.uniform1f(ut, clock);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function size() {
    const k = Math.min(1, 900 / hero.offsetWidth);   // soft colour needs few pixels
    canvas.width = Math.max(2, hero.offsetWidth * k | 0); canvas.height = Math.max(2, hero.offsetHeight * k | 0);
    gl.viewport(0, 0, canvas.width, canvas.height); draw();
  }
  const loop = now => { frame = requestAnimationFrame(loop); if (now - last < 30) return; clock += Math.min(.1, (now - last) / 1000); last = now; draw(); };
  const run = () => { cancelAnimationFrame(frame); if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop); };
  hero.addEventListener("pointermove", e => { const b = hero.getBoundingClientRect(); at.tx = (e.clientX - b.left) / b.width; at.ty = 1 - (e.clientY - b.top) / b.height; }, { passive: true });
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener("visibilitychange", run);
  size(); run();
})();
