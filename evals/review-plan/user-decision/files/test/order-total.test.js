import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orderTotalCents } from '../src/order-total.js';

test('adds tax', () => {
  assert.equal(orderTotalCents(2000, 10), 2200);
});
