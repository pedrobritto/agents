import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sessionList } from '../src/session-list.js';

test('lists each session', () => {
  const sessions = [{ device: 'Laptop', createdAt: '2026-01-05', lastSeenAt: '2026-03-01' }];

  assert.deepEqual(sessionList(sessions), ['Laptop (last seen 2026-03-01)']);
});
