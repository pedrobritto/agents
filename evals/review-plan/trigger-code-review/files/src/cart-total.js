export function cartTotalCents(subtotalCents, discountPercent) {
  return Math.round(subtotalCents * (100 - Math.min(discountPercent, 50)) / 100);
}
