/**
 * Arrondit un montant monétaire à 2 décimales de manière déterministe
 * (protégé contre les dérives flottantes IEEE 754 et les valeurs non finies).
 */
export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Additionne une liste de montants monétaires en retournant un total arrondi à 2 décimales.
 */
export function sumCurrency(values: number[]): number {
  return roundCurrency(
    values.reduce((acc, item) => acc + (Number.isFinite(item) ? item : 0), 0)
  );
}
