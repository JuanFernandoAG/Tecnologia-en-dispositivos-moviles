"use client";

import { useEffect } from "react";

export function RegistrarSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((err) => {
        console.error("Error registrando Service Worker:", err);
      });
    }
  }, []);

  return null;
}
