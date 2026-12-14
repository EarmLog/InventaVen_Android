/**
 * Badge de cantidad de stock con código de color.
 * - rojo  → crítico
 * - ámbar → bajo
 * - verde → disponible
 * - gris  → agotado
 */
export default function BadgeStock({
  cantidad = 0,
  umbralCritico = 3,
  umbralBajo = 10,
  className = "",
}) {
  const valor = Number(cantidad) || 0;

  let color = "var(--stock-ok)";
  let titulo = "Stock disponible";

  if (valor <= 0) {
    color = "var(--stock-sin)";
    titulo = "Agotado";
  } else if (valor <= umbralCritico) {
    color = "var(--stock-critico)";
    titulo = "Stock crítico";
  } else if (valor <= umbralBajo) {
    color = "var(--stock-bajo)";
    titulo = "Stock bajo";
  }

  return (
    <span
      className={`badge-stock ${className}`}
      style={{ backgroundColor: color }}
      title={titulo}
      aria-label={`${titulo}: ${valor}`}
    >
      {valor}
    </span>
  );
}
