/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Showcase from "@/components/Showcase";
import BlockGallery from "@/components/BlockGallery";
import Achievements from "@/components/Achievements";
import Widgets from "@/components/Widgets";
import { CTA_HREF, CTA_PROPS, CTA_NOTE } from "@/lib/cta";
import Shell, { Go } from "../v2/Shell";

export const metadata: Metadata = {
  title: "La app FocusGod — Pon a Dios primero cada día",
  description:
    "Ora con los ojos cerrados, lee la Biblia cada día y mira crecer tu fe. Descarga FocusGod gratis en el App Store.",
};

export default function Download() {
  return (
    <Shell>
      <div className="fg2-pg__hero--c">
        <img src="/app-icon-vela.png" alt="Icono de FocusGod: una vela con un halo" width={96} height={96} style={{ borderRadius: 24, marginBottom: 28, boxShadow: "0 0 70px rgba(255, 160, 60, 0.35)" }} />
        <h1>La forma más sencilla de poner a Dios primero</h1>
        <p className="fg2-pg__lead">FocusGod te ayuda a orar y leer la Biblia cada día, y aparta lo que te distrae hasta que lo haces.</p>
        <a href={CTA_HREF} {...CTA_PROPS} className="fg2-btn fg2-btn--lg">Prueba FocusGod<i aria-hidden="true" /><i aria-hidden="true" /></a>
        <p className="fg2-pg__meta">{CTA_NOTE}</p>
      </div>
      <div className="fg2-reuse" style={{ margin: "40px -28px 0" }}>
        <Showcase
          items={[
            {
              title: "Ora con los ojos cerrados",
              line: "El reloj solo avanza mientras hablas con Él.",
              src: "/app/orar-v4.jpg",
              alt: "Pantalla de oración: Cierra los ojos y ora con Dios",
            },
            {
              title: "¿Cómo llega tu corazón hoy?",
              line: "Le cuentas cómo estás y recibes un versículo para ese momento.",
              src: "/app/corazon-v4.jpg",
              alt: "Pantalla ¿Cómo llega tu corazón hoy? con estados de ánimo",
            },
            {
              title: "Tu vela, tu constancia",
              line: "Se enciende cada día que buscas a Dios. Y se apaga si lo dejas.",
              src: "/app/inicio-v4.jpg",
              alt: "Inicio de FocusGod con la vela Foco en Dios",
            },
            {
              title: "La Biblia, también la de papel",
              line: "Lee en la app o en tu Biblia de papel: escaneas la página y cuenta.",
              src: "/app/lectura.jpg",
              alt: "Lectura de Génesis 1 en FocusGod",
            },
          ]}
        />

        <Widgets />
        <BlockGallery />
        <Achievements />
      </div>
      <Go />
    </Shell>
  );
}
