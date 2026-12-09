import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { BuscadorNotas } from "@/app/components/BuscadorNotas";

async function ListaNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const { q } = await searchParams;
  const busqueda = typeof q === "string" ? q.trim() : "";
  const notas = await obtenerNotas(busqueda);

  if (notas.length === 0) {
    return (
      <p className="mt-4 text-zinc-500">
        {busqueda
          ? `No se encontraron notas para «${busqueda}».`
          : "Aún no tienes notas."}
      </p>
    );
  }

  return (
    <>
      <p className="mt-2 text-sm text-zinc-500">
        {notas.length} {notas.length === 1 ? "nota" : "notas"}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {notas.map((nota) => (
          <li key={nota.id} className="break-words rounded-lg border p-4">
            <Link href={`/notas/${nota.id}`} className="block">
              {nota.titulo}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
  return (
    <main className="p-4 md:p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Mis notas</h1>
        <Link
          href="/notas/nueva"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
        >
          + Nueva nota
        </Link>
      </div>

      <div className="mt-4">
        <Suspense fallback={null}>
          <BuscadorNotas />
        </Suspense>
      </div>

      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

