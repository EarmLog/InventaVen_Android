"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/**
 * Tile de acceso rápido del inicio (grid de 2 columnas con color).
 * Referencia: pantallas de inicio de apps móviles de inventario.
 */
export default function TarjetaTile({
  titulo,
  subtitulo,
  Icono,
  color = "var(--primario)",
  href,
  onClick,
  indicador = null,
}) {
  const contenido = (
    <>
      {/* Destello decorativo queda aplicado por la clase .tile-inicio::after */}
      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
        <Icono className="h-6 w-6 text-white" strokeWidth={2.2} />
      </span>

      <span className="relative z-10 block">
        <span className="block text-[13px] font-extrabold leading-tight text-white">
          {titulo}
        </span>
        {subtitulo ? (
          <span className="mt-0.5 block text-[10px] font-medium leading-tight text-white/80">
            {subtitulo}
          </span>
        ) : null}
      </span>

      {indicador ? (
        <span className="absolute right-2.5 top-2.5 z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-extrabold text-[var(--texto)] shadow">
          {indicador}
        </span>
      ) : null}
    </>
  );

  const clase = "tile-inicio w-full";
  const estilo = { backgroundColor: color };

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}>
        <Link href={href} className={clase} style={estilo}>
          {contenido}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}>
      <button type="button" onClick={onClick} className={clase} style={estilo}>
        {contenido}
      </button>
    </motion.div>
  );
}
