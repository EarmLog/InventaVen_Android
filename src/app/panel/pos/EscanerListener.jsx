"use client";

import { useEffect } from "react";

export default function EscanerListener({ onAgregarCodigo }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const codigo = sessionStorage.getItem("inventaven-escaner-codigo");
    if (codigo) {
      sessionStorage.removeItem("inventaven-escaner-codigo");
      onAgregarCodigo?.(codigo);
    }
  }, [onAgregarCodigo]);

  return null;
}
