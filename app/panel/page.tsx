import { hilos, hayClave, type Hilo } from "@/lib/panel";
import { entrar, salir, enviarRespuesta, estaDentro } from "./acciones";

export const dynamic = "force-dynamic";
export const metadata = { title: "Panel", robots: { index: false, follow: false } };

const cuando = (iso: string) =>
  new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function Panel({ searchParams }: { searchParams: { hilo?: string } }) {
  if (!(await estaDentro())) return <Puerta />;
  if (!hayClave()) return <Aviso texto="Falta SUPABASE_SERVICE_KEY en .env.local" />;

  let lista: Hilo[];
  try {
    lista = await hilos();
  } catch (e) {
    return <Aviso texto={String(e)} />;
  }

  const abierto = lista.find((h) => h.token === searchParams.hilo) ?? lista[0];
  const pendientes = lista.filter((h) => h.esperaRespuesta).length;
  const hoy = new Date().toDateString();
  const mensajesHoy = lista.flatMap((h) => h.mensajes).filter((m) => new Date(m.recibido_en).toDateString() === hoy).length;

  return (
    <main className="min-h-screen bg-[#0F1A1F] text-white">
      <header className="flex items-center gap-6 border-b border-white/10 px-6 py-4">
        <h1 className="text-lg font-bold">Mensajes</h1>
        <Dato n={lista.length} rotulo="conversaciones" />
        <Dato n={pendientes} rotulo="sin responder" destacado={pendientes > 0} />
        <Dato n={mensajesHoy} rotulo="hoy" />
        <form action={salir} className="ml-auto">
          <button className="text-sm text-white/50 hover:text-white">Salir</button>
        </form>
      </header>

      <div className="flex h-[calc(100vh-65px)]">
        <nav className="w-80 shrink-0 overflow-y-auto border-r border-white/10">
          {lista.length === 0 && <p className="p-6 text-sm text-white/40">Aún no te ha escrito nadie.</p>}
          {lista.map((h) => (
            <a
              key={h.token}
              href={`/panel?hilo=${h.token}`}
              className={`block border-b border-white/5 px-5 py-4 hover:bg-white/5 ${
                h.token === abierto?.token ? "bg-white/10" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                {h.esperaRespuesta && <span className="h-2 w-2 rounded-full bg-[#F0492E]" />}
                <span className="text-xs text-white/40">{cuando(h.ultimo.recibido_en)}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-white/80">{h.ultimo.texto}</p>
            </a>
          ))}
        </nav>

        {abierto && (
          <section className="flex flex-1 flex-col">
            <div className="border-b border-white/10 px-6 py-3 text-xs text-white/40">
              {abierto.mensajes.length} mensajes · versión {abierto.ultimo.version_app ?? "?"} ·{" "}
              {abierto.ultimo.rc_app_user_id ? `cliente ${abierto.ultimo.rc_app_user_id.slice(0, 12)}…` : "sin suscripción"}
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-6">
              {abierto.mensajes.map((m) => (
                <div key={m.id} className={`flex ${m.de === "joel" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                      m.de === "joel" ? "bg-[#F0492E] text-white" : "bg-white/10 text-white/90"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.texto}</p>
                    <p className="mt-1 text-[11px] opacity-50">{cuando(m.recibido_en)}</p>
                  </div>
                </div>
              ))}
            </div>

            <form action={enviarRespuesta} className="flex gap-3 border-t border-white/10 p-4">
              <input type="hidden" name="token" value={abierto.token} />
              <input
                name="texto"
                autoComplete="off"
                placeholder="Escribe tu respuesta…"
                className="flex-1 rounded-xl bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-white/30"
              />
              <button className="rounded-xl bg-[#F0492E] px-6 py-3 text-sm font-semibold">Enviar</button>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}

function Dato({ n, rotulo, destacado }: { n: number; rotulo: string; destacado?: boolean }) {
  return (
    <span className="text-sm">
      <b className={destacado ? "text-[#F0492E]" : ""}>{n}</b>{" "}
      <span className="text-white/40">{rotulo}</span>
    </span>
  );
}

function Puerta() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F1A1F]">
      <form action={entrar} className="w-72 space-y-3">
        <input
          name="clave"
          type="password"
          placeholder="Contraseña"
          className="w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30"
        />
        <button className="w-full rounded-xl bg-[#F0492E] px-4 py-3 text-sm font-semibold text-white">Entrar</button>
      </form>
    </main>
  );
}

function Aviso({ texto }: { texto: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F1A1F] p-8">
      <p className="max-w-lg text-sm text-white/60">{texto}</p>
    </main>
  );
}
