import { cartTotalCents } from './cart-total.js';

export function cartView(cart) {
  return `Total: $${(cartTotalCents(cart.subtotalCents, cart.discountPercent) / 100).toFixed(2)}`;
}
