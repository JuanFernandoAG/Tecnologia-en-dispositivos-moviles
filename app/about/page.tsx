export default function AcercaDePage() {
  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <h1 className="text-3xl font-bold">Acerca de</h1>
      <p className="mt-4 text-zinc-300">
        Aplicación de gestión de notas desarrollada con Next.js (App Router),
        PostgreSQL 17 y Drizzle ORM.
      </p>
      <p className="mt-2 text-sm text-zinc-400">
        Permite crear, consultar, editar y eliminar notas persistentes en base de datos.
      </p>
    </main>
  );
}
