import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice } from '../src/format-price.js';

test('shows dollars and cents', () => {
  assert.equal(formatPrice(1999), '$19.99');
});
