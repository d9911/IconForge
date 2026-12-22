import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findFileProblem, formatFileSize } from './image-file.js';

const MB = 1024 * 1024;

test('accepts images up to 10 MB', () => {
  assert.equal(findFileProblem({ type: 'image/png', size: 10 * MB }), null);
  assert.equal(findFileProblem({ type: 'image/png', size: 10 * MB + 1 }), 'fileTooLarge');
  assert.equal(findFileProblem({ type: 'application/pdf', size: 1 }), 'notAnImage');
});

test('formats the file size', () => {
  assert.equal(formatFileSize(512), '512 Bytes');
  assert.equal(formatFileSize(1536), '1.5 KB');
  assert.equal(formatFileSize(10 * MB), '10 MB');
});
