"use client";

import { usePathname } from "next/navigation";
import { DollarSign, Moon, RefreshCw, Sun } from "lucide-react";
import { useTasa } from "@/context/TasaContext";
import { useTema } from "@/context/TemaContext";
import InterruptorConexion from "@/components/ui/InterruptorConexion";
import { formatearFechaHora, formatearVes } from "@/lib/utilidades/formato";

// Títulos de cada sección del panel móvil
const TITULOS = {
  "/panel": "Inicio",
  "/panel/inventario": "Inventario",
  "/panel/pos": "Punto de venta",
  "/panel/deudas-pendientes": "Deudas",
  "/panel/deudores": "Clientes",
  "/panel/pendientes": "Pendientes",
  "/panel/analisis": "Análisis",
  "/panel/fiscal": "Facturación",
  "/panel/tienda": "Tienda online",
  "/panel/auditoria": "Auditoría",
  "/panel/configuracion": "Configuración",
};

function iniciales(nombre) {
  return String(nombre || "IN")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join("");
}

/**
 * Barra superior exclusiva para móvil.
 * Sin botón de hamburguesa: la navegación vive en la barra inferior.
 */
export default function AppBarMovil({ perfil, onAbrirPerfil }) {
  const pathname = usePathname();
  const { tasa, cargandoTasa, fechaTasa, refrescarTasa } = useTasa();
  const { tema, alternarTema } = useTema();

  const dias = Number(perfil?.diasLicencia ?? 0);
  const titulo = TITULOS[pathname] || "InventaVen";

  return (
    <header className="sticky top-0 z-30 bg-[var(--barra-app)] text-[var(--barra-app-texto)] shadow-md">
      <div className="flex min-h-14 items-center gap-2 px-3 py-2">
        {/* Bloque de título */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold leading-tight tracking-tight">
            {titulo}
          </p>
          <p className="truncate text-[11px] leading-tight text-white/75">
            {perfil?.nombreNegocio || "Mi negocio"}
            {dias > 0 ? ` · ${dias} día${dias === 1 ? "" : "s"}` : " · Licencia vencida"}
          </p>
        </div>

        {/* Chip de tasa del dólar */}
        <button
          type="button"
          onClick={() => refrescarTasa?.()}
          className="flex shrink-0 items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2.5 py-1.5 text-[11px] font-bold transition active:scale-95"
          title={
            fechaTasa
              ? `Tasa actualizada: ${formatearFechaHora(fechaTasa)}`
              : "Actualizar tasa del dólar"
          }
        >
          <DollarSign className="h-3.5 w-3.5" />
          {cargandoTasa && !tasa ? (
            <span className="text-white/70">...</span>
          ) : tasa > 0 ? (
            <span>{formatearVes(tasa)}</span>
          ) : (
            <span>Sin tasa</span>
          )}
          <RefreshCw
            className={[
              "h-3 w-3 text-white/70",
              cargandoTasa ? "animate-spin" : "",
            ].join(" ")}
          />
        </button>

        {/* Estado de conexión (versión compacta) */}
        <InterruptorConexion compacto />

        {/* Cambio de tema */}
        <button
          type="button"
          onClick={alternarTema}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 transition active:scale-95"
          aria-label={tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro"}
        >
          {tema === "oscuro" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        {/* Avatar: abre el menú de perfil */}
        <button
          type="button"
          onClick={onAbrirPerfil}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-[var(--primario-fuerte)] transition active:scale-95"
          aria-label="Abrir menú de perfil"
        >
          {iniciales(perfil?.nombreNegocio)}
        </button>
      </div>
    </header>
  );
}
