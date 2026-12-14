"use client";

import { Check, Delete, Plus } from "lucide-react";

/**
 * Teclado numérico dedicado para cantidades, cobros y cálculos.
 * Referencia: teclado numérico de apps de inventario (sin foco automático
 * en campos de texto: el usuario teclea aquí, no con el teclado del sistema).
 *
 * @param {string} valor  - Valor actual como texto (para conservar decimales)
 * @param {(v: string) => void} onChange
 * @param {() => void} [onConfirmar] - Si se pasa, muestra la tecla de acción
 */
export default function TecladoNumerico({
  valor = "",
  onChange,
  onConfirmar,
  etiquetaConfirmar = "Listo",
  incremento = 1,
  mostrarIncremento = true,
}) {
  function presionar(tecla) {
    let nuevo = String(valor ?? "");

    if (tecla === "borrar") {
      nuevo = nuevo.slice(0, -1);
    } else if (tecla === "limpiar") {
      nuevo = "";
    } else if (tecla === "incremento") {
      const actual = Number(nuevo) || 0;
      nuevo = String(Math.max(0, actual + incremento));
    } else if (tecla === "decimal") {
      if (nuevo.includes(".")) return;
      nuevo = nuevo === "" ? "0." : nuevo + ".";
    } else if (tecla === "doble-cero") {
      if (nuevo === "" || nuevo === "0") return;
      nuevo = nuevo + "00";
    } else {
      // Dígito normal
      if (nuevo === "0") nuevo = "";
      nuevo = nuevo + tecla;
    }

    onChange?.(nuevo);
  }

  const teclas = [
    ["7", "8", "9", "borrar"],
    ["4", "5", "6", "doble-cero"],
    ["1", "2", "3", "decimal"],
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {teclas.map((fila) =>
        fila.map((tecla) => (
          <button
            key={tecla}
            type="button"
            onClick={() => presionar(tecla)}
            className="flex h-14 items-center justify-center rounded-xl border border-[var(--borde)] bg-[var(--superficie-2)] text-xl font-bold text-[var(--texto)] transition active:scale-95 active:bg-[var(--superficie-3)]"
            aria-label={tecla === "borrar" ? "Borrar último dígito" : tecla}
          >
            {tecla === "borrar" ? (
              <Delete className="h-5 w-5 text-[var(--texto-suave)]" />
            ) : tecla === "doble-cero" ? (
              <span className="text-base">00</span>
            ) : (
              tecla
            )}
          </button>
        ))
      )}

      {/* Fila final: 0, +1 y acción */}
      <button
        type="button"
        onClick={() => presionar("0")}
        className="col-span-2 flex h-14 items-center justify-center rounded-xl border border-[var(--borde)] bg-[var(--superficie-2)] text-xl font-bold text-[var(--texto)] transition active:scale-95 active:bg-[var(--superficie-3)]"
      >
        0
      </button>

      {mostrarIncremento ? (
        <button
          type="button"
          onClick={() => presionar("incremento")}
          className="flex h-14 items-center justify-center rounded-xl border border-[var(--primario)]/30 bg-[var(--primario-suave)] text-[var(--primario)] transition active:scale-95"
          aria-label={`Aumentar en ${incremento}`}
        >
          <Plus className="h-5 w-5" />
          <span className="ml-0.5 text-sm font-extrabold">{incremento}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => presionar("limpiar")}
          className="flex h-14 items-center justify-center rounded-xl border border-[var(--borde)] bg-[var(--superficie-2)] text-sm font-bold text-[var(--texto-suave)] transition active:scale-95"
        >
          C
        </button>
      )}

      {onConfirmar ? (
        <button
          type="button"
          onClick={onConfirmar}
          className="flex h-14 items-center justify-center rounded-xl bg-[var(--primario)] text-sm font-extrabold uppercase tracking-wide text-white transition active:scale-95"
        >
          <Check className="mr-1 h-5 w-5" />
          {etiquetaConfirmar}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => presionar("limpiar")}
          className="flex h-14 items-center justify-center rounded-xl border border-[var(--borde)] bg-[var(--superficie-2)] text-sm font-bold text-[var(--texto-suave)] transition active:scale-95"
        >
          C
        </button>
      )}
    </div>
  );
}
