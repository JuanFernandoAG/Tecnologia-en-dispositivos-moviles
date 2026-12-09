"use client";

import { useState } from "react";

interface BotonUbicacionProps {
  onAgregarTexto?: (texto: string) => void;
}

export function BotonUbicacion({ onAgregarTexto }: BotonUbicacionProps) {
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const agregarUbicacion = () => {
    if (!("geolocation" in navigator)) {
      alert("Tu navegador no soporta geolocalización.");
      return;
    }

    setCargando(true);
    setMensaje("Obteniendo ubicación...");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const enlace = `https://www.google.com/maps?q=${lat},${lng}`;
        const textoUbicacion = `\n\nUbicación: ${lat}, ${lng}\nMapa: ${enlace}`;

        if (onAgregarTexto) {
          onAgregarTexto(textoUbicacion);
        } else {
          const textarea = document.querySelector(
            'textarea[name="contenido"]'
          ) as HTMLTextAreaElement | null;

          if (textarea) {
            textarea.value = textarea.value
              ? `${textarea.value}${textoUbicacion}`
              : textoUbicacion.trim();
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
            textarea.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }

        setMensaje("Ubicación agregada.");
        setCargando(false);
      },
      (err) => {
        const textoError = `Error (${err.code}): ${err.message}`;
        setMensaje(textoError);
        alert(`No se pudo obtener la ubicación: ${err.message}`);
        setCargando(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={agregarUbicacion}
        disabled={cargando}
        className="rounded border border-neutral-700 px-3 py-1.5 text-sm text-neutral-200 hover:bg-neutral-800 disabled:opacity-50"
      >
        {cargando ? "Obteniendo ubicación..." : "Agregar ubicación actual"}
      </button>
      {mensaje && <span className="text-xs text-neutral-400">{mensaje}</span>}
    </div>
  );
}