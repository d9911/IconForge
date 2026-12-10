# IconForge

<img src="src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

IconForge es una herramienta de navegador para crear un conjunto de iconos PWA y un favicon a partir de una imagen proporcionada por la persona usuaria.

**En línea:** [icon.d9911.org](https://icon.d9911.org/)

![Interfaz de IconForge](docs/screenshot.png)

## Funciones verificadas

- Selecciona o arrastra una imagen a la página y genera iconos PNG en lienzos.
- Configura el nombre de la aplicación, el nombre corto, los colores de tema y fondo, el radio de las esquinas, el relleno, el fondo y el conjunto completo o mínimo de iconos.
- Genera el conjunto completo en 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384 y 512 píxeles, o el conjunto mínimo en 16, 32, 180, 192 y 512 píxeles.
- **Nota sobre el conjunto mínimo:** el acceso directo del manifiesto generado hace referencia a `icons/icon-96x96.png`, que el ajuste mínimo no crea. Para un manifiesto/ZIP autosuficiente, usa el conjunto completo o añade manualmente un icono de 96×96.
- Descarga PNG individuales, un `favicon.ico`, un `manifest.json` generado o un archivo ZIP; el manifiesto también se puede copiar al portapapeles.
- Guarda los ajustes del generador en `localStorage` del navegador.
- Incluye un manifiesto web y registra `sw.js`, cuya lista de caché contiene los archivos de la aplicación y la URL de JSZip. Esto describe solamente la implementación incluida; la compatibilidad del navegador y la disponibilidad de los recursos almacenados en caché siguen determinando su comportamiento.

## Desarrollo local y compilación

El repositorio no contiene un manifiesto de paquetes, lockfile ni configuración de compilación local. Es una aplicación estática: sirve el repositorio mediante un servidor HTTP local al probar el comportamiento del service worker. No se define ningún comando local de instalación o compilación.

## Estructura

- `index.html` es el documento de la aplicación y registra el service worker.
- `src/script/` contiene la carga de imágenes, la generación de iconos, la generación del manifiesto y la lógica compartida del navegador.
- `src/style/` contiene los estilos de la página; `src/img/` contiene los iconos incluidos.
- `src/manifest.json` define el manifiesto de la app y `sw.js` contiene la estrategia de caché.

## Tecnologías y dependencias de ejecución

La app usa HTML, CSS y JavaScript del navegador, las API Canvas, File/Blob, Clipboard, `localStorage`, Web App Manifest y Service Worker. JSZip 3.10.1 se carga desde cdnjs en tiempo de ejecución para crear ZIP. No hay configuración de dependencias de Node.js en el repositorio.

## Autor

El aviso de copyright del repositorio identifica a Denis Gutsuliak (`d9911.org`), 2024–2025.

## Licencia

Lee los términos completos en [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
