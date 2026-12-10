# IconForge

<img src="src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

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
- **Minimal-set note:** the generated manifest shortcut references `icons/icon-96x96.png`, which the minimal preset does not create. For a self-contained manifest/ZIP, use the full set or add a 96×96 icon manually.
- Download individual PNGs, a `favicon.ico`, a generated `manifest.json`, or a ZIP archive; the manifest can also be copied to the clipboard.
- Store generator settings in browser `localStorage`.
- Include a web manifest and register `sw.js`, whose cache list contains the application files and the JSZip URL. This describes the shipped implementation only; browser support and availability of cached resources still determine its behavior.

## Local development and build

The repository has no tracked package manifest, lockfile, or project-local build configuration. It is a static application: serve the repository through a local HTTP server when testing service-worker behavior. No project-local installation or build command is defined.

## Structure

- `index.html` is the application document and registers the service worker.
- `src/script/` contains image loading, icon generation, manifest generation, and shared browser logic.
- `src/style/` contains the page styles; `src/img/` contains the shipped icons.
- `src/manifest.json` defines the app manifest, and `sw.js` contains the cache strategy.

## Technologies and runtime dependencies

The app uses browser HTML, CSS, JavaScript, Canvas, File/Blob, Clipboard, `localStorage`, Web App Manifest, and Service Worker APIs. JSZip 3.10.1 is loaded from cdnjs at runtime for ZIP creation. No Node.js dependency configuration is tracked.

## Author

The repository copyright notice identifies Denis Gutsuliak (`d9911.org`), 2024–2025.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
