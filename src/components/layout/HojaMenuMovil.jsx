"use client";

import { useRouter } from "next/navigation";
import {
  ChartPie,
  ChevronRight,
  ListTodo,
  LogOut,
  Receipt,
  ScanLine,
  Settings,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/ui/Modal";
import { useSesion } from "@/context/SesionContext";

// Secciones que no caben en la barra inferior
const SECCIONES = [
  { href: "/panel/analisis", etiqueta: "Análisis de ventas", Icono: ChartPie, color: "#2563eb" },
  { href: "/panel/fiscal", etiqueta: "Facturación y caja", Icono: Receipt, color: "#0891b2" },
  { href: "/panel/tienda", etiqueta: "Tienda online", Icono: Store, color: "#0ea5e9" },
  { href: "/panel/deudores", etiqueta: "Clientes", Icono: Users, color: "#7c3aed" },
  { href: "/panel/pendientes", etiqueta: "Pendientes", Icono: ListTodo, color: "#f59e0b" },
  { href: "/panel/auditoria", etiqueta: "Auditoría", Icono: ShieldCheck, color: "#475569" },
  { href: "/panel/configuracion", etiqueta: "Configuración", Icono: Settings, color: "#6366f1" },
  { href: "/escaner", etiqueta: "Escáner de códigos", Icono: ScanLine, color: "#10b981" },
];

/**
 * Hoja inferior con el menú completo de la app móvil.
 * Se abre desde el botón "Menú" de la barra inferior o desde el avatar.
 */
export default function HojaMenuMovil({ abierto, onCerrar, perfil }) {
  const router = useRouter();
  const { cerrarSesion } = useSesion();

  const dias = Number(perfil?.diasLicencia ?? 0);

  function navegar(ruta) {
    onCerrar?.();
    router.push(ruta);
  }

  async function salir() {
    try {
      await cerrarSesion();
      onCerrar?.();
      toast.success("Sesión cerrada correctamente.");
      router.replace("/login");
    } catch {
      toast.error("No se pudo cerrar la sesión.");
    }
  }

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="Menú" bloqueado={false}>
      {/* Tarjeta de perfil */}
      <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[var(--borde)] bg-[var(--superficie-2)] p-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--primario)] text-sm font-extrabold text-white">
          {String(perfil?.nombreNegocio || "IN")
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((parte) => parte[0]?.toUpperCase())
            .join("")}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[var(--texto)]">
            {perfil?.nombreNegocio || "Mi negocio"}
          </p>
          <p className="truncate text-[11px] text-[var(--texto-suave)]">
            {perfil?.correo || ""}
          </p>
          <p className="mt-0.5 text-[10px] font-semibold text-[var(--primario)]">
            {dias > 0
              ? `Licencia: ${dias} día${dias === 1 ? "" : "s"}`
              : "Licencia vencida"}
          </p>
        </div>
      </div>

      {/* Lista de secciones */}
      <div className="overflow-hidden rounded-2xl border border-[var(--borde)]">
        {SECCIONES.map(({ href, etiqueta, Icono, color }, indice) => (
          <button
            key={href}
            type="button"
            onClick={() => navegar(href)}
            className={[
              "fila-tactil flex w-full items-center gap-3 px-4 py-3.5 text-left",
              indice > 0 ? "border-t border-[var(--borde)]" : "",
            ].join(" ")}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: color }}
            >
              <Icono className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </span>
            <span className="flex-1 truncate text-sm font-semibold text-[var(--texto)]">
              {etiqueta}
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--texto-tenue)]" />
          </button>
        ))}
      </div>

      {/* Cerrar sesión */}
      <button
        type="button"
        onClick={salir}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--peligro)]/30 bg-[var(--peligro-suave)] py-3 text-sm font-bold text-[var(--peligro)] transition active:scale-[0.98]"
      >
        <LogOut className="h-4 w-4" />
        Cerrar sesión
      </button>

      <p className="mt-3 text-center text-[10px] text-[var(--texto-tenue)]">
        InventaVen · Inventario, POS y análisis
      </p>
    </Modal>
  );
}
