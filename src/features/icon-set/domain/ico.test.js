import assert from 'node:assert/strict';
import { test } from 'node:test';
import { encodeIco } from './ico.js';

test('writes the directory and appends the PNG data', () => {
  const file = encodeIco([
    { size: 16, png: Uint8Array.of(1, 2, 3) },
    { size: 32, png: Uint8Array.of(4, 5) },
  ]);
  // prettier-ignore
  assert.deepEqual([...file], [
    0, 0, 1, 0, 2, 0,
    16, 16, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 38, 0, 0, 0,
    32, 32, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 41, 0, 0, 0,
    1, 2, 3, 4, 5,
  ]);
});
