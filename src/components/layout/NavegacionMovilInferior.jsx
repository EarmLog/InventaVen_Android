"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Boxes, ScanBarcode, Users, Menu } from "lucide-react";
import { motion } from "framer-motion";

const ENLACES_MOVILES = [
  { href: "/panel", etiqueta: "Panel", Icono: LayoutDashboard },
  { href: "/panel/inventario", etiqueta: "Inventario", Icono: Boxes },
  { href: "/panel/pos", etiqueta: "POS", Icono: ScanBarcode },
  { href: "/panel/deudas-pendientes", etiqueta: "Deudas", Icono: Users },
];

export default function NavegacionMovilInferior({ onAbrirMenu }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación móvil inferior" className="fixed bottom-0 left-0 right-0 z-40 block max-w-md mx-auto">
      <div className="mx-2 mb-2 rounded-3xl border border-[var(--borde)] bg-[var(--superficie)]/90 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-around">
          {ENLACES_MOVILES.map(({ href, etiqueta, Icono }) => {
            const activo = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-col items-center justify-center p-2 text-xs font-medium transition-colors"
              >
                {activo && (
                  <motion.div
                    layoutId="tuboActivoMovil"
                    className="absolute inset-0 rounded-2xl bg-[var(--primario)]/15 border border-[var(--primario)]/30"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <div
                  className={[
                    "relative flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-200",
                    activo
                      ? "bg-[var(--primario)] text-white shadow-lg shadow-[var(--primario)]/30 scale-105"
                      : "text-[var(--texto-suave)] hover:bg-[var(--borde)]/40 hover:text-[var(--texto)]",
                  ].join(" ")}
                >
                  <Icono className="h-5 w-5" />
                </div>
                <span
                  className={[
                    "mt-1 text-[11px] font-semibold transition-colors",
                    activo ? "text-[var(--primario)] font-bold" : "text-[var(--texto-suave)]",
                  ].join(" ")}
                >
                  {etiqueta}
                </span>
              </Link>
            );
          })}

          <button
            onClick={onAbrirMenu}
            type="button"
            className="relative flex flex-col items-center justify-center p-2 text-xs font-medium text-[var(--texto-suave)] hover:text-[var(--texto)] transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--borde)]/40 text-[var(--texto)] hover:bg-[var(--borde)] transition-all">
              <Menu className="h-5 w-5" />
            </div>
            <span className="mt-1 text-[11px] font-semibold text-[var(--texto-suave)]">Menú</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
