"use client";
import { useEffect, useRef } from "react";

// Portada (en Opal, el vídeo de la cueva): nubes claras a los lados, como las rocas,
// y un hueco arriba por el que entra luz y bajan rayos. Todo en un shader; sin WebGL
// queda el degradado del CSS. La versión de noche con velas está en el tag portada-noche-velas.
const FRAG = `
precision mediump float;
uniform vec2 R; uniform float T;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 6; i++) { v += a*n(p); p = p*2.07 + vec2(1.7, 9.2); a *= .5; } return v; }

// Densidad de las nubes: abiertas en el centro (como la boca de la cueva de Opal) y espesas a los lados y abajo.
float cloud(vec2 p, float asp){
  vec2 q = vec2(p.x * 1.1 + T * .008, p.y * 1.3 - T * .004);
  float d = fbm(q * 2.4) * .72 + fbm(q * 7.5 + vec2(T * .01, 3.)) * .28;
  float side = smoothstep(.16, .52, abs(p.x) / asp);         // lados
  float low = smoothstep(.45, .05, p.y) * smoothstep(.05, .35, abs(p.x) / asp);   // abajo, por los lados
  float hole = 1. - smoothstep(.1, .62, length(vec2(p.x * 1.6, (p.y - .62) * .75)));   // hueco alto en el centro
  float m = clamp(side * 1.05 + low * .6, 0., 1.) * (1. - hole * .9);
  return smoothstep(.4, .68, d * .7 + m * .55 - .1);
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

  // Nubes con relieve: se iluminan por el lado que mira a la luz (arriba, al centro)
  float d0 = cloud(p, asp);
  vec2 toL = normalize(src - p) * .03;
  float d1 = cloud(p + toL, asp);
  float shade = clamp(.55 + (d0 - d1) * 6., 0., 1.4);
  float lit = exp(-dl * 1.1);
  vec3 body = mix(vec3(.05, .06, .07), vec3(.82, .78, .7), clamp(shade * (.25 + lit * 1.2), 0., 1.));
  body += warm * pow(clamp(d0 - d1, 0., 1.) * 3., 2.) * lit * .8;           // bordes dorados
  body *= .85 + .3 * fbm(p * 18.);                                          // textura, como la roca
  col = mix(col, body, d0);
  col += light * (1. - d0 * .8);

  // Abajo se funde con el fondo de la web (#131F24)
  col = mix(col, vec3(.075, .12, .14), smoothstep(.32, .0, uv.y));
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
