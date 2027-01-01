/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { LOGO, studies } from "@/components/AsSeenIn";
import Shell, { Go } from "../v2/Shell";

export const metadata: Metadata = {
  title: "La ciencia lo respalda — FocusGod",
  description: "Los estudios sobre la oración, la Biblia, los hábitos y el móvil en los que se basa FocusGod.",
};

// Como la página de prensa de Opal. Los estudios son los mismos que en components/AsSeenIn.
const GROUPS = [
  { id: "fe", t: "La fe y tu bienestar", f: ["harvard", "abs", "pew"] },
  { id: "movil", t: "El móvil y tu mente", f: ["penn", "texas", "idc", "rsph"] },
  { id: "habitos", t: "Crear un hábito", f: ["ucl"] },
];

export default function Ciencia() {
  return (
    <Shell>
      <h1>La ciencia<br />lo respalda.</h1>
      <p className="fg2-pg__lead">FocusGod se ha creado a partir de estos estudios. Toca cualquiera para leer la fuente.</p>
      <div className="fg2-chips">{GROUPS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.t}</a>)}<a href="/about">Nosotros</a></div>
      {GROUPS.map((g, gi) => (
        <section key={g.id} id={g.id} className="fg2-block" style={{ scrollMarginTop: 40 }}>
          <h2 className="fg2-t">{g.t}</h2>
          <div className="fg2-entries">
            {studies.filter((s) => g.f.includes(s.fuente)).map((s, i) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={`fg2-box fg2-study${gi === 0 && i === 0 ? " fg2-study--big" : ""}`}>
                <img src={LOGO[s.fuente].src} alt={s.nombre} width={LOGO[s.fuente].w} height={LOGO[s.fuente].h} />
                <h3>{s.frase}</h3>
                <p>Leer la fuente</p>
              </a>
            ))}
          </div>
        </section>
      ))}
      <Go />
    </Shell>
  );
}
