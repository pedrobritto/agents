import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cartTotalCents } from '../src/cart-total.js';

test('subtracts the discount', () => {
  assert.equal(cartTotalCents(2000, 10), 1800);
});

test('caps the discount at 50 percent', () => {
  assert.equal(cartTotalCents(2000, 80), 1000);
});
