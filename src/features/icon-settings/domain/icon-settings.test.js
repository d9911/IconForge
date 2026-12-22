import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_SETTINGS, parseSettings } from './icon-settings.js';

test('nothing saved or damaged JSON gives the defaults', () => {
  assert.deepEqual(parseSettings(null), DEFAULT_SETTINGS);
  assert.deepEqual(parseSettings('{oops'), DEFAULT_SETTINGS);
});

test('reads the format of earlier versions, where sliders were strings', () => {
  const settings = parseSettings('{"appName":"Notes","shortName":"","cornerRadius":"0","padding":"30","addBackground":false}');
  assert.deepEqual(settings, { ...DEFAULT_SETTINGS, appName: 'Notes', cornerRadius: 0, padding: 30, addBackground: false });
});
