import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { actualizarNota } from "@/lib/actions";

async function Formulario({
  params,
}: {
  params: PageProps<"/notas/[id]/editar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));
  if (!nota) notFound();

  return (
    <form
      action={actualizarNota.bind(null, nota.id)}
      className="mt-4 flex max-w-xl flex-col gap-4"
    >
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={nota.titulo}
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={nota.contenido}
        className="rounded border p-2"
      />
      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Guardar cambios
        </button>
        <Link href={`/notas/${nota.id}`} className="rounded border px-4 py-2">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

export default function EditarPage({
  params,
}: PageProps<"/notas/[id]/editar">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Editar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando...</p>}>
        <Formulario params={params} />
      </Suspense>
    </main>
  );
}