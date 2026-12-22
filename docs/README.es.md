# IconForge

<img src="../src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

IconForge es una herramienta de navegador para crear un conjunto de iconos PWA y un favicon a partir de una imagen proporcionada por la persona usuaria.

**En línea:** [icon.d9911.org](https://icon.d9911.org/)

![Interfaz de IconForge](screenshot.png)

## Funciones verificadas

- Selecciona o arrastra una imagen a la página y genera iconos PNG en lienzos.
- Configura el nombre de la aplicación, el nombre corto, los colores de tema y fondo, el radio de las esquinas, el relleno, el fondo y el conjunto completo o mínimo de iconos.
- Genera el conjunto completo en 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384 y 512 píxeles, o el conjunto mínimo en 16, 32, 180, 192 y 512 píxeles.
- Conserva las proporciones de las imágenes que no son cuadradas.
- Descarga PNG individuales, un `favicon.ico`, un `manifest.json` generado o un archivo ZIP; el manifiesto también se puede copiar al portapapeles.
- Guarda los ajustes del generador en `localStorage` del navegador.
- Funciona sin conexión después de la primera visita: `sw.js` guarda los archivos de la aplicación y los usa cuando no hay red.

## Desarrollo local y compilación

El sitio está hecho con módulos ES, por lo que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas del dominio y de la lista del service worker
```

Sin Node.js, ejecute `python3 -m http.server 8000` y abra [http://localhost:8000](http://localhost:8000).

Todas las rutas son relativas, así que los mismos archivos funcionan en [icon.d9911.org](https://icon.d9911.org/) y en [d9911.github.io/IconForge](https://d9911.github.io/IconForge/). Después de cambiar archivos en `src/`, aumente la versión de la caché en `sw.js`.

## Estructura

```text
index.html              marcado y metadatos
sw.js                   caché sin conexión
wrangler.jsonc          configuración de publicación en Cloudflare
src/                    código de la aplicación
  app/                  punto de entrada que conecta las funciones y estilos globales
  features/
    source-image/       comprobación, carga y vista previa del archivo
    icon-settings/      formulario, guardado, valores predeterminados
    icon-set/           tamaños, manifiesto, exportación ICO y ZIP
    language/
    theme/
  shared/               acceso a localStorage, mensajes
  vendor/               JSZip 3.10.1 (MIT o GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

`domain` contiene reglas sin API del navegador y está cubierto por pruebas. Las funciones no se importan entre sí; las conecta `src/app/main.js`. La página carga estos módulos directamente, sin compilación.

## Tecnologías y dependencias de ejecución

HTML, CSS, JavaScript y las API Canvas, File/Blob, Clipboard, Web Storage, Web App Manifest y Service Worker. JSZip 3.10.1 está en `src/vendor/` y se carga al crear el ZIP.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Licencia

Lee los términos completos en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
