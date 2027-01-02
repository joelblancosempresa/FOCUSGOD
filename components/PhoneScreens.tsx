"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";

// Teléfonos en modo oscuro para "Así funciona". Todo se dibuja en puntos de la pantalla
// del móvil de la app (258 × 560, la proporción de un iPhone) y se escala al tamaño del teléfono de la web.

export const BLUE = "#0A84FF"; // azul del sistema de Apple en oscuro
// Las que se eligen en «Social» (paso 1) y luego se bloquean.
const APPS = [
  { id: "instagram", nombre: "Instagram" },
  { id: "tiktok", nombre: "TikTok" },
  { id: "facebook", nombre: "Facebook" },
  { id: "x", nombre: "X" },
  { id: "snapchat", nombre: "Snapchat" },
];
const app = (id: string, nombre: string, src = `/ilus/onb-app-${id}.png`, bloquea = true) => ({ id, nombre, src, bloquea });
// Pantalla de inicio como un iPhone, con apps grandes en 3 columnas: widget de la racha arriba,
// dos filas de apps que se bloquean y, abajo, el del versículo. Son los widgets reales de la app.
// FocusGod (y sus widgets) es lo único que nunca se bloquea.
const FILA_1 = [app("instagram", "Instagram"), app("tiktok", "TikTok"), app("facebook", "Facebook")];
const FILA_2 = [app("snapchat", "Snapchat"), app("x", "X"), app("focusgod", "FocusGod", "/app-icon-vela.png", false)];
const ICONO = 60;
const COLS = { gridTemplateColumns: `repeat(3, ${ICONO}px)`, columnGap: 26 } as const;

export function PhoneFrame({ children, phoneRef, hora = "10:18" }: { children: React.ReactNode; phoneRef?: React.Ref<HTMLDivElement>; hora?: string }) {
  return (
    <div
      ref={phoneRef}
      aria-hidden="true"
      className="fg-phone relative overflow-hidden [--s:0.9] md:[--s:1]"
    >
      <div className="absolute left-0 top-0" style={{ width: 258, height: 560, transform: "scale(var(--s))", transformOrigin: "top left", color: "#fff", textAlign: "left" }}>
        {children}
        <div className="absolute" style={{ zIndex: 10, left: 30, top: 12, fontSize: 12.6, fontWeight: 600 }}>{hora}</div>
        <svg className="absolute" style={{ zIndex: 10, right: 20, top: 16 }} width="54" height="11" viewBox="-12 0 58 11" fill="#fff">
          <path d="M9.2 10.6 6.9 8a3.4 3.4 0 0 1 4.6 0L9.2 10.6ZM5.6 6.6 4.3 5.1a7.2 7.2 0 0 1 9.8 0l-1.3 1.5a5.3 5.3 0 0 0-7.2 0ZM3.1 3.8 1.8 2.3a11 11 0 0 1 14.8 0l-1.3 1.5a9 9 0 0 0-12.2 0Z" />
          <g transform="translate(-15)">
          <rect x="0" y="7" width="2.4" height="4" rx=".8" /><rect x="3.6" y="5" width="2.4" height="6" rx=".8" /><rect x="7.2" y="2.5" width="2.4" height="8.5" rx=".8" /><rect x="10.8" y="0" width="2.4" height="11" rx=".8" /></g>
          <rect x="21" y=".5" width="21" height="10" rx="3" fill="none" stroke="#fff" strokeOpacity=".45" /><rect x="22.5" y="2" width="15" height="7" rx="1.8" /><rect x="43" y="3.7" width="1.6" height="3.6" rx=".8" opacity=".5" />
        </svg>
        <div className="absolute rounded-full" style={{ zIndex: 10, left: 89, top: 10, width: 80, height: 23.5, background: "#000" }} />
        <div className="absolute rounded-full" style={{ zIndex: 10, left: 84, bottom: 6, width: 90, height: 3.5, background: "rgba(255,255,255,0.85)" }} />
      </div>
    </div>
  );
}

