/**
 * Redondea un monto a dos decimales (mitad hacia arriba),
 * compensando el error de representación de coma flotante.
 */
export function redondear2(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}
