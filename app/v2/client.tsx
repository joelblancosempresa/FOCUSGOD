"use client";
import { useEffect, useRef, useState } from "react";
import { CTA_HREF, CTA_PROPS, WHATSAPP_URL } from "@/lib/cta";

/* eslint-disable @typescript-eslint/no-explicit-any */

const LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/download", label: "La app" },
  { href: "/ciencia", label: "La ciencia" },
  { href: "/about", label: "Nosotros" },
  { href: "/soporte", label: "Soporte" },
];

const MENU: { h: string; l: { t: string; href: string; img?: string; tag?: string }[] }[] = [
  { h: "Conoce FocusGod", l: [
    { t: "La app", href: "/download", img: "/ilus/bloqueo-orar-v3.jpg", tag: "Gratis" },
    { t: "Blog", href: "/blog", img: "/ilus/bloqueo-biblia-v4.jpg" },
    { t: "La ciencia", href: "/ciencia", img: "/ilus/bloqueo-estudio-v2.jpg" },
    { t: "Nosotros", href: "/about", img: "/ilus/onb-joel.jpg" },
    { t: "Comunidad de WhatsApp", href: WHATSAPP_URL },
  ] },
  { h: "Cómo funciona", l: [
    { t: "Tu vela", href: "/#vela" },
    { t: "Bloqueos", href: "/#bloqueos" },
    { t: "Primero, Dios", href: "/#primero-dios" },
  ] },
  { h: "Ayuda", l: [
    { t: "Soporte", href: "/soporte" },
    { t: "Privacidad", href: "/privacidad" },
    { t: "Términos", href: "/terminos" },
  ] },
];

export function Nav({ home }: { home: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden"; addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <>
      <header className="fg2-nav">
        <div className="fg2-nav__bar">
          <a href={home} className="fg2-logo" aria-label="FocusGod">
            <img src="/logo-vela.png" alt="" />
            FocusGod
          </a>
          <nav className="fg2-nav__links">
            {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="fg2-nav__right">
            <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--sm">Descargar</a>
            <button className="fg2-burger" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fg2-menu" onClick={() => setOpen(false)}>
          <div className="fg2-menu__panel" onClick={(e) => { if (!(e.target as HTMLElement).closest("a")) e.stopPropagation(); }}>
            {MENU.map((g) => (
              <section key={g.h}>
                <h4>{g.h}</h4>
                {g.l.map((l) => (
                  <a key={l.t} href={l.href} className={l.img ? "has-img" : undefined} {...(l.href.startsWith("http") ? CTA_PROPS : {})}>
                    {l.img && <img src={l.img} alt="" />}{l.t}{l.tag && <em>{l.tag}</em>}
                  </a>
                ))}
              </section>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// Carga un script una sola vez; quien llegue después espera a la misma carga.
const loading: Record<string, Promise<void>> = {};
function load(src: string) {
  return (loading[src] ??= new Promise<void>((res, rej) => {
    const s = document.createElement("script");
    s.src = src; s.onload = () => res(); s.onerror = rej;
    document.head.appendChild(s);
  }));
}

// Las llamas de la app (FGLlama en FGSkins.swift): el degradado de la llama, de dentro hacia fuera.
export const LLAMAS: Record<string, string[] | null> = {
  dorada: null,
  roja: ["FFF1CC", "FFC06A", "FF5A2B", "A8120A"],
  morada: ["FBF4FF", "D9B8FF", "9A5CE8", "4B1FC2"],
  azul: ["F4FBFF", "BDE6FF", "5BB5F2", "1557C0"],
  verde: ["FBFFEA", "DDF6A8", "7FD05C", "268544"],
  blanca: ["FFFFFF", "FFF8DC", "FFD966", "F0A91E"],
};

// Copia del Lottie con la llama repintada; solo las capas de la llama, como hace la app (FGLottie.pintarLlama).
function tint(data: any, llama?: string) {
  const hexes = llama && LLAMAS[llama];
  if (!hexes) return data;
  const d = JSON.parse(JSON.stringify(data));
  const stops = hexes.flatMap((h, i) => [i / (hexes.length - 1), ...[0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16) / 255)]);
  const walk = (o: any) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== "object") return;
    if (o.ty === "gf" && o.g) { const k = o.g.k.k; o.g.k.k = [...stops, ...k.slice(o.g.p * 4)]; o.g.p = hexes.length; }
    Object.values(o).forEach(walk);
  };
  // Lottie, al cargar, copia las capas del precomp dentro de la capa que lo usa: se buscan en todo el árbol.
  const find = (o: any) => {
    if (Array.isArray(o)) return o.forEach(find);
    if (!o || typeof o !== "object") return;
    if (/^Shape Layer 14[89]$/.test(o.nm) && o.shapes) walk(o.shapes);
    else Object.values(o).forEach(find);
  };
  find(d);
  return d;
}

// Velas de colores desenfocadas a los lados, como el banner del App Store.
const SIDES = ["morada", "roja", "azul", "verde"];

// Una vela animada suelta. Solo se mueve mientras está en pantalla.
export function Candle({ className, llama }: { className?: string; llama?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let a: any; let dead = false; let io: IntersectionObserver | undefined;
    (async () => {
      await load("https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js");
      await load("/v2/vela.js");
      const w = window as any;
      if (dead || !ref.current || !w.lottie || !w.VELA) return;
      a = w.lottie.loadAnimation({ container: ref.current, renderer: "svg", loop: true, autoplay: false, animationData: tint(w.VELA, llama) });
      a.goToAndStop(Math.floor(Math.random() * 90), true);
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause()));
      io.observe(ref.current);
    })();
    return () => { dead = true; io?.disconnect(); a?.destroy(); };
  }, [llama]);
  return <div className={className} ref={ref} />;
}

