"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { notas } from "@/db/schema";

export async function crearNota(formData: FormData) {
  const titulo = String(formData.get("titulo") ?? "").trim();
  const contenido = String(formData.get("contenido") ?? "").trim();

  if (!titulo || !contenido) return;

  await db.insert(notas).values({
    titulo,
    contenido,
  });

  revalidatePath("/notas");
  redirect("/notas");
}

export async function actualizarNota(id: number, formData: FormData) {
  if (!Number.isInteger(id)) throw new Error("Id inválido");

  const titulo = String(formData.get("titulo") ?? "").trim();
  const contenido = String(formData.get("contenido") ?? "").trim();

  if (!titulo || !contenido) return;

  await db
    .update(notas)
    .set({ titulo, contenido })
    .where(eq(notas.id, id));

  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function eliminarNota(id: number) {
  if (!Number.isInteger(id)) throw new Error("Id inválido");

  await db.delete(notas).where(eq(notas.id, id));

  revalidatePath("/notas");
  redirect("/notas");
}