// Avanza de etapa en etapa (ms entre cada una) mientras el teléfono se ve; al salir vuelve a 0.
// Tras la última, espera `pausa` y empieza de nuevo.
export function useStages(pasos: number[], pausa: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [etapa, setEtapa] = useState(0);
  useEffect(() => {
    let timers: number[] = [];
    const parar = () => { timers.forEach(clearTimeout); timers = []; };
    const correr = () => {
      parar();
      setEtapa(0);
      let t = 0;
      pasos.forEach((ms, i) => { t += ms; timers.push(window.setTimeout(() => setEtapa(i + 1), t)); });
      timers.push(window.setTimeout(correr, t + pausa));
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? correr() : (parar(), setEtapa(0))), { threshold: 0.5 });
    io.observe(ref.current!);
    return () => { io.disconnect(); parar(); };
  }, [pasos, pausa]);
  return { ref, etapa };
}

// Fondo de pantalla al estilo de los de iOS, con los colores del botón de la web: oro, naranja y coral.
const WALLPAPER = [
  "radial-gradient(90% 45% at 0% 78%, #ffc23d 0%, rgba(255,194,61,0) 75%)",
  "radial-gradient(90% 50% at 100% 70%, #ff6a3d 0%, rgba(255,106,61,0) 75%)",
  "radial-gradient(90% 40% at 90% 4%, #f7a55a 0%, rgba(247,165,90,0) 75%)",
  "linear-gradient(180deg, #d9793f 0%, #f0913c 55%, #d8502f 100%)",
].join(", ");

function Lock({ visible, delay = 0 }: { visible: boolean; delay?: number }) {
  return (
    <span
      className="absolute flex items-center justify-center rounded-full"
      style={{ right: -6, bottom: -6, width: 25, height: 25, background: "#1c1c1e", border: "2px solid #000", opacity: visible ? 1 : 0, transform: `scale(${visible ? 1 : 0.3})`, transition: `opacity 0.35s ease ${delay}ms, transform 0.45s cubic-bezier(0.34,1.5,0.64,1) ${delay}ms` }}
    >
      <svg width="11" height="13" viewBox="0 0 12 14" fill="#fff"><path d="M3 6V4a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 11 7.5v5A1.5 1.5 0 0 1 9.5 14h-7A1.5 1.5 0 0 1 1 12.5v-5A1.5 1.5 0 0 1 2.5 6H3Zm1.5 0h3V4a1.5 1.5 0 0 0-3 0v2Z" /></svg>
    </span>
  );
}

function AppIcon({ a, bloqueadas, abiertas, d }: { a: ReturnType<typeof app>; bloqueadas: boolean; abiertas: string[]; d: number }) {
  const off = bloqueadas && a.bloquea && !abiertas.includes(a.id);
  return (
    <div className="flex flex-col items-center" style={{ gap: 4, width: ICONO }}>
      <div className="relative" style={{ width: ICONO, height: ICONO }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.src} alt="" style={{ width: ICONO, height: ICONO, borderRadius: 14, boxShadow: "0 2px 6px rgba(0,0,0,0.25)", filter: off ? "saturate(0) brightness(0.45)" : "none", transform: `scale(${off ? 0.94 : 1})`, transition: `filter 0.6s ease ${d}ms, transform 0.5s cubic-bezier(0.34,1.8,0.64,1) ${d}ms` }} />
        {a.bloquea && <Lock visible={off} delay={d} />}
      </div>
      <span style={{ fontSize: 10, whiteSpace: "nowrap", textShadow: "0 1px 3px rgba(0,0,0,0.5)", color: off ? "rgba(255,255,255,0.8)" : "#fff", transition: `color 0.6s ease ${d}ms` }}>{a.nombre}</span>
    </div>
  );
}