export function HeroCandles() {
  const main = useRef<HTMLDivElement>(null);
  const sides = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    let anims: any[] = [];
    let dead = false;
    (async () => {
      await load("https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js");
      await load("/v2/vela.js");
      const w = window as any;
      if (dead || !w.lottie || !w.VELA) return;
      const mk = (el: HTMLElement | null, data: any, delay: number) => {
        if (!el) return;
        const a = w.lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: false, animationData: data });
        a.addEventListener("DOMLoaded", () => { a.goToAndPlay(delay, true); });
        anims.push(a);
      };
      mk(main.current, w.VELA, 0);
      SIDES.forEach((c, i) => mk(sides.current[i], tint(w.VELA, c), 60 + i * 37));
    })();
    return () => { dead = true; anims.forEach((a) => a.destroy()); anims = []; };
  }, []);
  return (
    <div className="fg2-candles" aria-hidden="true">
      {SIDES.map((c, i) => (
        <div key={c} className={`c-side c-side--${i}`} ref={(el) => { sides.current[i] = el; }} />
      ))}
      <div className="c-main" ref={main} />
    </div>
  );
}

// Sección fija: las cifras cambian según cuánto has bajado dentro de ella.
export function Saved({ items }: { items: { big: string; small: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, -r.top / (r.height - innerHeight)));
      setI(Math.floor(p * items.length));
    };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [items.length]);
  return (
    <section className="fg2-saved" ref={ref}>
      <div className="fg2-saved__sticky">
        <h2 className="fg2-h2">Una hora menos de móvil<br />al día es…</h2>
        <div className="fg2-saved__nums">
          {items.map((it, k) => (
            <div key={k} className={`fg2-saved__num${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
              <span className="fg2-saved__big">{it.big}</span>
              <span className="fg2-saved__small">{it.small}</span>
            </div>
          ))}
        </div>
        <p className="fg2-saved__note">*Cálculo: una hora al día durante 60 años son 21.900 horas, unos 2,5 años.</p>
      </div>
    </section>
  );
}

// Hace aparecer suavemente los bloques .fg2-rise al entrar en pantalla.
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".fg2-rise").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

// Contador de abajo (en Opal, "hours saved with Opal"). Cada dígito rueda como en un marcador.
// ponytail: la cifra es inventada para ver cómo queda; cambia BASE y POR_SEG cuando tengamos el dato real.
const BASE = 1284000;            // horas el día T0
const T0 = Date.UTC(2027, 0, 1);
const POR_SEG = 0.8;             // horas que se suman cada segundo
export function HoursCounter() {
  const calc = () => Math.floor(BASE + Math.max(0, Date.now() - T0) / 1000 * POR_SEG);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => { setN(calc()); const t = setInterval(() => setN(calc()), 1200); return () => clearInterval(t); }, []);
  const txt = String(n ?? BASE).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (
    <div className="fg2-pill fg2-hours">
      <b aria-label={txt}>
        {txt.split("").map((c, i) => /\d/.test(c)
          ? <i key={i} aria-hidden="true"><u style={{ transform: `translateY(-${+c}em)` }}>{"0123456789".split("").map((d) => <span key={d}>{d}</span>)}</u></i>
          : <span key={i} aria-hidden="true">{c}</span>)}
      </b>
      horas dedicadas a Dios con FocusGod
    </div>
  );
}

// Vídeo «un día con Dios»: cinco planos de 2,6 s (public/v2/dia-con-dios.mp4). El aro, el número (siempre hasta 100: al máximo en todo) y la palabra van con el reloj del vídeo.
const PLANO = 2.6;
const DIA: { palabra: string; d: string; x?: string; relleno?: boolean }[] = [  // x: qué parte del plano se ve en el móvil, que recorta los lados
  { palabra: "Ora", x: "10%", relleno: true, d: "M238.15,177.18l-35.53-35.53L166.45,22.3A25.75,25.75,0,0,0,128,8,25.75,25.75,0,0,0,89.55,22.3L53.38,141.65,17.85,177.18a20,20,0,0,0,0,28.28l32.69,32.69a20,20,0,0,0,28.28,0l48.29-48.28c.31-.31.6-.62.89-.94.29.32.58.63.89.94l48.29,48.28a20,20,0,0,0,28.28,0l32.69-32.69A20,20,0,0,0,238.15,177.18ZM64.68,218.35l-27-27,11-11,27,27ZM116,158.75a19.85,19.85,0,0,1-5.86,14.14L92.68,190.35l-27-27,6.83-6.83a11.94,11.94,0,0,0,3-5l37-122.23a1.78,1.78,0,0,1,3.48.52Zm47.5,31.78-17.64-17.64A19.85,19.85,0,0,1,140,158.75v-129a1.78,1.78,0,0,1,3.48-.52l37,122.23a11.94,11.94,0,0,0,3,5l7.6,7.6Zm27.82,27.82-10.85-10.84,27.63-26.44,10.25,10.25Z" },  // manos orando: Phosphor Icons (MIT)
  { palabra: "Lee", d: "M12 6.500C10 4.800 7 4.300 3 4.500v14c4-.2 7 .3 9 2 2-1.700 5-2.200 9-2v-14c-4-.2-7 .3-9 2Zm0 0v14" },
  { palabra: "Iglesia", d: "M12 1.500v6M9.800 3.500h4.400M12 7.500l6 5v9H6v-9l6-5Zm-2 14v-4a2 2 0 0 1 4 0v4" },
  { palabra: "Estudia", x: "18%", d: "M4 20.500l1-4.500L16.500 4.500a2.100 2.100 0 0 1 3 3L8 19l-4 1.500ZM14.500 6.500l3 3" },
  { palabra: "Descansa", d: "M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9ZM12 1.500v2.500M12 20v2.500M1.500 12H4M20 12h2.500M4.600 4.600l1.700 1.700M17.700 17.700l1.700 1.700M4.600 19.400l1.700-1.700M17.700 6.300l1.700-1.700" },
];
export function DiaConDios() {
  const video = useRef<HTMLVideoElement>(null);
  const aro = useRef<SVGPathElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const v = video.current!; let raf = 0;
    const pinta = () => {
      const k = Math.min(DIA.length - 1, Math.floor(v.currentTime / PLANO));
      const p = Math.min(1, (v.currentTime - k * PLANO) / (PLANO * 0.8));
      const e = 1 - (1 - p) ** 3;
      setI(k);
      v.style.objectPosition = `${DIA[k].x ?? "50%"} 50%`;
      num.current!.textContent = String(Math.round(100 * e));
      aro.current!.style.strokeDashoffset = String(100 - 100 * e);
    };
    const bucle = () => { pinta(); raf = requestAnimationFrame(bucle); };
    // Con «reducir movimiento» se queda en una imagen fija.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { num.current!.textContent = "100"; aro.current!.style.strokeDashoffset = "0"; return; }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) { v.play().catch(() => {}); bucle(); } else v.pause();
    }, { rootMargin: "100px" });
    io.observe(v);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  // Recorrido desde arriba en el centro, hacia la derecha, como el aro de Opal.
  const d = "M100 3h48.500a48.500 47 0 0 1 0 94h-97a48.500 47 0 0 1 0-94h48.500";
  return (
    <div className="fg2-dia" role="img" aria-label="Personas orando, leyendo la Biblia, yendo a la iglesia, estudiando y descansando">
      <video ref={video} src="/v2/dia-con-dios.mp4" poster="/v2/dia-con-dios.jpg" muted loop playsInline preload="none" />
      <div className="fg2-dia__ui" aria-hidden="true">
        <div className="fg2-dia__ring">
          <svg viewBox="0 0 200 100"><path className="r0" d={d} /><path className="r1" d={d} pathLength={100} ref={aro} /></svg>
          <div className="fg2-dia__num"><svg key={i} viewBox={DIA[i].relleno ? "0 0 256 256" : "0 0 24 24"} className={DIA[i].relleno ? "relleno" : undefined}><path d={DIA[i].d} /></svg><span ref={num}>0</span></div>
        </div>
        <p key={i} className="fg2-dia__word">{DIA[i].palabra}</p>
      </div>
    </div>
  );
}

// Vídeo de fondo de una tarjeta: solo corre mientras se ve; con «reducir movimiento» se queda la foto.
export function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={video} className="fg2-clip" src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />;
}

// Soporte: buscador y preguntas. Si no aparece, se le pregunta a Joel con lo que ya has escrito.
const llano = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export function Ayuda({ faqs, email }: { faqs: { q: string; a: string }[]; email: string }) {
  const [q, setQ] = useState("");
  const [todas, setTodas] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "/" && document.activeElement !== input.current) { e.preventDefault(); input.current?.focus(); } };
    addEventListener("keydown", on); return () => removeEventListener("keydown", on);
  }, []);
  // Palabras de 4 letras o más, sin la terminación: «bloquean» también encuentra «bloqueo».
  const palabras = llano(q).split(/[^a-z0-9]+/).filter((w) => w.length > 3).map((w) => w.slice(0, 6));
  const buscando = palabras.length > 0;
  const puntos = (f: { q: string; a: string }) => palabras.filter((w) => llano(f.q + " " + f.a).includes(w)).length;
  const lista = buscando ? faqs.filter(puntos).sort((a, b) => puntos(b) - puntos(a)).slice(0, 5) : todas ? faqs : faqs.slice(0, 4);
  return (
    <div className="fg2-help__list">
      <label className="fg2-help__search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cuéntanos qué te pasa" aria-label="Cuéntanos qué te pasa" enterKeyHint="search" />
        <kbd aria-hidden="true">/</kbd>
      </label>
      {lista.map((f) => (
        <details key={f.q}>
          <summary><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v12h-8l-4 3.500V17H4V5Z" /></svg>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      {buscando && <a className="fg2-help__ask" href={`mailto:${email}?subject=${encodeURIComponent("Ayuda con FocusGod")}&body=${encodeURIComponent(q)}`}>{lista.length ? "¿No es esto? Pregúntale a Joel" : "No lo encuentro. Pregúntale a Joel"}</a>}
      {!buscando && !todas && <button className="fg2-help__all" onClick={() => setTodas(true)}>Ver todas las preguntas</button>}
    </div>
  );
}
