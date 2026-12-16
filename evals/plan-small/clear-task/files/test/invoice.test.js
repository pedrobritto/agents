import assert from 'node:assert/strict';
import { test } from 'node:test';
import { invoice } from '../src/invoice.js';

test('shows goods and shipping', () => {
  const order = { id: 'A1', subtotalCents: 2000, discountCents: 500, shippingCents: 0 };

  assert.equal(invoice(order), 'Invoice A1\nGoods: $15.00\nShipping: $0.00');
});
