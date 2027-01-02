/* eslint-disable @next/next/no-img-element */
// Versión 2 de la home: misma estructura que opalapp.com, con el estilo de las capturas del
// App Store. Vive en /v2 para compararla con la actual; no la indexa Google.
// Los bloques en negro (.fg2-tbd) son huecos sin contenido real todavía (testimonios, cifras).
import "./v2.css";
import { CTA_HREF, CTA_PROPS } from "@/lib/cta";
import { BLOG_IMAGES } from "@/lib/blog-images";
import { Candle, DiaConDios, HeroCandles, HoursCounter, Nav, Reveal, Saved } from "./client";
import { ChooseAppsPhone, BibleScanPhone } from "@/components/PhoneScreens";
import HeroSky from "./HeroSky";
import { Foot } from "./Shell";

const Apple = () => (
  <svg width="13" height="15" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true"><path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM11.6 3c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" /></svg>
);
const Chev = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
);

// Como la fila de premio y nota de Opal. No es un premio: dice dónde está la app. La nota es la real del App Store de España (ene 2027).
const Laurel = ({ flip = false }: { flip?: boolean }) => (
  <svg width="22" height="52" viewBox="0 0 22 52" fill="currentColor" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    {[[17, 5, 35], [11, 11, 15], [7, 19, 0], [6, 28, -18], [9, 37, -38], [15, 45, -60]].map(([x, y, r]) => (
      <g key={y} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse cx="-2.6" cy="0" rx="2" ry="4.6" transform="rotate(-28)" /><ellipse cx="2.8" cy="1.5" rx="1.7" ry="4" transform="rotate(32)" /></g>
    ))}
  </svg>
);
const Proof = () => (
  <>
    <div className="fg2-proof">
      <div className="fg2-proof__award"><Laurel /><p><Apple /><b>Disponible en el App Store</b><span>desde 2026</span></p><Laurel flip /></div>
      <div className="fg2-proof__rate" role="img" aria-label="5,0 de 5 estrellas en el App Store">
        <p><b>5,0</b><span>★★★★★</span></p><small>En el App Store</small>
      </div>
    </div>
    <a href="#vela" className="fg2-proof__link">Mira cómo funciona <Chev /></a>
  </>
);

// El contador de horas y STATS son inventados. Joel los quiere a la vista para probar el diseño; con false se ocultan.
const CIFRAS_DE_EJEMPLO = true;

// ponytail: cifras de ejemplo para ver el diseño. Cambiarlas por una encuesta real y quitar entonces la nota de debajo.
const STATS = [["94%", "Ora más a menudo"], ["91%", "Se distrae menos"], ["89%", "Se siente más cerca de Dios"]];

// Reales: las mismas diez de la app (S32Loading en Phase5_Commitment.swift), de gente que la probó antes de publicarla.
const RESENAS = [
  ["Lo primero que hacía al despertar era abrir Instagram. Ahora lo primero es hablar con Dios, y mis mañanas son otras.", "Noemí"],
  ["Siempre decía que iba a orar y nunca lo hacía. Ahora no me queda otra que cerrar los ojos y hacerlo de verdad, y me he dado cuenta de cuánto lo necesitaba.", "Loida"],
  ["Mi Biblia de papel llevaba meses en la estantería. Ahora la abro cada mañana y es otra vez parte de mi día.", "Javier"],
  ["Nunca había conseguido ser constante con Dios más de una semana. Llevo un mes seguido y por primera vez siento que no es un esfuerzo, es un hábito.", "Esther"],
  ["Llevaba años cayendo en lo mismo y siempre volvía a empezar. Por primera vez tengo algo que me frena en el momento en que más lo necesito.", "Alba"],
  ["Los domingos me quedaba en la cama con el móvil y llegaba tarde al culto. Ahora llego antes y llego presente.", "Miriam"],
  ["La empecé a usar con los chicos de mi grupo de jóvenes y ahora nos animamos entre nosotros a no romper la racha. Nos ha unido más de lo que esperaba.", "Efraín"],
  ["Llevaba años sin abrir la Biblia. Ahora leo un capítulo cada día antes de entrar en mis apps.", "Arturo"],
  ["Antes me dormía con el móvil en la mano. Ahora por la noche se bloquea solo y acabo el día con Dios.", "Jan"],
  ["Sentía a Dios lejos y no sabía por dónde empezar. Ahora lo busco cada mañana, aunque sea un rato.", "Judit"],
];

