import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orderSummary } from '../src/order-summary.js';

test('shows every amount', () => {
  const order = { subtotalCents: 2000, discountCents: 0, shippingCents: 0 };

  assert.equal(orderSummary(order), 'Subtotal: $20.00\nDiscount: $0.00\nShipping: $0.00\nTotal: $20.00');
});
