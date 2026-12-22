import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../../', import.meta.url);

test('the service worker caches every published file of src/', () => {
  const listed = [...readFileSync(new URL('sw.js', root), 'utf8').matchAll(/'\.\/(src\/[^']+)'/g)].map((match) => match[1]);
  const published = readdirSync(new URL('src/', root), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !/(\.test\.js|^OFL\.txt|^\.DS_Store)$/.test(entry.name))
    .map((entry) => `${entry.parentPath}/${entry.name}`.replaceAll('\\', '/'))
    .map((path) => path.slice(path.lastIndexOf('/src/') + 1).replaceAll('//', '/'));
  assert.deepEqual(listed.toSorted(), published.toSorted());
});
