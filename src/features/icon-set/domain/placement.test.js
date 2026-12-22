import assert from 'node:assert/strict';
import { test } from 'node:test';
import { placeImage } from './placement.js';

test('a square image fills the area inside the padding', () => {
  assert.deepEqual(placeImage({ width: 300, height: 300 }, 100, 10), { x: 10, y: 10, width: 80, height: 80 });
});

test('a wide image keeps its proportions and is centred', () => {
  assert.deepEqual(placeImage({ width: 400, height: 200 }, 100, 10), { x: 10, y: 30, width: 80, height: 40 });
});

test('an image without dimensions is drawn as a square', () => {
  assert.deepEqual(placeImage({ width: 0, height: 0 }, 100, 0), { x: 0, y: 0, width: 100, height: 100 });
});
