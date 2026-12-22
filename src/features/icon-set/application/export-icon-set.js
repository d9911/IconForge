import { createArchiveReadme } from '../domain/archive-readme.js';
import { encodeIco } from '../domain/ico.js';
import { FAVICON_SIZES, iconFileName } from '../domain/icon-sizes.js';
import { createWebManifest } from '../domain/web-manifest.js';
import { toPngBlob } from '../infrastructure/render-icon.js';

/** `iconSet` is `{ icons: Map<size, canvas>, isMinimal }`. */
export function createManifestJson(iconSet, settings) {
  return JSON.stringify(createWebManifest(settings, [...iconSet.icons.keys()]), null, 2);
}

export async function createFavicon({ icons }) {
  const images = await Promise.all(
    FAVICON_SIZES.map(async (size) => {
      const blob = await toPngBlob(icons.get(size));
      return { size, png: new Uint8Array(await blob.arrayBuffer()) };
    }),
  );
  return new Blob([encodeIco(images)], { type: 'image/x-icon' });
}

/** Everything the ZIP archive contains, as `{ path: Blob | string }`. */
export async function createArchiveFiles(iconSet, settings) {
  const { icons, isMinimal } = iconSet;
  const files = {};
  for (const [size, canvas] of icons) files[`icons/${iconFileName(size)}`] = await toPngBlob(canvas);
  files['favicon.ico'] = await createFavicon(iconSet);
  files['manifest.json'] = createManifestJson(iconSet, settings);
  files['README.md'] = createArchiveReadme({ appName: settings.appName, sizes: [...icons.keys()], isMinimal });
  return files;
}
