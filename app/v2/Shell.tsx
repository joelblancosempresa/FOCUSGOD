/* eslint-disable @next/next/no-img-element */
// Marco común: el pie (también en la home) y las páginas interiores, oscuras como Opal.
import "./v2.css";
import { CTA_HREF, CTA_PROPS, WHATSAPP_URL } from "@/lib/cta";
import { Nav } from "./client";

const COLS = [
  { h: "Producto", l: [["Descargar para iPhone", CTA_HREF], ["La app", "/download"], ["Cómo funciona", "/#vela"]] },
  { h: "Nosotros", l: [["Nuestra historia", "/about"]] },
  { h: "Aprende", l: [["Blog", "/blog"], ["La ciencia", "/ciencia"], ["Cómo orar", "/blog/como-orar-cuando-no-sabes-que-decir"]] },
  { h: "Comunidad", l: [["WhatsApp", WHATSAPP_URL]] },
  { h: "Ayuda", l: [["Soporte", "/soporte"], ["Términos", "/terminos"], ["Privacidad", "/privacidad"]] },
];

export function Foot({ home = "/" }: { home?: string }) {
  return (
      <footer className="fg2-foot fg2-wrap--n">
        <div className="fg2-foot__top">
          <a href={home} className="fg2-logo" style={{ color: "var(--ink)" }}><img src="/logo-vela.png" alt="" />FocusGod</a>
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
  );
}

export function Go({ title = "Empieza hoy a poner a Dios primero" }: { title?: string }) {
  return (
    <div className="fg2-go">
      <h2 className="fg2-t">{title}</h2>
      <p>Gratis en el App Store para iPhone.</p>
      <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn">Prueba FocusGod</a>
    </div>
  );
}

export default function Shell({ children, narrow = false }: { children: React.ReactNode; narrow?: boolean }) {
  return (
    <div className="fg2 fg2--dark fg2--app">
      <Nav home="/" />
      <main className={`fg2-pg${narrow ? " fg2-pg--n" : ""}`}>{children}</main>
      <div style={{ height: 80 }} />
      <Foot />
    </div>
  );
}

// Privacidad y términos: cabecera y una tarjeta por apartado.
export function Legal({ title, lead, date, sections }: { title: string; lead: string; date: string; sections: { title: string; body: React.ReactNode }[] }) {
  return (
    <Shell narrow>
      <h1>{title}</h1>
      <p className="fg2-pg__lead">{lead}</p>
      <p className="fg2-pg__meta">Última actualización: {date}</p>
      <div className="fg2-legal">
        {sections.map((s) => <section key={s.title} className="fg2-box"><div className="fg2-prose"><h2>{s.title}</h2>{s.body}</div></section>)}
      </div>
    </Shell>
  );
}
