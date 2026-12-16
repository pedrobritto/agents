import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orderResponse } from '../src/order-response.js';

test('adds shipping to the total', () => {
  assert.deepEqual(orderResponse({ id: 'A1', subtotalCents: 2000, shippingCents: 500 }), { id: 'A1', total: 2500 });
});
