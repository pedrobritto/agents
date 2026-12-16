import { formatPrice } from './format-price.js';

export function orderSummary(order) {
  const totalCents = order.subtotalCents - order.discountCents + order.shippingCents;

  return [
    `Subtotal: ${formatPrice(order.subtotalCents)}`,
    `Discount: ${formatPrice(order.discountCents)}`,
    `Shipping: ${formatPrice(order.shippingCents)}`,
    `Total: ${formatPrice(totalCents)}`,
  ].join('\n');
}
