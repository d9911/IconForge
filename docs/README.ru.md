# IconForge

<img src="../src/img/icon-192x192.png" alt="IconForge icon" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript vanilla](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Render Canvas API](https://img.shields.io/badge/Render-Canvas%20API-4472C4)
![JSZip 3.10.1](https://img.shields.io/badge/JSZip-3.10.1-3C873A)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/IconForge/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/IconForge/actions/workflows/check.yml)

Превращает одно изображение в полный набор иконок для веб-приложения: PNG, `favicon.ico` и `manifest.json` в одном ZIP. Изображение обрабатывается в браузере и никуда не загружается.

**Онлайн:** [icon.d9911.org](https://icon.d9911.org/)

![Изображение и параметры](screenshot.png)

## Возможности

- Принимает изображение до 10 МБ перетаскиванием или через выбор файла.
- Сохраняет пропорции неквадратных изображений.
- Настраивает скругление углов (0–50%), отступы (0–30%) и цвет фона или оставляет иконки без фона.
- Показывает каждую иконку до скачивания и сохраняет их по одной или все вместе.
- Собирает `manifest.json` из названия, короткого названия и цветов; его можно скачать или скопировать.
- Запоминает настройки в `localStorage`.
- Устанавливается как приложение и работает без сети после первого открытия.
- Поддерживает светлую, тёмную и автоматическую темы, а также английский, испанский и русский интерфейс.

## Скриншоты

![Готовый набор иконок](icon-set.png)

| Светлая тема | Телефон |
| --- | --- |
| ![Светлая тема](light.png) | <img src="phone.png" alt="Телефон" width="240"> |

## Как пользоваться

1. Откройте [icon.d9911.org](https://icon.d9911.org/) и перетащите изображение. Чётче всего получается из SVG или квадратного PNG от 512 px.
2. Введите название приложения, настройте цвета, углы и отступы.
3. Нажмите **Сгенерировать иконки**, затем **Скачать все иконки (ZIP)**.
4. Распакуйте архив в корень сайта и добавьте две строки в `<head>`:

```html
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/favicon.ico" type="image/x-icon">
```

Перед публикацией проверьте в `manifest.json` поля `description`, `lang` и `shortcuts`: в них стоят примеры на русском языке.

## Что в архиве

| Файл | Содержимое |
| --- | --- |
| `icons/icon-*.png` | PNG-иконки выбранного набора |
| `favicon.ico` | 16 и 32 px в одном файле |
| `manifest.json` | название, цвета и список иконок |
| `README.md` | инструкция по установке на русском |

### Размеры иконок

| Набор | Размеры, px |
| --- | --- |
| Полный | 16, 32, 48, 72, 96, 128, 144, 152, 192, 256, 384, 512 |
| Минимальный | 16, 32, 180, 192, 512 |

## Локальный запуск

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
    language/           domain, locales, ui
    theme/
  shared/               доступ к localStorage, сообщения
  vendor/               JSZip 3.10.1 (MIT или GPLv3)
  fonts/                EB Garamond (SIL OFL 1.1)
```

В `domain` лежат правила без браузерных API, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает эти модули напрямую, без сборки.

## Технологии

HTML, CSS, JavaScript и браузерные API: Canvas, File, Clipboard, Web Storage, Web App Manifest, Service Worker. JSZip лежит в `src/vendor/` и загружается только при создании ZIP.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)).

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
