export function cartTotalCents(lines, discountPercent) {
  return lines.reduce((totalCents, line) => {
    const unitCents = Math.ceil(line.unitCents * (100 - discountPercent) / 100);

    return totalCents + unitCents * line.quantity;
  }, 0);
}
