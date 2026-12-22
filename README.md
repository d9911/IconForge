# IconForge

<img src="src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

Turns one image into a complete icon set for a web app: PNG icons, `favicon.ico`, and `manifest.json` in a single ZIP. The image is processed in the browser and is not uploaded anywhere.

**Live:** [icon.d9911.org](https://icon.d9911.org/)

![Image and settings](docs/screenshot.png)

## Features

- Accepts an image of up to 10 MB by drag and drop or from a file dialog.
- Keeps the proportions of images that are not square.
- Sets the corner radius (0–50%), padding (0–30%), and background color, or leaves the icons without a background.
- Shows every icon before the download and saves them one by one or together.
- Builds `manifest.json` from the application name, short name, and colors; it can be downloaded or copied.
- Remembers the settings in `localStorage`.
- Installs as an app and works offline after the first visit.
- Provides light, dark, and automatic themes and English, Spanish, and Russian interface translations.

## Screenshots

![Finished icon set](docs/icon-set.png)

| Light theme | Phone |
| --- | --- |
| ![Light theme](docs/light.png) | <img src="docs/phone.png" alt="Phone" width="240"> |

## How to use

1. Open [icon.d9911.org](https://icon.d9911.org/) and drop an image. SVG or a square PNG of at least 512 px gives the sharpest result.
2. Enter the application name and adjust the colors, corners, and padding.
3. Select **Generate icons**, then **Download all icons (ZIP)**.
4. Unpack the archive into the root of your site and add two lines to `<head>`:

```html
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/favicon.ico" type="image/x-icon">
```

Before publishing, check `description`, `lang`, and `shortcuts` in `manifest.json`: they are filled with sample values in Russian.

## What is in the archive

| File | Contents |
| --- | --- |
| `icons/icon-*.png` | PNG icons of the selected set |
| `favicon.ico` | 16 and 32 px in one file |
| `manifest.json` | name, colors, and the list of icons |
| `README.md` | installation notes in Russian |

### Icon sizes

| Set | Sizes, px |
| --- | --- |
| Full | 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384, 512 |
| Minimal | 16, 32, 180, 192, 512 |

## Run locally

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
    language/           domain, locales, ui
    theme/
  shared/               localStorage access, status messages
  vendor/               JSZip 3.10.1 (MIT or GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

## Technologies

HTML, CSS, JavaScript, and the Canvas, File, Clipboard, Web Storage, Web App Manifest, and Service Worker APIs. JSZip is stored in `src/vendor/` and loads only when a ZIP is requested.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
