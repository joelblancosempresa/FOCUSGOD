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