const SAVED = [
  { big: "1 hora", small: "al día con Dios" },
  { big: "15 días", small: "cada año" },
  { big: "2,5 años", small: "de tu vida para Él" },
];

const PARTS = [
  { t: "Oración", d: "Tus apps se abren al terminar tu oración del día.", src: "/v2/parte-oracion.jpg" },
  { t: "Biblia", d: "Lee en la app o haz una foto a tu Biblia de papel.", src: "/v2/parte-biblia.jpg" },
  { t: "Iglesia", d: "Tus apps se bloquean mientras estás en la iglesia.", src: "/v2/parte-iglesia.jpg" },
  { t: "Noche", d: "Sin pantalla desde la hora que elijas hasta que amanece.", src: "/v2/parte-noche.jpg" },
];

const STUDIES = [
  { logo: "/logos/harvard.png", frase: "Orar a diario de joven se asocia a ser más feliz de adulto", url: "https://www.hsph.harvard.edu/news/press-releases/religious-upbringing-adult-health/" },
  { logo: "/logos/abs.png", frase: "Los jóvenes que leen la Biblia tienen la mitad de ansiedad", url: "https://www.baptistpress.com/resource-library/news/gen-z-most-fearful-anxious-but-scripture-halves-anxiety-study-shows/" },
  { logo: "/logos/penn.png", frase: "Menos redes sociales, menos soledad y menos depresión", url: "https://techcrunch.com/2018/11/09/limiting-social-media-use-reduced-loneliness-and-depression-in-new-experiment" },
  { logo: "/logos/texas.png", frase: "Solo con tener el móvil cerca ya te concentras peor", url: "https://www.journals.uchicago.edu/doi/10.1086/691462" },
];

const POSTS = [
  { slug: "como-orar-cuando-no-sabes-que-decir", title: "Cómo orar cuando no sabes qué decir" },
  { slug: "instagram-disenado-para-robarte-la-atencion", title: "Instagram fue diseñado para robarte la atención" },
  { slug: "pantalla-antes-de-dormir-fe", title: "Pantalla antes de dormir: el enemigo silencioso de tu fe" },
];

// Velas que flotan alrededor del título: centro (x, y), llama, su luz, giro, vaivén y duración.
const FLOATS = [
  ["36%", "24%", "roja", "#FF5A2B", "-10deg", "10px", "13s"],
  ["84%", "27%", "morada", "#9A5CE8", "14deg", "-12px", "16s"],
  ["9%", "40%", "azul", "#5BB5F2", "20deg", "6px", "15s"],
  ["91%", "74%", "verde", "#7FD05C", "-16deg", "-6px", "14s"],
  ["20%", "81%", "dorada", "#FFB23E", "-8deg", "12px", "17s"],
  ["64%", "86%", "blanca", "#FFE9A8", "9deg", "-10px", "12s"],
];

const GEMS = ["dorada", "roja", "morada", "azul", "verde", "blanca"];

