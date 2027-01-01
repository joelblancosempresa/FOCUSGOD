import type { Metadata } from "next";
import Shell from "../v2/Shell";

export const metadata: Metadata = {
  title: "Soporte — FocusGod",
  description: "¿Necesitas ayuda con FocusGod? Escríbenos.",
};

const EMAIL = "support@focusgodapp.com";

const faqs = [
  {
    q: "Las apps no se bloquean",
    a: "Comprueba que diste permiso de Tiempo de Uso a FocusGod en Ajustes → Tiempo de uso, y que el bloqueo está activo en la app.",
  },
  {
    q: "¿Cómo cancelo mi suscripción?",
    a: "En tu iPhone: Ajustes → tu nombre → Suscripciones → FocusGod. Cancela al menos 24 horas antes de la renovación.",
  },
  {
    q: "Cambié de iPhone y no tengo mi suscripción",
    a: "Abre FocusGod, ve a la pantalla de suscripción y toca «Restaurar compra» con la misma cuenta de Apple.",
  },
];

export default function Soporte() {
  return (
    <Shell narrow>
      <h1>¿En qué te ayudamos?</h1>
      <p className="fg2-pg__lead">Escríbenos y te respondemos lo antes posible.</p>
      <div className="fg2-chips"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      <div className="fg2-legal">
        {faqs.map((f) => <section key={f.q} className="fg2-box"><div className="fg2-prose"><h2>{f.q}</h2><p>{f.a}</p></div></section>)}
      </div>
    </Shell>
  );
}
