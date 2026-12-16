import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cartView } from '../src/cart-view.js';

test('shows the discounted total', () => {
  const cart = { lines: [{ unitCents: 1000, quantity: 2 }], discountPercent: 10 };

  assert.equal(cartView(cart), 'Total: $18.00');
});
