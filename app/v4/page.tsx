import type { Metadata } from "next";
import Home from "../v2/Home";

// Versión oscura con el fondo de la app (#131F24) de la home para comparar con la actual. No la indexa Google.
export const metadata: Metadata = {
  title: "FocusGod — Pon a Dios primero. Cada día.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Home dark app />;
}
