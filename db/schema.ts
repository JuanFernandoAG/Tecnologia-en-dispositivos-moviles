import { pgTable, serial, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const notas = pgTable("notas", {
  id: serial("id").primaryKey(),
  titulo: text("titulo").notNull(),
  contenido: text("contenido").notNull(),
  creadaEn: timestamp("creada_en").defaultNow().notNull(),
  archivada: boolean("archivada").default(false).notNull(),
});

export type Nota = typeof notas.$inferSelect;
export type NuevaNota = typeof notas.$inferInsert;
