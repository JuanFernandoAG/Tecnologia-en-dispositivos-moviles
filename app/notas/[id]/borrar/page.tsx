import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { eliminarNota } from "@/lib/actions";

async function Confirmacion({
  params,
}: {
  params: PageProps<"/notas/[id]/borrar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));
  if (!nota) notFound();

  return (
    <>
      <p className="mt-4">
        ¿Seguro que quieres borrar la nota <strong>{nota.titulo}</strong>?
      </p>
      <form
        action={eliminarNota.bind(null, nota.id)}
        className="mt-4 flex gap-3"
      >
        <button
          type="submit"
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Sí, borrar
        </button>
        <Link href={`/notas/${nota.id}`} className="rounded border px-4 py-2">
          Cancelar
        </Link>
      </form>
    </>
  );
}

export default function BorrarPage({
  params,
}: PageProps<"/notas/[id]/borrar">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Borrar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando...</p>}>
        <Confirmacion params={params} />
      </Suspense>
    </main>
  );
}