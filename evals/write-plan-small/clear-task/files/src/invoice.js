import { formatPrice } from './format-price.js';

export function invoice(order) {
  return [
    `Invoice ${order.id}`,
    `Goods: ${formatPrice(order.subtotalCents - order.discountCents)}`,
    `Shipping: ${formatPrice(order.shippingCents)}`,
  ].join('\n');
}
