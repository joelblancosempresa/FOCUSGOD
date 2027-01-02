/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Shell from "../v2/Shell";
import { Ayuda, Reveal } from "../v2/client";
import { ChatPhone } from "@/components/PhoneScreens";
import { CTA_HREF, CTA_PROPS } from "@/lib/cta";

export const metadata: Metadata = {
  title: "Soporte — FocusGod",
  description: "¿Necesitas ayuda con FocusGod? Busca tu duda o escríbele a Joel.",
};

const EMAIL = "support@focusgodapp.com";

// Las cuatro primeras salen siempre; el resto, al buscar o con «Ver todas».
const faqs = [
  { q: "¿Cómo desbloqueo mis apps?", a: "Toca la app bloqueada y haz lo que te pide: orar con los ojos cerrados o una foto a tu Biblia. Al terminar, se abre sola." },
  { q: "¿Cómo cancelo o pido un reembolso?", a: "Para cancelar: Ajustes → tu nombre → Suscripciones → FocusGod, al menos 24 horas antes de la renovación. Los reembolsos los gestiona Apple en reportaproblem.apple.com." },
  { q: "He pagado y no tengo mi suscripción", a: "Abre FocusGod, ve a la pantalla de suscripción y toca «Restaurar compra» con la misma cuenta de Apple. También sirve si has cambiado de iPhone." },
  { q: "Las apps no se bloquean", a: "Comprueba que diste permiso de Tiempo de uso a FocusGod en Ajustes → Tiempo de uso, y que el bloqueo está activo en la app." },
  { q: "¿La cámara graba mientras oro?", a: "No. Solo comprueba que tienes los ojos cerrados. Todo pasa en tu iPhone, al momento: no se graba ni se guarda ninguna imagen." },
  { q: "¿FocusGod ve qué apps uso?", a: "No. Las eliges con el selector de Apple, que nunca le dice a FocusGod los nombres de las apps ni cuánto las usas." },
  { q: "¿Necesito crear una cuenta?", a: "No. No hay registro, y la Biblia viene dentro de la app: funciona sin conexión." },
  { q: "¿Estará para Android?", a: "Sí, muy pronto. De momento FocusGod está solo en iPhone." },
];

export default function Soporte() {
  return (
    <Shell>
      <Reveal />
      <div className="fg2-help">
        <h1>¿En qué te ayudamos?</h1>
        <Ayuda faqs={faqs} email={EMAIL} />
      </div>
      <section id="chat" className="fg2-chat fg2-rise">
        <div className="fg2-chat__text">
          <div className="fg2-chat__who"><img src="/ilus/onb-joel.jpg" alt="Joel Blanco" /><p><b>Joel Blanco</b><span>Creador de FocusGod</span></p></div>
          <h2 className="fg2-t">O habla conmigo.</h2>
          <p>En la app, entra en Perfil y toca mi foto. Cuéntame una duda, algo que no te funciona o una idea. Te leo y te respondo yo.</p>
          <div className="fg2-chat__go">
            <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn">Abrir FocusGod</a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Hola, Joel")}`}>Escríbeme por correo</a>
          </div>
        </div>
        <div className="fg2-paso"><ChatPhone /></div>
      </section>
    </Shell>
  );
}
