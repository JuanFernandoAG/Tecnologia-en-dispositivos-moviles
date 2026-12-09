"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [texto, setTexto] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    const espera = setTimeout(() => {
      const params = new URLSearchParams();
      if (texto.trim()) params.set("q", texto.trim());
      const url = params.toString() ? `${pathname}?${params}` : pathname;
      router.replace(url);
    }, 300);

    return () => clearTimeout(espera);
  }, [texto, pathname, router]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Buscar notas..."
      className="w-full rounded border p-2"
    />
  );
}