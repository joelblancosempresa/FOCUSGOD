"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "fg-cookies-ok";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const accept = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setShow(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      // Una pastilla de cristal oscuro, como el menú. Móvil: centrada abajo. Ordenador: esquina izquierda.
      className="fixed z-[60] left-3 right-3 mx-auto max-w-[400px] bottom-[calc(10px+env(safe-area-inset-bottom,0px))] md:left-6 md:right-auto md:bottom-6 flex items-center gap-3 rounded-full"
      style={{ padding: "6px 6px 6px 18px", background: "rgba(24,28,30,0.92)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.14), 0 10px 30px rgba(0,0,0,0.35)" }}
    >
      <p style={{ flex: 1, margin: 0, fontSize: 12.5, lineHeight: "17px", color: "rgba(255,255,255,0.7)" }}>
        Solo cookies imprescindibles, sin seguimiento ni publicidad.{" "}
        <Link href="/privacidad" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 2 }}>Privacidad</Link>
      </p>
      <button onClick={accept} className="shrink-0 rounded-full" style={{ height: 40, padding: "0 18px", border: "none", background: "#fff", color: "#111417", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
        Aceptar
      </button>
    </div>
  );
}