// Los widgets medianos de la app (FocusGodWidget.swift), con sus medidas reales (364 × 170) y reducidos al móvil dibujado.
function Widget({ top, children }: { top: number; children: React.ReactNode }) {
  return (
    <div className="absolute overflow-hidden" style={{ left: 14, top, width: 364, height: 170, borderRadius: 34, transform: "scale(0.632)", transformOrigin: "top left", background: "linear-gradient(135deg, #131f24, #1a262c)", boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>{children}</div>
  );
}

// «Tu racha»: la vela con su luz, los días y la semana. El aro abierto es hoy.
function Racha() {
  return (
    <>
      <span className="absolute" style={{ left: -50, top: -37, width: 260, height: 260, background: "radial-gradient(closest-side, #ff8f1f, rgba(255,143,31,0))", opacity: 0.45, animation: "fg2-luz 3.4s ease-in-out infinite" }} />
      <img src="/v2/widget-vela.webp" alt="" className="absolute" style={{ left: -6, top: 30, width: 160, maxWidth: "none" }} />
      <div className="absolute" style={{ left: 144, top: 22 }}>
        <p style={{ margin: 0, lineHeight: 1, color: "#ffc42e", fontFamily: "ui-rounded, inherit" }}><span style={{ fontSize: 46, fontWeight: 800 }}>12</span> <span style={{ fontSize: 18, fontWeight: 600, opacity: 0.8 }}>días</span></p>
        <p style={{ margin: "3px 0 0", fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>de racha</p>
        <div className="flex" style={{ gap: 15, marginTop: 15 }}>
          {"LMXJVSD".split("").map((d, i) => (
            <span key={d} className="flex flex-col items-center" style={{ gap: 6, width: 13, fontSize: 13, lineHeight: 1, fontWeight: 600, color: `rgba(255,255,255,${i === 6 ? 0.8 : 0.4})` }}>
              {d}<i className="rounded-full" style={{ width: 12, height: 12, background: i === 6 ? "none" : "#ffc42e", border: "2px solid #ffc42e" }} />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

// «Versículo del día», con el tema «Noche de montaña».
function Versiculo() {
  return (
    <div className="absolute inset-0" style={{ padding: "18px 20px", background: "linear-gradient(180deg, rgba(0,0,0,0.5), rgba(0,0,0,0.25)), url(/v2/widget-noche.webp) center 62% / cover" }}>
      <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: 1.4, color: "#ffc42e" }}>VERSÍCULO DEL DÍA</p>
      <p style={{ margin: "14px 0", fontSize: 19, lineHeight: 1.35, fontWeight: 600 }}>«Y todo lo que hagáis, hacedlo de corazón, como para el Señor.»</p>
      <p className="flex items-center" style={{ margin: 0, gap: 8, fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}><i style={{ width: 16, height: 2, borderRadius: 2, background: "#ffc42e" }} />Colosenses 3:23</p>
    </div>
  );
}

// Abajo, como en cualquier iPhone: teléfono, mensajes, cámara y música. Nunca se bloquean.
const DOCK = [
  ["#34c759", "M7 3.5 9.5 8 7.8 10c1 2.4 3 4.4 5.6 5.6l2-1.7 4.6 2.4c-.3 2.8-2 4.2-4.3 4C9.300 19.800 4 14.400 3.400 8 3.200 5.600 4.500 3.800 7 3.500Z"],
  ["#30c85a", "M12 4c5 0 9 3.200 9 7.300s-4 7.300-9 7.300c-1 0-2-.1-2.900-.4L5 20.500l.9-3.700C4.100 15.500 3 13.500 3 11.300 3 7.200 7 4 12 4Z"],
  ["#8e8e93", "M9 5h6l1.500 2.500H20a1.500 1.500 0 0 1 1.500 1.500v8.500A1.500 1.500 0 0 1 20 19H4a1.500 1.500 0 0 1-1.500-1.500V9A1.500 1.500 0 0 1 4 7.500h3.500L9 5Zm3 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"],
  ["#fa3c55", "M9 5.500 19 3.500v11.300a2.900 2.900 0 1 1-2-2.700V7.600l-6 1.200v8a2.900 2.900 0 1 1-2-2.700V5.500Z"],
];
function Dock() {
  return (
    <div className="absolute flex items-center justify-between" style={{ left: 9, right: 9, bottom: 15, height: 66, padding: "0 12px", borderRadius: 25, background: "rgba(255,255,255,0.24)" }}>
      {DOCK.map(([c, d]) => <span key={c} className="flex items-center justify-center" style={{ width: 46, height: 46, borderRadius: 11.5, background: c }}><svg width="27" height="27" viewBox="0 0 24 24" fill="#fff" fillRule="evenodd"><path d={d} /></svg></span>)}
    </div>
  );
}

// Pantalla de inicio; `bloqueadas` oscurece las apps y les pone candado (menos las `abiertas` y FocusGod).
function HomeScreen({ bloqueadas, escalonado = false, abiertas = [] }: { bloqueadas: boolean; escalonado?: boolean; abiertas?: string[] }) {
  const d = (i: number) => (escalonado ? i * 120 : 0);
  return (
    <div className="absolute inset-0" style={{ background: WALLPAPER }}>
      <Widget top={46}><Racha /></Widget>
      {/* Al bloquearse, una onda de luz sale de la vela y recorre la pantalla */}
      <span className="absolute rounded-full" style={{ left: 10, top: 60, width: 80, height: 80, border: "2px solid #ffc42e", boxShadow: "0 0 24px #ff8a2b, inset 0 0 24px #ff8a2b", opacity: bloqueadas ? 0 : escalonado ? 0.9 : 0, transform: `scale(${bloqueadas ? 9 : 0})`, transition: bloqueadas ? "transform 1.4s ease-out, opacity 1.4s ease-out" : "none" }} />
      {/* Fila 1 */}
      <div className="absolute grid" style={{ left: 13, top: 172, ...COLS }}>
        {FILA_1.map((a, i) => <AppIcon key={a.id} a={a} bloqueadas={bloqueadas} abiertas={abiertas} d={d(i)} />)}
      </div>
      {/* Fila 2 */}
      <div className="absolute grid" style={{ left: 13, top: 262, ...COLS }}>
        {FILA_2.map((a, i) => <AppIcon key={a.id} a={a} bloqueadas={bloqueadas} abiertas={abiertas} d={d(i + 3)} />)}
      </div>
      <Widget top={354}><Versiculo /></Widget>
      <Dock />
    </div>
  );
}

// Paso 1: el selector de apps de Apple → entra en Social, marca las redes → quedan bloqueadas.
const CATS = [
  { nombre: "Todas las apps", color: "#636366", emoji: "▦" },
  { nombre: "Social", color: "#30B0C7", emoji: "💬" },
  { nombre: "Juegos", color: "#FF375F", emoji: "🎮" },
  { nombre: "Entretenimiento", color: "#FF9F0A", emoji: "🍿" },
  { nombre: "Productividad", color: "#5E5CE6", emoji: "✈︎" },
];
const PICK_PASOS = [1300, 500, 280, 280, 280, 280, 280, 280, 600, 450, 1700];
// etapa 1: toca Social · 2: se abre · 3-8: marca cada app · 9: toca OK · 10: inicio · 11: se bloquean

function Check({ on }: { on: boolean }) {
  return (
    <span className="flex items-center justify-center rounded-full shrink-0" style={{ width: 20, height: 20, border: on ? "none" : "1.5px solid #48484a", background: on ? BLUE : "transparent", transition: "background 0.2s" }}>
      {on && <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4l2.6 2.6L9 1" /></svg>}
    </span>
  );
}

export function ChooseAppsPhone() {
  const { ref, etapa } = useStages(PICK_PASOS, 3200);
  const abierta = etapa >= 2;
  const marcadas = Math.max(0, Math.min(APPS.length, etapa - 2));
  const enInicio = etapa >= 10;
  const bloqueadas = etapa >= 11;
  // La tarjeta de la portada (reloj grande y texto) cambia a la vez que el móvil.
  useEffect(() => { ref.current?.closest(".fg2-rules")?.classList.toggle("is-locked", bloqueadas); }, [ref, bloqueadas]);
  return (
    <PhoneFrame phoneRef={ref} hora={bloqueadas ? "7:00" : "6:59"}>
      <div className="absolute inset-0" style={{ transform: `scale(${enInicio ? 1 : 1.06})`, filter: `brightness(${enInicio ? 1 : 0.45})`, transition: "transform 0.7s cubic-bezier(0.2,0.8,0.2,1), filter 0.6s" }}>
        <HomeScreen bloqueadas={bloqueadas} escalonado />
      </div>
      {/* Selector de Apple: una hoja que baja al pulsar OK y deja ver la pantalla de inicio */}
      <div className="absolute" style={{ inset: "38px 0 0", borderRadius: "20px 20px 0 0", background: "#0b0b0d", boxShadow: "0 -8px 30px rgba(0,0,0,0.5)", transform: `translateY(${enInicio ? 105 : 0}%)`, transition: "transform 0.7s cubic-bezier(0.32,0.72,0,1)" }}>
        <Tap x={129} y={138} on={etapa === 1} />
        <Tap x={232} y={25} on={etapa === 9} />
        <div className="absolute flex items-center justify-between" style={{ left: 14, right: 14, top: 14, fontSize: 12.5 }}>
          <span style={{ color: BLUE }}>Cancelar</span>
          <span style={{ fontWeight: 600 }}>Elegir apps</span>
          <span style={{ color: BLUE, fontWeight: 600, padding: "2px 6px", borderRadius: 6, background: etapa === 9 ? "rgba(10,132,255,0.25)" : "transparent", transition: "background 0.2s" }}>OK</span>
        </div>
        <div className="absolute rounded-[9px]" style={{ left: 12, right: 12, top: 44, height: 28, background: "#1c1c1e", color: "#8e8e93", fontSize: 12, padding: "0 9px", display: "flex", alignItems: "center", gap: 6 }}><svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="4.6" cy="4.6" r="3.6" /><path d="m7.4 7.4 2.8 2.8" /></svg>Buscar</div>
        <div className="absolute overflow-hidden rounded-[12px]" style={{ left: 12, right: 12, top: 78, background: "#1c1c1e" }}>
          {CATS.map((c, ci) => (
            <div key={c.nombre}>
              <div className="flex items-center" style={{ gap: 9, height: 40, padding: "0 10px", borderTop: ci ? "0.5px solid #38383a" : "none", background: ci === 1 && etapa === 1 ? "#2c2c2e" : "transparent", transition: "background 0.2s" }}>
                <Check on={ci === 1 && marcadas === APPS.length} />
                <span className="flex items-center justify-center rounded-[6px] shrink-0" style={{ width: 22, height: 22, background: c.color, fontSize: 12 }}>{c.emoji}</span>
                <span style={{ fontSize: 12.5, flex: 1, whiteSpace: "nowrap" }}>{c.nombre}</span>
                {ci > 0 && <span style={{ color: "#8e8e93", fontSize: 13, transform: `rotate(${ci === 1 && abierta ? 90 : 0}deg)`, transition: "transform 0.25s" }}>›</span>}
              </div>
              {ci === 1 && (
                <div style={{ maxHeight: abierta ? 6 * 36 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                  {APPS.map((a, ai) => (
                    <div key={a.id} className="flex items-center" style={{ gap: 9, height: 36, padding: "0 10px 0 22px", borderTop: "0.5px solid #38383a" }}>
                      <Check on={ai < marcadas} />
                      <img src={`/ilus/onb-app-${a.id}.png`} alt="" style={{ width: 22, height: 22, borderRadius: 5 }} />
                      <span style={{ fontSize: 12.5 }}>{a.nombre}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

// Paso 3: las apps, oscuras y con candado, se desbloquean una a una.
const UNLOCK_PASOS = [1200];

export function UnlockAppsPhone() {
  const { ref, etapa } = useStages(UNLOCK_PASOS, 3600);
  return (
    <PhoneFrame phoneRef={ref}>
      <HomeScreen bloqueadas={etapa === 0} escalonado />
    </PhoneFrame>
  );
}

// Toque del dedo: un círculo que aparece y se encoge donde se pulsa.
function Tap({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <span
      className="absolute rounded-full pointer-events-none"
      style={{ left: x - 22, top: y - 22, width: 44, height: 44, background: "rgba(255,255,255,0.55)", border: "2px solid rgba(255,255,255,0.9)", opacity: on ? 1 : 0, transform: `scale(${on ? 0.75 : 1.3})`, transition: "opacity 0.2s, transform 0.35s ease-out", zIndex: 5 }}
    />
  );
}

// Pantalla de bloqueo: la misma que pone la app (ShieldConfigurationExtension.swift), con sus textos, su emoji y su botón.
function Shield({ visible, emoji, titulo, cita, ref_, boton }: { visible: boolean; emoji: string; titulo: string; cita: string; ref_: string; boton: string }) {
  return (
    <div className="absolute inset-0" style={{ background: "#121417", transform: `translateY(${visible ? 0 : 100}%)`, transition: "transform 0.45s cubic-bezier(0.2,0.8,0.2,1)", zIndex: 2, textAlign: "center" }}>
      <div className="absolute flex flex-col items-center justify-center" style={{ left: 24, right: 24, top: 90, height: 300 }}>
        <span style={{ fontSize: 50, lineHeight: 1 }}>{emoji}</span>
        <p style={{ fontSize: 20, lineHeight: 1.2, fontWeight: 700, margin: "16px 0 0", textWrap: "balance" }}>{titulo}</p>
        <p style={{ fontSize: 13, lineHeight: 1.45, color: "rgba(255,255,255,0.75)", margin: "14px 0 0" }}>«{cita}»<br />— {ref_}</p>
      </div>
      <span className="absolute flex items-center justify-center" style={{ left: 24, top: 444, width: 210, height: 42, borderRadius: 13, background: "#f0492e", fontSize: 14, fontWeight: 600 }}>{boton}</span>
      <span className="absolute w-full" style={{ left: 0, top: 500, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Ahora no</span>
    </div>
  );
}

// Paso 2: apps bloqueadas → Instagram → escudo de la Biblia → cámara escanea la Biblia → Instagram abierta
// → TikTok → escudo de orar → la cámara ve los ojos cerrados mientras se llena el círculo → oración completada.
const TIEMPO_PASOS = [1200, 450, 2400, 450, 2000, 1500, 1100, 450, 2400, 450, 2900, 2000];
// 1 toca Instagram · 2 escudo Biblia · 3 toca botón · 4 cámara · 5 detectada · 6 Instagram abierta
// 7 toca TikTok · 8 escudo orar · 9 toca botón · 10 orando · 11 completada

export function BibleScanPhone() {
  const { ref, etapa } = useStages(TIEMPO_PASOS, 1800);
  const camara = etapa >= 4 && etapa <= 5;
  const detectada = etapa === 5;
  const orando = etapa >= 10;
  const completada = etapa >= 11;
  return (
    <PhoneFrame phoneRef={ref}>
      <HomeScreen bloqueadas abiertas={etapa >= 6 ? ["instagram"] : []} />
      <Tap x={43} y={202} on={etapa === 1} />
      <Tap x={129} y={202} on={etapa === 7} />

      <Shield visible={etapa >= 2 && etapa <= 5} emoji="📖" titulo="Hoy todavía no has abierto la Biblia" cita="Lámpara es a mis pies tu palabra." ref_="Salmos 119:105" boton="Abrir cámara" />
      <Shield visible={etapa >= 8} emoji="🙏" titulo="Esto puede esperar. Él no." cita="Buscad primeramente el reino de Dios." ref_="Mateo 6:33" boton="Ir a orar ahora" />
      <Tap x={129} y={465} on={etapa === 3 || etapa === 9} />

      {/* Cámara escaneando la Biblia */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(80% 60% at 50% 45%, #8a6342 0%, #4b3220 70%, #2b1c12 100%)", opacity: camara ? 1 : 0, transition: "opacity 0.35s", zIndex: 3 }}>
        <div className="absolute" style={{ left: 0, top: 40, width: 258, height: 440 }}>
          <p className="absolute w-full text-center" style={{ top: 70, fontSize: 13, fontWeight: 600 }}>
            {detectada ? "¡Biblia detectada!" : "Enfoca tu Biblia abierta"}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ilus/onb-biblia.png" alt="" className="absolute" style={{ left: 39, top: 168, width: 180, filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))" }} />
          {[[30, 132, "0deg"], [196, 132, "90deg"], [196, 298, "180deg"], [30, 298, "270deg"]].map(([x, y, r]) => (
            <span key={`${x}-${y}`} className="absolute" style={{ left: x as number, top: y as number, width: 32, height: 32, borderTop: `3px solid ${detectada ? "#34c759" : "#fff"}`, borderLeft: `3px solid ${detectada ? "#34c759" : "#fff"}`, borderTopLeftRadius: 10, transform: `rotate(${r})`, transition: "border-color 0.3s" }} />
          ))}
          {camara && !detectada && <span className="scan-line absolute" style={{ left: 36, width: 186, height: 2, background: "linear-gradient(90deg, transparent, #fff, transparent)", boxShadow: "0 0 12px rgba(255,255,255,0.9)" }} />}
          <span className="absolute flex items-center justify-center rounded-full" style={{ left: 79, top: 350, width: 100, height: 32, background: "#34c759", fontSize: 12.5, fontWeight: 700, opacity: detectada ? 1 : 0, transform: `scale(${detectada ? 1 : 0.6})`, transition: "opacity 0.3s, transform 0.4s cubic-bezier(0.34,1.5,0.64,1)" }}>
            ✓ Detectada
          </span>
        </div>
        <span className="absolute rounded-full" style={{ left: 101, bottom: 34, width: 56, height: 56, background: detectada ? "#34c759" : "#fff", border: "3px solid rgba(0,0,0,0.35)", boxShadow: "0 0 0 3px #fff", transition: "background 0.3s" }} />
      </div>

      {/* Orando: la cámara frontal ve la cara, marca los ojos cerrados y el círculo se llena */}
      <div className="absolute inset-0 text-center" style={{ background: "radial-gradient(90% 40% at 50% 100%, rgba(255,120,40,0.45), transparent 75%), #11171a", opacity: orando ? 1 : 0, transition: "opacity 0.35s", zIndex: 4 }}>
        <div className="absolute" style={{ left: 0, top: 62, width: 258, height: 440 }}>
          <p className="absolute w-full" style={{ left: 0, top: 66, fontSize: 15, fontWeight: 700, margin: 0 }}>{completada ? "Oración completada" : "Cierra los ojos y ora con Dios"}</p>
          <div className="absolute" style={{ left: 49, top: 104, width: 160, height: 160 }}>
            {/* Cara en la cámara, con el escáner de los ojos encima */}
            <div className="absolute overflow-hidden rounded-full" style={{ left: 10, top: 10, width: 140, height: 140 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ilus/orar-cara-v2.jpg" alt="" style={{ width: 140, height: 140, display: "block" }} />
              {[33, 77].map((x) => (
                <span key={x} className="absolute" style={{ left: x, top: 67, width: 28, height: 12, border: "1.5px solid #34c759", borderRadius: 5, background: "rgba(52,199,89,0.12)" }}>
                  <span className="absolute text-center" style={{ left: -6, right: -6, top: -12, fontSize: 7.5, fontWeight: 700, color: "#34c759" }}>cerrado</span>
                </span>
              ))}
              {orando && !completada && <span className="face-scan absolute" style={{ left: 0, width: 140, height: 2, background: "linear-gradient(90deg, transparent, #34c759, transparent)", boxShadow: "0 0 10px #34c759" }} />}
            </div>
            <svg width="160" height="160" viewBox="0 0 160 160" className="absolute inset-0" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="80" cy="80" r="75" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
              <circle cx="80" cy="80" r="75" fill="none" stroke={completada ? "#34c759" : "#ff8a2b"} strokeWidth="5" strokeLinecap="round" strokeDasharray={471} strokeDashoffset={orando ? 0 : 471} style={{ transition: orando ? "stroke-dashoffset 2.8s linear, stroke 0.3s" : "none" }} />
            </svg>
          </div>
          <span className="absolute inline-flex items-center justify-center rounded-full" style={{ left: 69, top: 280, width: 120, height: 28, gap: 6, background: "rgba(52,199,89,0.16)", color: "#34c759", fontSize: 12, fontWeight: 700 }}>
            <span className="rounded-full" style={{ width: 7, height: 7, background: "#34c759" }} />Ojos cerrados
          </span>
          <p className="absolute w-full" style={{ left: 0, top: 322, fontSize: 12.5, color: "rgba(255,255,255,0.8)", margin: 0, opacity: completada ? 1 : 0, transition: "opacity 0.4s" }}>TikTok ya se puede abrir.</p>
          <p className="absolute w-full" style={{ left: 0, top: 322, fontSize: 11, color: "rgba(255,255,255,0.45)", margin: 0, opacity: completada ? 0 : 1 }}>La cámara no graba nada.</p>
        </div>
      </div>
    </PhoneFrame>
  );
}

// Soporte: el chat de la app (Perfil → Mensajes, FGMensajesSheet en FGPerfilHojas.swift), con la bienvenida real de Joel.
// El resto de la conversación es un ejemplo para enseñar cómo va.
const CHAT_PASOS = [700, 1900, 1700, 500, 1300, 1900];
// 1 saludo · 2 segundo párrafo · 3 escribe · 4 enviado · 5 Joel escribe · 6 responde
const MIO = "Hola Joel, me gustaría que hubiera un bloqueo para estudiar";

function Burbuja({ on, mio = false, hora, children }: { on: boolean; mio?: boolean; hora?: string; children: React.ReactNode }) {
  return (
    // La fila crece de 0 a su alto: así empuja a las de arriba con suavidad, como un chat de verdad.
    <div style={{ display: "grid", gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0, transform: on ? "none" : "translateY(14px) scale(0.96)", transformOrigin: mio ? "100% 100%" : "0 100%", transition: on ? "grid-template-rows 0.45s cubic-bezier(0.2,0.8,0.2,1), opacity 0.3s, transform 0.5s cubic-bezier(0.3,1.3,0.6,1)" : "none" }}>
      <div style={{ overflow: "hidden", minHeight: 0 }}>
        <div className="flex" style={{ gap: 7, paddingBottom: 9, justifyContent: mio ? "flex-end" : "flex-start", paddingLeft: mio ? 44 : 0, paddingRight: mio ? 0 : 22 }}>
          {!mio && <img src="/ilus/onb-joel.jpg" alt="" className="rounded-full shrink-0" style={{ width: 27, height: 27, objectFit: "cover", boxShadow: "0 0 0 1px rgba(255,255,255,0.18)" }} />}
          <div style={{ padding: "7px 10px", fontSize: 11.8, lineHeight: 1.38, borderRadius: mio ? "13px 13px 3px 13px" : "3px 13px 13px 13px", background: mio ? "#f0492e" : "rgba(255,255,255,0.09)" }}>
            {children}
            {hora && <span className="block text-right" style={{ fontSize: 8, lineHeight: 1, marginTop: 3, color: `rgba(255,255,255,${mio ? 0.75 : 0.6})` }}>{hora}{mio && " ✓"}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatPhone() {
  const { ref, etapa } = useStages(CHAT_PASOS, 4500);
  const escribe = etapa === 3;
  return (
    <PhoneFrame phoneRef={ref} hora="20:41">
      <div className="absolute inset-0" style={{ background: "#131f24" }}>
        <p className="absolute w-full text-center" style={{ top: 50, margin: 0, fontSize: 15, fontWeight: 700 }}>Mensajes</p>
        <span className="absolute flex items-center justify-center rounded-full" style={{ right: 14, top: 46, width: 28, height: 28, background: "rgba(255,255,255,0.09)" }}>
          <svg width="10" height="10" viewBox="0 0 10 10" stroke="#fff" strokeWidth="1.700" strokeLinecap="round"><path d="M1 1l8 8M9 1 1 9" /></svg>
        </span>
        <div className="absolute overflow-hidden" style={{ left: 12, right: 12, top: 88, bottom: 76, display: "flex", flexDirection: "column" }}>
          <Burbuja on={etapa >= 1}>¡Hola! Soy Joel, el fundador de FocusGod. Este chat es conmigo, para lo que necesites.</Burbuja>
          <Burbuja on={etapa >= 2}>Cuéntame una duda, algo que no te funciona, una idea o cómo te va. Voy a ayudarte a poner a Dios primero.</Burbuja>
          <Burbuja on={etapa >= 4} mio hora="20:41">{MIO}</Burbuja>
          {etapa < 6 && <Burbuja on={etapa === 5}><span className="fg-dots"><i /><i /><i /></span></Burbuja>}
          <Burbuja on={etapa >= 6} hora="20:43">¡Me gusta la idea! Me la apunto. Gracias por escribirme.</Burbuja>
        </div>
        <div className="absolute flex items-end" style={{ left: 12, right: 12, bottom: 24, gap: 7 }}>
          <span style={{ flex: 1, minHeight: 36, padding: "10px 12px", borderRadius: 18, fontSize: 11.8, lineHeight: 1.38, background: "rgba(255,255,255,0.07)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)", color: escribe ? "#fff" : "rgba(255,255,255,0.45)" }}>
            {escribe ? MIO.split("").map((c, i) => <span key={i} style={{ opacity: 0, animation: `fg-tecla 0.01s ${i * 26}ms forwards` }}>{c}</span>) : "Escríbeme…"}
          </span>
          <span className="flex items-center justify-center rounded-full shrink-0" style={{ width: 36, height: 36, background: escribe ? "#f0492e" : "rgba(240,73,46,0.45)", transition: "background 0.2s" }}>
            <svg width="13" height="15" viewBox="0 0 13 15" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="M6.500 13.500v-12M1.500 6.500l5-5 5 5" /></svg>
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}
