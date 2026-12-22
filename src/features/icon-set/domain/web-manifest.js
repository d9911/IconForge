import { iconFileName } from './icon-sizes.js';

const SHORTCUT_ICON_SIZE = 96;

/** Web app manifest for the icons that were actually generated. */
export function createWebManifest({ appName, shortName, themeColor, backgroundColor }, sizes) {
  const manifest = {
    name: appName,
    short_name: shortName,
    description: `${appName} - PWA приложение`,
    start_url: '/',
    display: 'standalone',
    background_color: backgroundColor,
    theme_color: themeColor,
    orientation: 'any',
    scope: '/',
    lang: 'ru',
    icons: sizes.map((size) => ({
      src: `icons/${iconFileName(size)}`,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any maskable',
    })),
  };

  // The minimal set has no 96 px icon, and a shortcut must not point to a missing file.
  if (sizes.includes(SHORTCUT_ICON_SIZE)) {
    manifest.shortcuts = [
      {
        name: 'Новый документ',
        short_name: 'Новый',
        description: 'Создать новый документ',
        url: '/?action=new',
        icons: [{ src: `icons/${iconFileName(SHORTCUT_ICON_SIZE)}`, sizes: '96x96' }],
      },
    ];
  }
  return manifest;
}
