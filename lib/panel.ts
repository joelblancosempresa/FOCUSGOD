// Lee y escribe los mensajes de la app con la clave de servicio.
// Solo corre en el servidor: la clave nunca llega al navegador.
const URL_BASE = process.env.SUPABASE_URL ?? "https://qncfjtdjfqascvbxuvvc.supabase.co";
const CLAVE = process.env.SUPABASE_SERVICE_KEY ?? "";

export type Mensaje = {
  id: string;
  de: "usuario" | "joel";
  texto: string;
  recibido_en: string;
  hilo_token: string;
  rc_app_user_id: string | null;
  version_app: string | null;
};

export type Hilo = {
  token: string;
  ultimo: Mensaje;
  mensajes: Mensaje[];
  esperaRespuesta: boolean;
};

async function api(ruta: string, init?: RequestInit) {
  const r = await fetch(`${URL_BASE}/rest/v1/${ruta}`, {
    ...init,
    headers: {
      apikey: CLAVE,
      Authorization: `Bearer ${CLAVE}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
  return r;
}

/// Todas las conversaciones, la que espera respuesta primero.
export async function hilos(): Promise<Hilo[]> {
  const r = await api("mensajes?select=*&order=recibido_en.desc&limit=2000");
  const filas: Mensaje[] = await r.json();

  const porToken = new Map<string, Mensaje[]>();
  for (const m of filas) {
    const lista = porToken.get(m.hilo_token) ?? [];
    lista.push(m);
    porToken.set(m.hilo_token, lista);
  }

  return Array.from(porToken.entries())
    .map(([token, lista]) => {
      const mensajes = lista.slice().reverse(); // viejo → nuevo
      const ultimo = mensajes[mensajes.length - 1];
      return { token, mensajes, ultimo, esperaRespuesta: ultimo.de === "usuario" };
    })
    .sort((a, b) => {
      if (a.esperaRespuesta !== b.esperaRespuesta) return a.esperaRespuesta ? -1 : 1;
      return b.ultimo.recibido_en.localeCompare(a.ultimo.recibido_en);
    });
}

export async function responder(token: string, texto: string) {
  await api("mensajes", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ texto, hilo_token: token, de: "joel" }),
  });
}

export const hayClave = () => CLAVE.length > 0;
