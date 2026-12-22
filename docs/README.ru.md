# IconForge

<img src="../src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

IconForge — браузерный инструмент для создания набора PWA-иконок и favicon из одного изображения пользователя.

**Онлайн:** [icon.d9911.org](https://icon.d9911.org/)

![Интерфейс IconForge](screenshot.png)

## Подтверждённые возможности

- Выбирает изображение или принимает его перетаскиванием на страницу и генерирует PNG-иконки на canvas.
- Настраивает название и короткое название приложения, цвета темы и фона, радиус скругления, отступы, фон, а также полный или минимальный набор иконок.
- Генерирует полный набор в размерах 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384 и 512 пикселей либо минимальный набор в размерах 16, 32, 180, 192 и 512 пикселей.
- Сохраняет пропорции неквадратных изображений.
- Скачивает отдельные PNG, `favicon.ico`, сгенерированный `manifest.json` или ZIP-архив; manifest также можно скопировать в буфер обмена.
- Хранит настройки генератора в браузерном `localStorage`.
- Работает без сети после первого открытия: `sw.js` кэширует файлы приложения и отдаёт их, когда сеть недоступна.

## Локальная разработка и сборка

Сайт состоит из ES-модулей, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты доменной логики и списка файлов service worker
```

Без Node.js выполните `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

Все пути относительные, поэтому одни и те же файлы работают на [icon.d9911.org](https://icon.d9911.org/) и на [d9911.github.io/IconForge](https://d9911.github.io/IconForge/). После изменения файлов в `src/` увеличьте версию кэша в `sw.js`.

## Структура

```text
index.html              разметка и метаданные
sw.js                   кэш для работы без сети
wrangler.jsonc          настройки публикации в Cloudflare
src/                    код приложения
  app/                  точка входа, соединяющая функции, и общие стили
  features/
    source-image/       проверка файла, загрузка, просмотр
    icon-settings/      форма, сохранение, значения по умолчанию
    icon-set/           размеры, манифест, экспорт ICO и ZIP
    language/
    theme/
  shared/               доступ к localStorage, сообщения
  vendor/               JSZip 3.10.1 (MIT или GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

В `domain` лежат правила без браузерных API, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает эти модули напрямую, без сборки.

## Технологии и runtime-зависимости

HTML, CSS, JavaScript и браузерные API: Canvas, File/Blob, Clipboard, Web Storage, Web App Manifest, Service Worker. JSZip 3.10.1 лежит в `src/vendor/` и загружается при создании ZIP.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
