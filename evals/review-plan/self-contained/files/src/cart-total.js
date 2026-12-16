export function cartTotalCents(subtotalCents, discountPercent) {
  return Math.round(subtotalCents * (100 - discountPercent) / 100);
}
