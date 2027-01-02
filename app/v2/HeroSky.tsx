"use client";
import { useEffect, useRef } from "react";

// Portada (en Opal, el vídeo de la cueva): nubes claras a los lados, como las rocas,
// y un hueco arriba por el que entra luz y bajan rayos. Todo en un shader; sin WebGL
// queda el degradado del CSS. La versión de noche con velas está en el tag portada-noche-velas.
const FRAG = `
precision highp float;
uniform vec2 R; uniform float T;

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
const mat2 M = mat2(1.6, 1.2, -1.2, 1.6);   // gira en cada octava: sin rejilla a la vista
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a*n(p); p = M*p + 3.1; a *= .5; } return v; }
// Bultos redondos: cada celda es una bola y se queda la más cercana. Sumando tamaños sale la coliflor de un cúmulo.
float ball(vec2 p){ vec2 i = floor(p), f = fract(p); float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), o = vec2(h(i + g), h(i + g + 41.3)); o = .5 + .28 * sin(T * .2 + 6.283 * o);   // cada bola se mece a su ritmo: la nube cambia de forma
    vec2 r = g + o - f; m += exp(-11. * dot(r, r)); }
  return 1. + log(m) / 11.; }   // suma suave: sin grietas entre bolas

// 1 en el iPhone, 0 en ordenador: allí las nubes van más grandes, más nítidas y más altas
float movil(){ return smoothstep(1., .65, R.x / R.y); }
// Dónde hay nube: los lados, más anchos cuanto más abajo, y un banco que cierra la portada por debajo.
float cover(vec2 p, float asp){
  float x = abs(p.x) / asp;
  float side = smoothstep(mix(.03, .165, smoothstep(.1, .6, p.y)), .64, x - .05 * smoothstep(1., .5, asp));   // en el móvil, algo menos: que no pisen el texto
  float bank = smoothstep(.34, .03, p.y - mix(x * .2, .1 + x * .42, movil()));
  return 1. - (1. - side) * (1. - bank);
}
// Altura de la nube en cada punto: la forma grande, los bultos y una pelusa fina que deshace el borde.
float cloud(vec2 p, float asp){
  float z = mix(1., 1.3, movil());
  vec2 q = vec2(p.x + T * .006, p.y * 1.2 - T * .003) * z;
  q += (vec2(fbm(q * 3. + T * .02), fbm(q * 3. + 5.2 - T * .016)) - .47) * .15;
  float b = ball(q * 3.6) * .62 + ball(q * 8. + 3.7 + vec2(T * .016, -T * .018)) * .27 + ball(q * 18. + 8.1 + vec2(T * .035, -T * .04)) * .1;
  return b + (fbm(q * 9. + vec2(T * .025, -T * .035)) - .47) * .3 + cover(p, asp) * 1.2 - 1.3;
}

void main(){
  vec2 uv = gl_FragCoord.xy / R;            // 0 abajo, 1 arriba
  float asp = R.x / R.y;
  vec2 p = vec2((uv.x - .5) * asp, uv.y);
  vec3 gold = vec3(1., .78, .35), warm = vec3(1., .88, .62);

  // El cielo del hueco: luz cálida arriba que se apaga hacia abajo
  vec2 src = vec2(0., 1.15);
  float dl = length(p - src);
  vec3 col = mix(vec3(.03, .05, .06), vec3(.36, .3, .2), exp(-dl * 1.6));
  col += warm * exp(-dl * 3.2) * .55;

  // Estrellas muy finas en el hueco. Cada una con su ritmo y su momento: unas se apagan
  // mientras otras se encienden, nunca todas a la vez.
  vec2 g = gl_FragCoord.xy / 3.; vec2 gi = floor(g); float s = h(gi);
  if (s > .988) {
    float sp = .3 + h(gi + 3.1) * 1.4, ph = h(gi + 7.7) * 100.;
    float tw = smoothstep(.25, .85, n(vec2(T * sp + ph, ph)));
    col += vec3(1.) * smoothstep(.5, 0., length(fract(g) - .5)) * tw * .7 * smoothstep(.3, .8, uv.y);
  }

  // Rayos de luz que bajan desde arriba
  vec2 q = p - src;
  float ang = atan(q.x, -q.y) + sin(T * .23) * .06 + sin(T * .11 + 1.3) * .04;   // los rayos se mecen
  float rays = pow(n(vec2(ang * 9. + T * .12, T * .22)), 2.5) + .6 * pow(n(vec2(ang * 23. - T * .09, T * .15 + 7.)), 3.);
  float fall = smoothstep(1.35, .1, dl) * smoothstep(.9, .0, abs(ang));
  vec3 light = gold * rays * fall * .75;

  // Nubes con volumen: se compara la altura con la de un poco más cerca de la luz (cerca: los bultos; lejos: la masa)
  float c = cloud(p, asp), d = smoothstep(mix(-.06, -.02, movil()), mix(.42, .26, movil()), c);
  if (d > .002) {
    vec2 toL = normalize(src - p);
    float relieve = (1. + .45 * movil()) * ((c - cloud(p + toL * .014, asp)) * 1.35 + (c - cloud(p + toL * .05, asp)) * .95);
    float lit = exp(-dl * 1.05);
    float k = (.48 + relieve) * (.42 + lit * 1.25) + (1. - d) * lit * .2;
    k = clamp(k * mix(1., .74, movil()), 0., 1.); k = k * (1.12 - .22 * k);   // que lo más claro no se queme
    // De la sombra a la luz en cuatro colores, sin saltos: azul noche, tierra, oro y crema
    vec3 body = mix(vec3(.10, .135, .155), vec3(.36, .31, .25), smoothstep(0., .36, k));
    body = mix(body, vec3(.76, .65, .47), smoothstep(.2, .68, k));
    body = mix(body, vec3(1., .95, .85), smoothstep(.5, 1., k));
    col = mix(col, body, d);
  }
  col += light * (1. - d * .75);

  // Abajo se funde muy despacio con el fondo de la web (#131F24). El grano evita que el degradado haga franjas.
  float fin = 1. - smoothstep(0., .42, uv.y);
  col = mix(col, vec3(.075, .12, .14), fin * fin);
  col += (h(gl_FragCoord.xy) - .5) / 128.;
  gl_FragColor = vec4(col, 1.);
}`;

export default function HeroSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "R"), uT = gl.getUniformLocation(pr, "T");

    // ponytail: a media resolución para que vaya fluido en el móvil; las nubes son suaves y no se nota.
    const size = () => { const k = Math.min(devicePixelRatio, 2) * (innerWidth < 700 ? 0.75 : 0.5); cv.width = cv.clientWidth * k; cv.height = cv.clientHeight * k; gl.viewport(0, 0, cv.width, cv.height); };
    size(); addEventListener("resize", size);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, on = true; const t0 = performance.now();
    let par = false;   // uno de cada dos fotogramas: las nubes van despacio y gasta la mitad
    const draw = () => {
      if (on && !still) raf = requestAnimationFrame(draw);
      if ((par = !par) === false && !still) return;
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, still ? 20 : (performance.now() - t0) / 1000 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) { par = false; draw(); } });
    io.observe(cv); draw();
    cv.classList.add("is-on");
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="fg2-sky" aria-hidden="true" />;
}
