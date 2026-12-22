export const DEFAULT_SETTINGS = Object.freeze({
  appName: 'MarkMirror Mobile',
  shortName: 'MarkMirror',
  themeColor: '#007bff',
  backgroundColor: '#ffffff',
  cornerRadius: 15, // % of the icon size
  padding: 10, // % of the icon size
  addBackground: true,
  useMinimalSet: false,
});

/** Restores settings saved as JSON; empty, missing and damaged values fall back to the defaults. */
export function parseSettings(json) {
  let saved;
  try {
    saved = JSON.parse(json) ?? {};
  } catch {
    saved = {};
  }

  const text = (key) => saved[key] || DEFAULT_SETTINGS[key];
  const flag = (key) => (typeof saved[key] === 'boolean' ? saved[key] : DEFAULT_SETTINGS[key]);
  // Earlier versions saved the sliders as strings.
  const percent = (key) => (saved[key] == null || Number.isNaN(Number(saved[key])) ? DEFAULT_SETTINGS[key] : Number(saved[key]));

  return {
    appName: text('appName'),
    shortName: text('shortName'),
    themeColor: text('themeColor'),
    backgroundColor: text('backgroundColor'),
    cornerRadius: percent('cornerRadius'),
    padding: percent('padding'),
    addBackground: flag('addBackground'),
    useMinimalSet: flag('useMinimalSet'),
  };
}
