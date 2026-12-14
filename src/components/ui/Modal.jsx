"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";

const ANCHOS = {
  sm: "sm:max-w-md",
  md: "sm:max-w-xl",
  lg: "sm:max-w-3xl",
  xl: "sm:max-w-5xl",
  "2xl": "sm:max-w-6xl",
};

/**
 * Hoja inferior (bottom sheet) universal para móvil.
 * - En móvil aparece pegada al fondo con esquinas superiores redondeadas.
 * - En pantallas grandes se centra como un modal convencional.
 * - Se puede cerrar arrastrando hacia abajo, tocando el fondo o con Escape.
 * - Nunca usa autofocus automático: el teclado solo aparece si el usuario toca un campo.
 */
export default function Modal({
  abierto,
  onCerrar,
  titulo,
  descripcion,
  children,
  ancho = "md",
  pie = null,
  bloqueado = false,
  claseContenido = "",
}) {
  const [montado, setMontado] = useState(false);
  const [desplazamiento, setDesplazamiento] = useState(0);
  const arrastre = useRef(null);

  useEffect(() => {
    setMontado(true);
  }, []);

  // Reinicia el arrastre cada vez que se abre
  useEffect(() => {
    if (abierto) setDesplazamiento(0);
  }, [abierto]);

  // Bloquea el scroll del fondo y permite cerrar con Escape
  useEffect(() => {
    if (!abierto) return undefined;
    const manejarTecla = (evento) => {
      if (evento.key === "Escape" && !bloqueado) onCerrar?.();
    };
    document.addEventListener("keydown", manejarTecla);
    const overflowOriginal = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", manejarTecla);
      document.body.style.overflow = overflowOriginal;
    };
  }, [abierto, bloqueado, onCerrar]);

  // Arrastre hacia abajo para cerrar (solo desde el tirador/cabecera)
  function alIniciarArrastre(evento) {
    if (bloqueado) return;
    arrastre.current = evento.clientY;
    evento.currentTarget.setPointerCapture?.(evento.pointerId);
  }

  function alArrastrar(evento) {
    if (arrastre.current == null) return;
    const delta = evento.clientY - arrastre.current;
    if (delta > 0) setDesplazamiento(delta);
  }

  function alSoltar() {
    if (arrastre.current == null) return;
    arrastre.current = null;
    if (desplazamiento > 90) onCerrar?.();
    else setDesplazamiento(0);
  }

  if (!montado || !abierto) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget && !bloqueado) onCerrar?.();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={titulo || "Ventana"}
    >
      <div
        className={[
          "hoja flex w-full flex-col overflow-hidden rounded-t-3xl border border-[var(--borde)] bg-[var(--superficie)] shadow-[var(--sombra-alta)]",
          "max-h-[88dvh] sm:my-auto sm:max-h-[85vh] sm:w-[95vw] sm:rounded-2xl",
          ANCHOS[ancho] || ANCHOS.md,
          claseContenido,
        ].join(" ")}
        style={{
          transform: desplazamiento ? `translateY(${desplazamiento}px)` : undefined,
          transition: arrastre.current == null ? "transform 240ms cubic-bezier(0.22,1,0.36,1)" : "none",
        }}
      >
        {/* Tirador visual + cabecera arrastrable */}
        <div
          className="shrink-0 cursor-grab touch-none select-none active:cursor-grabbing"
          onPointerDown={alIniciarArrastre}
          onPointerMove={alArrastrar}
          onPointerUp={alSoltar}
          onPointerCancel={alSoltar}
        >
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <span className="h-1.5 w-11 rounded-full bg-[var(--borde-fuerte)]" />
          </div>

          <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-1 sm:pt-4">
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight text-[var(--texto)] sm:text-lg">
                {titulo}
              </h2>
              {descripcion ? (
                <p className="mt-0.5 text-xs leading-snug text-[var(--texto-suave)]">
                  {descripcion}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => !bloqueado && onCerrar?.()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--superficie-3)] text-[var(--texto-suave)] transition active:scale-95 disabled:opacity-40"
              aria-label="Cerrar"
              disabled={bloqueado}
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Contenido con scroll propio */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
          {children}
        </div>

        {/* Pie fijo: siempre visible por encima de la navegación inferior */}
        {pie ? (
          <div className="shrink-0 border-t border-[var(--borde)] bg-[var(--superficie-2)] px-5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] [&>button]:flex-1 [&>a]:flex-1 sm:flex sm:flex-wrap sm:justify-end sm:gap-2 sm:pb-3">
            {pie}
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  );
}
