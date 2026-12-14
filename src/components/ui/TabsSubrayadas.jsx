"use client";

import { motion } from "framer-motion";

/**
 * Navegación por pestañas con indicador de subrayado animado.
 * Referencia: barra de tabs de apps Android (DETALLES / CALCULADORA / HISTORIAL).
 *
 * @param {{ id: string, etiqueta: string }[]} opciones
 * @param {string} activo
 * @param {(id: string) => void} onChange
 */
export default function TabsSubrayadas({ opciones = [], activo, onChange }) {
  return (
    <div
      role="tablist"
      className="flex gap-1 overflow-x-auto border-b border-[var(--borde)]"
      style={{ scrollbarWidth: "none" }}
    >
      {opciones.map(({ id, etiqueta }) => {
        const estaActivo = id === activo;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={estaActivo}
            onClick={() => onChange?.(id)}
            className={[
              "relative shrink-0 px-4 py-3 text-[13px] font-bold transition-colors",
              estaActivo
                ? "text-[var(--primario)]"
                : "text-[var(--texto-suave)] hover:text-[var(--texto)]",
            ].join(" ")}
          >
            {etiqueta}
            {estaActivo ? (
              <motion.span
                layoutId="subrayadoActivo"
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--primario)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
