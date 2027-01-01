/* eslint-disable @next/next/no-img-element */
// Versión 2 de la home: misma estructura que opalapp.com, con el estilo de las capturas del
// App Store. Vive en /v2 para compararla con la actual; no la indexa Google.
// Los bloques en negro (.fg2-tbd) son huecos sin contenido real todavía (testimonios, cifras).
import "./v2.css";
import { CTA_HREF, CTA_PROPS, WHATSAPP_URL } from "@/lib/cta";
import { BLOG_IMAGES } from "@/lib/blog-images";
import { Candle, HeroCandles, Nav, Reveal, Saved } from "./client";
import { ChooseAppsPhone, BibleScanPhone, UnlockAppsPhone } from "@/components/PhoneScreens";

const Apple = () => (
  <svg width="13" height="15" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true"><path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM11.6 3c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" /></svg>
);
const Chev = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
);

const SAVED = [
  { big: "1 hora", small: "al día con Dios" },
  { big: "15 días", small: "cada año" },
  { big: "2,5 años", small: "de tu vida para Él" },
];

const PARTS = [
  { t: "Oración", d: "Tus apps se abren al terminar tu oración del día.", src: "/ilus/bloqueo-orar-v3.jpg" },
  { t: "Biblia", d: "Lee en la app o haz una foto a tu Biblia de papel.", src: "/ilus/bloqueo-biblia-v4.jpg" },
  { t: "Iglesia", d: "Tus apps se bloquean mientras estás en la iglesia.", src: "/ilus/bloqueo-iglesia-v2.jpg" },
  { t: "Noche", d: "Sin pantalla desde la hora que elijas hasta que amanece.", src: "/ilus/bloqueo-noche-v3.jpg" },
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

const GEMS = [0, 1, 2, 3, 4].map((n) => ({ src: `/v2/vela-n${n}.png`, name: `Nivel ${n + 1}` }));

const COLS = [
  { h: "Producto", l: [["Descargar para iPhone", CTA_HREF], ["La app", "/download"], ["Cómo funciona", "/download"]] },
  { h: "Nosotros", l: [["Nuestra historia", "/about"], ["Comunidad de WhatsApp", WHATSAPP_URL]] },
  { h: "Aprende", l: POSTS.map((p) => [p.title, `/blog/${p.slug}`]) },
  { h: "Comunidad", l: [["Blog", "/blog"], ["WhatsApp", WHATSAPP_URL]] },
  { h: "Ayuda", l: [["Soporte", "/soporte"], ["Términos", "/terminos"], ["Privacidad", "/privacidad"], ["Web actual", "/"]] },
];

function Film({ label, title, text, children }: { label: string; title: React.ReactNode; text: string; children: React.ReactNode }) {
  return (
    <section className="fg2-film fg2-wrap">
      <div className="fg2-rise">
        <div className="fg2-film__screen">{children}</div>
        <div className="fg2-film__text">
          <p className="fg2-label">{label}</p>
          <h2 className="fg2-h2">{title}</h2>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

// Escenas animadas (en Opal, vídeos): las piezas de las capturas del App Store, en movimiento.
const Chip = ({ ic, t, pts, cls }: { ic: string; t: string; pts?: string; cls: string }) => (
  <span className={`fg2-chip ${cls}`}><img src={`/v2/p/${ic}.webp`} alt="" />{t}{pts && <em>{pts}</em>}</span>
);

function SceneVela() {
  return (
    <div className="fg2-scene fg2-scene--vela" aria-hidden="true">
      <div className="sc-glow" />
      <img className="sc-bg sc-bg--1" src="/v2/vela-n4.png" alt="" />
      <img className="sc-bg sc-bg--2" src="/v2/vela-n3.png" alt="" />
      <img className="sc-bg sc-bg--3" src="/v2/vela-n4.png" alt="" />
      <Candle className="sc-candle" />
      <Chip cls="c1" ic="ic_biblia" t="Biblia de papel" pts="+40" />
      <Chip cls="c2" ic="ic_orar" t="Oración" pts="+30" />
      <Chip cls="c3" ic="ic_iglesia" t="Iglesia" pts="+25" />
    </div>
  );
}

function SceneOjos() {
  return (
    <div className="fg2-scene fg2-scene--ojos" aria-hidden="true">
      <div className="sc-ring" /><div className="sc-ring sc-ring--2" />
      <img className="sc-phone" src="/v2/p/movil_ojos.webp" alt="" />
      <img className="sc-pill sc-pill--1" src="/v2/p/pild_ojos.webp" alt="" />
      <img className="sc-pill sc-pill--2" src="/v2/p/pild_nograba.webp" alt="" />
    </div>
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
  const reviews = Array.from({ length: 6 }, (_, i) => <div key={i} className="fg2-review fg2-tbd">Reseña</div>);

  return (
    <div className={`fg2${dark ? " fg2--dark" : ""}${app ? " fg2--app" : ""}`}>
      <Nav home={dark ? "/v3" : "/v2"} />
      <Reveal />

      {/* 1 · Hero */}
      <section className="fg2-hero">
        <div className="fg2-hero__glow" />
        <HeroCandles />
        <div className="fg2-hero__content">
          <h1 className="fg2-h1">Pon a Dios <b>primero.</b><br /><b>Cada día.</b></h1>
          <p className="fg2-hero__sub">FocusGod te ayuda a buscar a Dios cada día y a crecer en tu relación con Él. El móvil puede esperar.</p>
          <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--lg fg2-hero__cta">Descargar gratis</a>
          <div className="fg2-platforms">
            <span><Apple /> iPhone</span>
            <span className="is-soon">Android, muy pronto</span>
          </div>
        </div>
      </section>

      {/* 2 · Tiempo recuperado */}
      <Saved items={SAVED} />

      {/* 3 · La vela */}
      <Film
        label="Tu vela"
        title={<>Tu <b>vela crece</b> cada vez<br />que buscas a <b>Dios.</b></>}
        text="Cada vez que oras, lees la Biblia o vas a la iglesia, tu vela suma luz y sube de nivel."
      ><SceneVela /></Film>

      {/* 4 · Bloqueos */}
      <section className="fg2-film fg2-wrap">
        <div className="fg2-rise">
          <div className="fg2-rules">
            <p className="fg2-label">Bloqueos</p>
            <p className="fg2-rules__time"><span className="t1">6:59</span><span className="t2">7:00</span></p>
            <p className="fg2-rules__msg"><b>Instagram</b> bloqueado hasta que ores.</p>
            <div className="fg2-scene fg2-scene--bloqueo" aria-hidden="true">
              <img className="sc-phone" src="/v2/p/movil_bloqueo.webp" alt="" />
              <img className="sc-ico i1" src="/v2/p/ico_cr.webp" alt="" />
              <img className="sc-ico i2" src="/v2/p/ico_tt.webp" alt="" />
              <img className="sc-ico i3" src="/v2/p/ico_rd.webp" alt="" />
              <img className="sc-ico i4" src="/v2/p/ico_xx.webp" alt="" />
              <img className="sc-ico i5" src="/v2/p/ico_yt.webp" alt="" />
            </div>
          </div>
          <div className="fg2-film__text">
            <p className="fg2-label">Bloqueos</p>
            <h2 className="fg2-h2">Elige una vez.<br /><b>Se activa solo.</b></h2>
            <p>Elige las apps, los días y las horas, o empieza con un bloqueo ya hecho. Cuando llega la hora, FocusGod las cierra por ti.</p>
          </div>
        </div>
      </section>

      {/* 4b · Así funciona: los móviles animados de la web actual, en las tarjetas */}
      {[
        { l: "Paso 1", t: <>Elige las apps<br /><b>que te distraen.</b></>, x: "Las eliges con el selector de Apple. FocusGod nunca ve cuáles son.", P: ChooseAppsPhone },
        { l: "Paso 2", t: <>Pasa tiempo<br /><b>con Dios.</b></>, x: "Cuando quieras abrirlas, primero ora o lee su Palabra. Tú eliges cómo.", P: BibleScanPhone },
        { l: "Paso 3", t: <>Y después,<br /><b>el móvil.</b></>, x: "Al terminar, tus apps se abren solas. Y tu vela crece cada día que lo cumples.", P: UnlockAppsPhone },
      ].map(({ l, t, x, P }) => (
        <Film key={l} label={l} title={t} text={x}><div className="fg2-paso"><P /></div></Film>
      ))}

      {/* 5 · Oración */}
      <Film
        label="Oración"
        title={<>Cierra los ojos.<br /><b>Habla con Él.</b></>}
        text="Pon el móvil delante y ora. FocusGod detecta que tienes los ojos cerrados y no graba nada."
      ><SceneOjos /></Film>
      <div className="fg2-more"><a href="/download">Ver cómo funciona <Chev /></a></div>

      {/* 6 · Gente + cifras + reseñas (por rellenar) */}
      <section className="fg2-people">
        <div className="fg2-wrap--n">
          <h2 className="fg2-h2 fg2-h2--grad">Gente que pone<br /><b>a Dios primero.</b></h2>
          <p className="fg2-people__sub">Personas que usan FocusGod cada día.</p>
        </div>
        <div className="fg2-marquee"><div className="fg2-marquee__track">{people}{people}</div></div>
        <div className="fg2-wrap--n">
          <div className="fg2-stats"><div className="fg2-tbd">Cifras de usuarios</div></div>
          <p className="fg2-stats__note">&nbsp;</p>
        </div>
        <div className="fg2-marquee fg2-marquee--slow"><div className="fg2-marquee__track">{reviews}{reviews}</div></div>
      </section>

      {/* 7 · Velas (en Opal, las gemas) */}
      <section className="fg2-gems">
        {[["4%", "8%", 4, "0s"], ["78%", "2%", 3, "1.5s"], ["-2%", "34%", 2, "3s"], ["84%", "30%", 4, "2s"]].map(([l, t, n, d], i) => (
          <img key={i} className="fg2-gems__float" src={`/v2/vela-n${n}.png`} alt="" style={{ left: l as string, top: t as string, animationDelay: d as string }} />
        ))}
        <h2 className="fg2-h2 fg2-h2--grad">Una vela para cada<br /><b>momento con Dios.</b></h2>
        <div className="fg2-marquee">
          <div className="fg2-marquee__track">
            {[...GEMS, ...GEMS, ...GEMS, ...GEMS].map((g, i) => (
              <div key={i} className="fg2-gem"><img src={g.src} alt="" /><span>{g.name}</span></div>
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
          <a href="/about">Ver todo <Chev /></a>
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
          <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--lg">Descargar gratis</a>
        </div>
      </section>

      {/* 12 · Pie */}
      <footer className="fg2-foot fg2-wrap--n">
        <div className="fg2-foot__top">
          <a href={dark ? "/v3" : "/v2"} className="fg2-logo" style={{ color: "var(--ink)" }}><img src="/app-icon-vela.png" alt="" />FocusGod</a>
          <span>© 2026 FocusGod. Todos los derechos reservados.</span>
        </div>
        <div className="fg2-cols">
          {COLS.map((c) => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              {c.l.map(([t, h]) => <a key={t} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{t}</a>)}
            </div>
          ))}
        </div>
      </footer>

      {/* Píldora fija (en Opal, el contador de horas) */}
      <div className="fg2-pill"><b>Mateo 6:33</b> Buscad primero el reino de Dios</div>
    </div>
  );
}
