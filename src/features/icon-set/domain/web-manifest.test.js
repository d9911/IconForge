import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FULL_SET, MINIMAL_SET } from './icon-sizes.js';
import { createWebManifest } from './web-manifest.js';

const settings = { appName: 'Notes', shortName: 'N', themeColor: '#111111', backgroundColor: '#eeeeee' };

test('describes the application and every generated icon', () => {
  const manifest = createWebManifest(settings, FULL_SET);
  assert.equal(manifest.name, 'Notes');
  assert.equal(manifest.theme_color, '#111111');
  assert.equal(manifest.icons.length, FULL_SET.length);
  assert.equal(manifest.icons[0].src, 'icons/icon-16x16.png');
});

for (const [name, sizes] of Object.entries({ FULL_SET, MINIMAL_SET })) {
  test(`${name}: shortcuts use only generated icons`, () => {
    const { icons, shortcuts = [] } = createWebManifest(settings, sizes);
    const files = new Set(icons.map((icon) => icon.src));
    assert.ok(shortcuts.flatMap((shortcut) => shortcut.icons).every((icon) => files.has(icon.src)));
  });
}