function Film({ id, label, title, text, children, video = false }: { video?: boolean; id: string; label: string; title: React.ReactNode; text: string; children: React.ReactNode }) {
  return (
    <section id={id} className="fg2-film fg2-wrap">
      <div className="fg2-rise">
        <div className={`fg2-film__screen${video ? " fg2-film__screen--video" : ""}`}>{children}</div>
        <div className="fg2-film__text">
          <p className="fg2-label">{label}</p>
          <h2 className="fg2-h2">{title}</h2>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

export default function Home({ dark = false, app = false }: { dark?: boolean; app?: boolean }) {
  const people = [
    <div key="joel" className="fg2-person">
      <img src="/ilus/onb-joel.jpg" alt="Joel Blanco" />
      <div className="fg2-person__cap"><b>Joel Blanco</b><span>Creador de FocusGod</span></div>
    </div>,
    ...Array.from({ length: 7 }, (_, i) => <div key={i} className="fg2-person fg2-tbd">Testimonio</div>),
  ];
  const reviews = RESENAS.map(([texto, quien]) => (
    <figure key={quien} className="fg2-review">
      <blockquote>“{texto}”</blockquote>
      <figcaption><span role="img" aria-label="5 estrellas">★★★★★</span>{quien}</figcaption>
    </figure>
  ));

  return (
    <div className={`fg2${dark ? " fg2--dark" : ""}${app ? " fg2--app" : ""}`}>
      <Nav home={app ? "/" : dark ? "/v3" : "/v2"} />
      <Reveal />

      {/* 1 · Hero */}
      <section className="fg2-hero">
        {app && <HeroSky />}
        <div className="fg2-hero__glow" />
        {!app && <HeroCandles />}
        <div className="fg2-hero__content">
          <h1 className="fg2-h1">Pon a Dios <b>primero.</b><br /><b>Cada día.</b></h1>
          <p className="fg2-hero__sub">FocusGod te ayuda a buscar a Dios cada día y a crecer en tu relación con Él. El móvil puede esperar.</p>
          <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--lg fg2-hero__cta">Prueba FocusGod<i aria-hidden="true" /><i aria-hidden="true" /></a>
          <div className="fg2-platforms">
            <span><Apple /> iPhone</span>
            <span className="is-soon">Android, muy pronto</span>
          </div>
          {app && <Proof />}
        </div>
      </section>

      {/* 2 · Tiempo recuperado */}
      <Saved items={SAVED} />

      {/* 3 · La vela: vídeo de gente real (Coverr, uso comercial libre) con el tiempo dibujado encima */}
      <Film video
        id="vela"
        label="Tu vela"
        title={<>Tu <b>vela crece</b> cada vez<br />que buscas a <b>Dios.</b></>}
        text="Cada vez que oras, lees la Biblia o vas a la iglesia, tu vela suma luz y sube de nivel."
      ><DiaConDios /></Film>

      {/* 4 · Bloqueos */}
      <section id="bloqueos" className="fg2-film fg2-wrap">
        <div className="fg2-rise">
          <div className="fg2-rules">
            <p className="fg2-label">Bloqueos</p>
            <p className="fg2-rules__time"><span className="t1">6:59</span><span className="t2">7:00</span></p>
            <p className="fg2-rules__msg"><span className="t1"><b>Tus apps</b> se cierran a las 7:00.</span><span className="t2"><b>Bloqueado</b> hasta que ores.</span></p>
            <div className="fg2-paso fg2-paso--rules"><ChooseAppsPhone /></div>
          </div>
          <div className="fg2-film__text">
            <p className="fg2-label">Bloqueos</p>
            <h2 className="fg2-h2">Elige una vez.<br /><b>Se activa solo.</b></h2>
            <p>Elige las apps, los días y las horas, o empieza con un bloqueo ya hecho. Cuando llega la hora, FocusGod las cierra por ti.</p>
          </div>
        </div>
      </section>

      {/* 5 · Antes de abrir una app (Autofocus en Opal) */}
      <Film
        id="primero-dios"
        label="Primero, Dios"
        title={<>¿Abrir Instagram?<br />Antes, habla con Él.</>}
        text="Cuando quieras abrir una app bloqueada, ora con los ojos cerrados o haz una foto a tu Biblia. La cámara no graba nada."
      ><div className="fg2-paso"><BibleScanPhone /></div></Film>
      <div className="fg2-more"><a href="/download">Ver cómo funciona <Chev /></a></div>

      {/* 6 · Gente + cifras + reseñas (por rellenar) */}
      <section className="fg2-people">
        <div className="fg2-wrap--n">
          <h2 className="fg2-h2 fg2-h2--grad">Gente que pone<br /><b>a Dios primero.</b></h2>
          <p className="fg2-people__sub">Personas que usan FocusGod cada día.</p>
        </div>
        <div className="fg2-marquee"><div className="fg2-marquee__track">{people}{people}</div></div>
        {CIFRAS_DE_EJEMPLO && <div className="fg2-wrap--n">
          <div className="fg2-stats">{STATS.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}</div>
          <p className="fg2-stats__note">Cifras de ejemplo</p>
        </div>}
        <div className="fg2-marquee fg2-marquee--slow"><div className="fg2-marquee__track">{reviews}{reviews}</div></div>
      </section>

      {/* 7 · Velas (en Opal, las gemas) */}
      <section className="fg2-gems">
        <div className="fg2-stage">
          {FLOATS.map(([l, t, c, luz, rot, dx, dur]) => (
            <div key={c} className="fg2-gems__float" aria-hidden="true" style={{ left: l, top: t, "--luz": luz, "--r": rot, "--dx": dx, "--t": dur } as React.CSSProperties}><Candle llama={c} /></div>
          ))}
          <h2 className="fg2-h2 fg2-h2--grad">Una vela para cada<br /><b>momento con Dios.</b></h2>
        </div>
        <div className="fg2-marquee">
          <div className="fg2-marquee__track">
            {[...GEMS, ...GEMS].map((g, i) => (
              <div key={i} className="fg2-gem"><Candle llama={g} className="fg2-gem__candle" /><span>{g[0].toUpperCase() + g.slice(1)}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Momentos del día */}
      <section className="fg2-section fg2-wrap--n">
        <h2 className="fg2-h2 fg2-h2--grad">Para los momentos<br /><b>del día que importan.</b></h2>
        <div className="fg2-parts">
          {PARTS.map((p) => (
            <div key={p.t} className="fg2-part fg2-rise">
              <img src={p.src} alt="" loading="lazy" />
              <div className="fg2-part__cap"><b>{p.t}</b><span>{p.d}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* 9 · Prensa → estudios */}
      <section className="fg2-section fg2-wrap--n">
        <div className="fg2-head">
          <h2 className="fg2-h2 fg2-h2--grad">La ciencia lo respalda</h2>
          <a href="/ciencia">Ver todo <Chev /></a>
        </div>
        <div className="fg2-press">
          {STUDIES.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
              <img src={s.logo} alt="" loading="lazy" />
              <p>{s.frase}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 10 · Blog */}
      <section className="fg2-section fg2-wrap--n">
        <div className="fg2-head">
          <h2 className="fg2-h2 fg2-h2--grad">Del blog</h2>
          <a href="/blog">Ver todo <Chev /></a>
        </div>
        <div className="fg2-posts">
          {POSTS.map((p) => (
            <a key={p.slug} href={`/blog/${p.slug}`} className="fg2-post">
              <img src={BLOG_IMAGES[p.slug]} alt="" loading="lazy" />
              <b>{p.title}</b>
            </a>
          ))}
        </div>
      </section>

      {/* 11 · Final */}
      <section className="fg2-end">
        <img src="/ilus/foco-fondo.jpg" alt="" loading="lazy" />
        <div style={{ paddingTop: 72 }}>
          <h2>Empieza con un bloqueo.</h2>
          <p>Gratis en el App Store para iPhone.</p>
          <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--lg">Prueba FocusGod<i aria-hidden="true" /><i aria-hidden="true" /></a>
        </div>
      </section>

      {/* 12 · Pie */}
      <Foot home={app ? "/" : dark ? "/v3" : "/v2"} />

      {/* Píldora fija (en Opal, el contador de horas) */}
      {CIFRAS_DE_EJEMPLO && <HoursCounter />}
    </div>
  );
}
