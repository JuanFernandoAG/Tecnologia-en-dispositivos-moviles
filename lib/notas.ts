import { eq, desc, or, ilike } from "drizzle-orm";
import { db } from "@/db";
import { notas, type Nota } from "@/db/schema";

export type { Nota };

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
  const texto = busqueda?.trim();

  if (!texto) {
    return await db.select().from(notas).orderBy(desc(notas.creadaEn));
  }

  // Escapa los comodines de SQL para que "%" se busque como un símbolo normal
  const seguro = texto.replace(/[\\%_]/g, "\\$&");
  const patron = `%${seguro}%`;

  return await db
    .select()
    .from(notas)
    .where(or(ilike(notas.titulo, patron), ilike(notas.contenido, patron)))
    .orderBy(desc(notas.creadaEn));
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const resultado = await db.select().from(notas).where(eq(notas.id, id));
  return resultado[0];
}