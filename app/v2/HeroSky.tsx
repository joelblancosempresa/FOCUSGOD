"use client";
import { useEffect, useRef } from "react";

// Cielo de noche de la portada (en Opal, el vídeo de la cueva): nubes que pasan,
// estrellas que brillan, alguna estrella fugaz y rayos de luz del color de la vela
// saliendo desde abajo, donde están las velas. Todo en un shader; sin WebGL queda
// el degradado del CSS.
const FRAG = `
precision mediump float;
uniform vec2 R; uniform float T;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 6; i++) { v += a*n(p); p = p*2.03 + vec2(1.7, 9.2); a *= .5; } return v; }

void main(){
  vec2 uv = gl_FragCoord.xy / R;            // 0 abajo, 1 arriba
  float asp = R.x / R.y;
  vec2 p = vec2((uv.x - .5) * asp, uv.y);
  vec3 gold = vec3(1., .75, .0), amber = vec3(1., .5, .0);

  // Cielo: casi negro arriba, el azul de la app en medio, cálido abajo (la luz de las velas)
  vec3 col = mix(vec3(.075, .12, .14), vec3(.0, .0, .01), smoothstep(.15, 1., uv.y));
  float glow = exp(-length(vec2(p.x * .8, uv.y + .05)) * 2.6);
  col += amber * glow * .45;

  // Estrellas que titilan (solo arriba, donde el cielo está limpio)
  vec2 g = gl_FragCoord.xy / 3.2; vec2 gi = floor(g);
  float s = h(gi);
  if (s > .985) { float tw = .55 + .45 * sin(T * (1.5 + s * 4.) + s * 60.);
    float d = length(fract(g) - .5); col += vec3(.9, .95, 1.) * smoothstep(.5, .0, d) * tw * smoothstep(.35, .8, uv.y); }

  // Rayos de luz desde las velas, abriéndose hacia arriba
  vec2 q = p - vec2(0., -.12);
  float ang = atan(q.x, q.y);
  float rays = pow(n(vec2(ang * 7. + T * .05, T * .08)), 3.) + .5 * pow(n(vec2(ang * 17. - T * .04, 3.)), 4.);
  float fall = smoothstep(1.25, .0, length(q)) * smoothstep(1.3, .2, abs(ang));
  vec3 light = gold * rays * fall * .45 * smoothstep(.95, .1, uv.y);

  // Nubes: bancos anchos que pasan despacio. La luz viene de abajo (las velas): se compara la densidad
  // con la de un poco más abajo y lo que queda de cara a la luz se ilumina, como un borde dorado.
  float band = smoothstep(.08, .4, uv.y) * smoothstep(1.02, .6, uv.y);
  vec2 cp = vec2(p.x * .55 + T * .01, uv.y * 1.6);
  float d0 = fbm(cp * 2.2) * .75 + fbm(cp * 5.3 + vec2(T * .015, 2.)) * .35;
  float d1 = fbm((cp + vec2(0., -.035)) * 2.2) * .75 + fbm((cp + vec2(0., -.035)) * 5.3 + vec2(T * .015, 2.)) * .35;
  float dens = smoothstep(.44, .6, d0) * band;
  float rim = clamp((d0 - d1) * 9., 0., 1.);
  float lit = exp(-length(vec2(p.x * 1.1, uv.y)) * 2.4);
  vec3 cloud = mix(vec3(.07, .09, .11), vec3(.2, .23, .27), smoothstep(.45, .8, d0));   // cuerpo oscuro
  cloud += mix(vec3(.35, .42, .5), vec3(1., .66, .25), smoothstep(.0, .6, lit)) * rim * (.6 + lit * 1.6);
  col = mix(col, cloud, dens * .9);
  col += light * (1. - dens * .55);                                    // los rayos pasan entre las nubes

  // Estrellas fugaces: una cada pocos segundos, en la parte de arriba
  for (int i = 0; i < 2; i++) {
    float per = 5.5 + float(i) * 3.1, k = floor((T + float(i) * 2.3) / per), t = fract((T + float(i) * 2.3) / per);
    vec2 a = vec2((h(vec2(k, float(i))) - .2) * asp, .65 + .3 * h(vec2(float(i), k)));
    vec2 dir = normalize(vec2(-1., -.45));
    vec2 head = a + dir * t * 1.6;
    vec2 d = p - head; float along = dot(d, -dir); float across = abs(d.x * dir.y - d.y * dir.x);
    float tail = smoothstep(.28, 0., along) * step(0., along) * smoothstep(.004, 0., across);
    col += vec3(1., .95, .85) * tail * smoothstep(.0, .1, t) * smoothstep(.45, .25, t) * 1.4;
  }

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
    const size = () => { const k = Math.min(devicePixelRatio, 2) * 0.5; cv.width = cv.clientWidth * k; cv.height = cv.clientHeight * k; gl.viewport(0, 0, cv.width, cv.height); };
    size(); addEventListener("resize", size);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, on = true; const t0 = performance.now();
    const draw = () => {
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, still ? 20 : (performance.now() - t0) / 1000 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (on && !still) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) draw(); });
    io.observe(cv); draw();
    cv.classList.add("is-on");
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="fg2-sky" aria-hidden="true" />;
}
