import Link from "next/link";
import { crearNota } from "@/lib/actions";
import { BotonUbicacion } from "../../components/BotonUbicacion";

export default function NuevaNotaPage() {
  return (
    <main className="mx-auto max-w-xl p-4 md:p-8">
      <h1 className="text-3xl font-bold">Nueva nota</h1>
      <form action={crearNota} className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="titulo" className="text-sm font-medium">
            Título
          </label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            required
            placeholder="Ej. Configurar servidor"
            className="rounded-lg border bg-transparent p-2.5"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="contenido" className="text-sm font-medium">
              Contenido
            </label>
            <BotonUbicacion />
          </div>
          <textarea
            id="contenido"
            name="contenido"
            rows={5}
            required
            placeholder="Escribe aquí el detalle de la nota..."
            className="rounded-lg border bg-transparent p-2.5"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-white px-4 py-2 font-medium text-black hover:bg-zinc-200"
          >
            Guardar nota
          </button>
          <Link
            href="/notas"
            className="rounded-lg border px-4 py-2 hover:bg-zinc-900"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </main>
  );
}
