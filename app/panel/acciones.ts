"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { responder } from "@/lib/panel";

const GALLETA = "panel_ok";

export async function entrar(formData: FormData) {
  const clave = String(formData.get("clave") ?? "");
  if (clave && clave === process.env.PANEL_CLAVE) {
    cookies().set(GALLETA, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  revalidatePath("/panel");
}

export async function salir() {
  cookies().delete(GALLETA);
  revalidatePath("/panel");
}

export async function enviarRespuesta(formData: FormData) {
  if (cookies().get(GALLETA)?.value !== "1") return;
  const token = String(formData.get("token") ?? "");
  const texto = String(formData.get("texto") ?? "").trim();
  if (!token || !texto) return;
  await responder(token, texto.slice(0, 2000));
  revalidatePath("/panel");
}

export const estaDentro = async () => cookies().get(GALLETA)?.value === "1";
