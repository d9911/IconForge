// Change the version whenever the list or the files change.
const CACHE_PREFIX = 'iconforge-';
const CACHE_NAME = `${CACHE_PREFIX}v7`;
// src/app/precache.test.js checks this list against the files in src/.
const PRECACHE = [
  './',
  './index.html',
  './src/app/main.js',
  './src/app/styles/base.css',
  './src/app/styles/layout.css',
  './src/app/styles/tokens.css',
  './src/features/design-prompt/design.md',
  './src/features/design-prompt/index.js',
  './src/features/design-prompt/infrastructure/copy-design.js',
  './src/features/icon-set/application/export-icon-set.js',
  './src/features/icon-set/domain/archive-readme.js',
  './src/features/icon-set/domain/ico.js',
  './src/features/icon-set/domain/icon-sizes.js',
  './src/features/icon-set/domain/placement.js',
  './src/features/icon-set/domain/web-manifest.js',
  './src/features/icon-set/index.js',
  './src/features/icon-set/infrastructure/download.js',
  './src/features/icon-set/infrastructure/render-icon.js',
  './src/features/icon-set/infrastructure/zip.js',
  './src/features/icon-set/ui/icon-set.css',
  './src/features/icon-set/ui/icon-sheet.js',
  './src/features/icon-settings/domain/icon-settings.js',
  './src/features/icon-settings/index.js',
  './src/features/icon-settings/ui/icon-settings.css',
  './src/features/icon-settings/ui/settings-form.js',
  './src/features/language/domain/resolve-language.js',
  './src/features/language/index.js',
  './src/features/language/locales/en.js',
  './src/features/language/locales/es.js',
  './src/features/language/locales/ru.js',
  './src/features/language/ui/language-menu.js',
  './src/features/language/ui/language.css',
  './src/features/source-image/domain/image-file.js',
  './src/features/source-image/index.js',
  './src/features/source-image/ui/drop-zone.js',
  './src/features/source-image/ui/source-image.css',
  './src/features/source-image/ui/source-plate.js',
  './src/features/theme/index.js',
  './src/features/theme/theme.css',
  './src/fonts/eb-garamond-cyrillic-italic.woff2',
  './src/fonts/eb-garamond-cyrillic.woff2',
  './src/fonts/eb-garamond-latin-italic.woff2',
  './src/fonts/eb-garamond-latin.woff2',
  './src/img/favicon.ico',
  './src/img/icon-180x180.png',
  './src/img/icon-192x192.png',
  './src/img/icon-32x32.png',
  './src/img/icon-512x512.png',
  './src/manifest.json',
  './src/shared/settings.js',
  './src/shared/ui/create-element.js',
  './src/shared/ui/status.js',
  './src/vendor/jszip.min.js',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)));
});

// GitHub Pages serves all projects of the account from one origin, so only the caches of IconForge are removed.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

// The network comes first, the cache is the offline fallback.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(respond(request));
});

async function respond(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}
