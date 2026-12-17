import { cartTotalCents } from './cart-total.js';
import { formatPrice } from './format-price.js';

export function cartView(cart) {
  return `Total: ${formatPrice(cartTotalCents(cart.lines, cart.discountPercent))}`;
}
