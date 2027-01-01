import type { Metadata, Viewport } from "next";
import Home from "./v2/Home";

// La home: la versión oscura con el fondo de la app (#131F24). La de antes está en /v1.
const title = "FocusGod — Pon a Dios primero. Cada día.";
const description =
  "FocusGod te ayuda a orar y leer la Biblia cada día. Bloquea Instagram, TikTok y YouTube hasta que pasas tiempo con Dios, para que tu relación con Él crezca de verdad.";

export const viewport: Viewport = { themeColor: "#131F24" };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "https://focusgodapp.com" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Home dark app />;
}
