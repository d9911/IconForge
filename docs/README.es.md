# IconForge

<img src="../src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

Convierte una imagen en un conjunto completo de iconos para una aplicación web: PNG, `favicon.ico` y `manifest.json` en un solo ZIP. La imagen se procesa en el navegador y no se sube a ningún sitio.

**En línea:** [icon.d9911.org](https://icon.d9911.org/)

![Imagen y ajustes](screenshot.png)

## Funciones

- Acepta una imagen de hasta 10 MB arrastrándola o desde el selector de archivos.
- Conserva las proporciones de las imágenes que no son cuadradas.
- Ajusta el radio de las esquinas (0–50%), el relleno (0–30%) y el color de fondo, o deja los iconos sin fondo.
- Muestra cada icono antes de la descarga y los guarda uno a uno o todos juntos.
- Crea `manifest.json` a partir del nombre, el nombre corto y los colores; se puede descargar o copiar.
- Recuerda los ajustes en `localStorage`.
- Se instala como aplicación y funciona sin conexión después de la primera visita.
- Ofrece temas claro, oscuro y automático e interfaz en inglés, español y ruso.

## Capturas

![Conjunto de iconos listo](icon-set.png)

| Tema claro | Teléfono |
| --- | --- |
| ![Tema claro](light.png) | <img src="phone.png" alt="Teléfono" width="240"> |

## Cómo se usa

1. Abre [icon.d9911.org](https://icon.d9911.org/) y arrastra una imagen. Un SVG o un PNG cuadrado de al menos 512 px da el resultado más nítido.
2. Introduce el nombre de la aplicación y ajusta los colores, las esquinas y el relleno.
3. Genera los iconos y descarga el archivo ZIP.
4. Descomprime el archivo en la raíz de tu sitio y añade dos líneas a `<head>`:

```html
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/favicon.ico" type="image/x-icon">
```

Antes de publicar, revisa `description`, `lang` y `shortcuts` en `manifest.json`: contienen valores de ejemplo en ruso.

## Contenido del archivo

| Archivo | Contenido |
| --- | --- |
| `icons/icon-*.png` | iconos PNG del conjunto elegido |
| `favicon.ico` | 16 y 32 px en un solo archivo |
| `manifest.json` | nombre, colores y lista de iconos |
| `README.md` | instrucciones de instalación en ruso |

### Tamaños de los iconos

| Conjunto | Tamaños, px |
| --- | --- |
| Completo | 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384, 512 |
| Mínimo | 16, 32, 180, 192, 512 |

## Ejecución local

El sitio está hecho con módulos ES, por lo que necesita un servidor HTTP; abrir el archivo directamente no funciona. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
npm test        # pruebas del dominio y de la lista del service worker
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

Todas las rutas son relativas, así que los mismos archivos funcionan en [icon.d9911.org](https://icon.d9911.org/) y en [d9911.github.io/IconForge](https://d9911.github.io/IconForge/). Después de cambiar archivos en `src/`, aumenta la versión de la caché en `sw.js`.

## Estructura

```text
index.html              marcado y metadatos
sw.js                   caché sin conexión
wrangler.jsonc          configuración de despliegue en Cloudflare
src/                    código de la aplicación
  app/                  punto de entrada que conecta las funciones y estilos globales
  features/
    source-image/       comprobación, carga y vista previa del archivo
    icon-settings/      formulario, guardado, valores predeterminados
    icon-set/           tamaños, manifiesto, exportación ICO y ZIP
    language/           domain, locales, ui
    theme/
  shared/               acceso a localStorage, mensajes
  vendor/               JSZip 3.10.1 (MIT o GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

`domain` contiene reglas sin API del navegador y está cubierto por pruebas. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga estos módulos directamente, sin compilación.

## Tecnologías

HTML, CSS, JavaScript y las API Canvas, File, Clipboard, Web Storage, Web App Manifest y Service Worker. JSZip está en `src/vendor/` y solo se carga al crear un ZIP.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Licencia

Los términos completos están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
