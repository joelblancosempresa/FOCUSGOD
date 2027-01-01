/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Shell, { Go } from "../v2/Shell";

export const metadata: Metadata = {
  title: "Sobre FocusGod — Nuestra misión y visión",
  description: "Ayudamos a las personas a poner a Dios primero en la era de las distracciones digitales.",
};

const values = [
  {
    title: "Enfoque",
    desc: "Creemos que el enfoque es espiritual. Lo que eliges ver primero cada mañana define quién eres.",
  },
  {
    title: "Accesibilidad",
    desc: "Ya seas nuevo en la fe o lleves años caminando con Dios, FocusGod es para ti.",
  },
  {
    title: "Tecnología con propósito",
    desc: "Usamos la tecnología para combatir la adicción tecnológica. No es una ironía — es una misión.",
  },
  {
    title: "Hábito real",
    desc: "No basta con querer orar. FocusGod crea el entorno donde el hábito se forma solo.",
  },
];

export default function About() {
  return (
    <Shell>
      <h1>Poner a Dios primero<br />en la era digital.</h1>
      <p className="fg2-pg__lead">En FocusGod creemos que la sabiduría espiritual merece ser accesible, práctica y profundamente personal — no solo para unos pocos, sino para todos.</p>
      <img className="fg2-pg__img" src="/ilus/foco-fondo.jpg" alt="" />
      <div className="fg2-entries fg2-entries--2" style={{ marginTop: 0, gap: "0 60px" }}>
        <section className="fg2-block">
          <h2 className="fg2-t">Recuperar el tiempo que le robamos a Dios</h2>
          <p>En generaciones anteriores, las distracciones eran pocas. Hoy, miles de ingenieros con doctorados en psicología trabajan para que no puedas dejar el teléfono. FocusGod existe para nivelar esa batalla — poniendo a Dios de nuevo en el primer lugar del día.</p>
        </section>
        <section className="fg2-block">
          <h2 className="fg2-t">Formar seguidores completamente devotos</h2>
          <p>Nuestra misión es ayudar a las personas a convertirse en seguidores completamente devotos de Dios, transformando cómo empiezan cada día — creando un espacio donde la oración no es opcional, es el punto de partida.</p>
        </section>
      </div>
      <section className="fg2-block">
        <h2 className="fg2-t">Lo que nos guía</h2>
        <div className="fg2-entries fg2-entries--2">
          {values.map((v) => <div key={v.title} className="fg2-box fg2-study"><h3 style={{ margin: "0 0 10px" }}>{v.title}</h3><p style={{ fontSize: 16, lineHeight: "25px", color: "var(--ink2)" }}>{v.desc}</p></div>)}
        </div>
      </section>
      <section className="fg2-block">
        <h2 className="fg2-t">Contigo en cada paso</h2>
        <p>Nos esforzamos por animarte y desafiarte en tu camino espiritual — no solo para orar más, sino para conocer a Dios más íntimamente, y vivir de una manera que refleje Su verdad.</p>
      </section>
      <Go />
    </Shell>
  );
}
