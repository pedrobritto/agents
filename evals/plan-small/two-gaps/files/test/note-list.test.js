import assert from 'node:assert/strict';
import { test } from 'node:test';
import { noteList } from '../src/note-list.js';

test('lists each note', () => {
  assert.deepEqual(noteList([{ title: 'Groceries', editedAt: '2026-03-01' }]), ['Groceries (edited 2026-03-01)']);
});
