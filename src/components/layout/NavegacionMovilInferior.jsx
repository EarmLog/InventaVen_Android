"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Boxes, ScanBarcode, Users, Menu, Receipt } from "lucide-react";
import { motion } from "framer-motion";

// Accesos fijos de la barra inferior
const ENLACES_MOVILES = [
  { href: "/panel", etiqueta: "Panel", Icono: LayoutDashboard },
  { href: "/panel/inventario", etiqueta: "Inventario", Icono: Boxes },
  { href: "/panel/pos", etiqueta: "POS", Icono: ScanBarcode },
  { href: "/panel/fiscal", etiqueta: "Facturación", Icono: Receipt },
  { href: "/panel/deudas-pendientes", etiqueta: "Deudas", Icono: Users },
];

/**
 * Barra de navegación inferior exclusiva para móvil.
 * Iconos minimalistas con etiqueta y píldora activa animada.
 */
export default function NavegacionMovilInferior({ onAbrirMenu }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="barra-segura fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--borde)] bg-[var(--superficie)]/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pt-1.5 pb-1">
        {ENLACES_MOVILES.map(({ href, etiqueta, Icono }) => {
          const activo = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={activo ? "page" : undefined}
              className="relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 transition-transform active:scale-95"
            >
              <span
                className={[
                  "relative flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200",
                  activo ? "bg-[var(--primario)]/15" : "",
                ].join(" ")}
              >
                {activo ? (
                  <motion.span
                    layoutId="pastillaActivaMovil"
                    className="absolute h-8 w-14 rounded-full bg-[var(--primario)]"
                    transition={{ type: "spring", stiffness: 480, damping: 34 }}
                  />
                ) : null}
                <Icono
                  className={[
                    "relative h-5 w-5 transition-colors duration-200",
                    activo ? "text-white" : "text-[var(--texto-suave)]",
                  ].join(" ")}
                  strokeWidth={activo ? 2.4 : 2}
                />
              </span>
              <span
                className={[
                  "text-[10px] font-semibold leading-none transition-colors",
                  activo ? "text-[var(--primario)]" : "text-[var(--texto-suave)]",
                ].join(" ")}
              >
                {etiqueta}
              </span>
            </Link>
          );
        })}

        {/* Menú: abre la hoja con todas las secciones restantes */}
        <button
          type="button"
          onClick={onAbrirMenu}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 transition-transform active:scale-95"
        >
          <span className="flex h-8 w-14 items-center justify-center rounded-full">
            <Menu className="h-5 w-5 text-[var(--texto-suave)]" strokeWidth={2} />
          </span>
          <span className="text-[10px] font-semibold leading-none text-[var(--texto-suave)]">
            Menú
          </span>
        </button>
      </div>
    </nav>
  );
}
