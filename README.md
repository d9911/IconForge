# IconForge

<img src="src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

IconForge is a browser-based tool for creating a PWA icon set and a favicon from one user-supplied image.

**Live:** [icon.d9911.org](https://icon.d9911.org/)

![IconForge interface](docs/screenshot.png)

## Verified capabilities

- Select or drag an image into the page, then generate PNG icons on canvases.
- Configure the application name, short name, theme and background colors, corner radius, padding, background, and full or minimal icon set.
- Generate the full set at 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384, and 512 pixels, or the minimal set at 16, 32, 180, 192, and 512 pixels.
- Keep the proportions of images that are not square.
- Download individual PNGs, a `favicon.ico`, a generated `manifest.json`, or a ZIP archive; the manifest can also be copied to the clipboard.
- Store generator settings in browser `localStorage`.
- Work offline after the first visit: `sw.js` caches the application files and uses them when the network is unavailable.

## Local development and build

The site is made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # domain tests and the service worker file list
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

All paths are relative, so the same files work at [icon.d9911.org](https://icon.d9911.org/) and at [d9911.github.io/IconForge](https://d9911.github.io/IconForge/). After changing files in `src/`, raise the cache version in `sw.js`.

## Structure

```text
index.html              markup and metadata
sw.js                   offline cache
wrangler.jsonc          Cloudflare deployment settings
src/                    application code
  app/                  entry point that connects the features, global styles
  features/
    source-image/       file check, upload, preview
    icon-settings/      form, saving, defaults
    icon-set/           sizes, manifest, ICO and ZIP export
    language/
    theme/
  shared/               localStorage access, status messages
  vendor/               JSZip 3.10.1 (MIT or GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

## Technologies and runtime dependencies

HTML, CSS, JavaScript, and the Canvas, File/Blob, Clipboard, Web Storage, Web App Manifest, and Service Worker APIs. JSZip 3.10.1 is stored in `src/vendor/` and loads when the ZIP is requested.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
