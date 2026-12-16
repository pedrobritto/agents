export function orderTotalCents(subtotalCents, taxPercent) {
  return Math.round(subtotalCents * (100 + taxPercent) / 100);
}
