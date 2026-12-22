import { iconFileName } from './icon-sizes.js';

const MINIMAL_SIZES_NOTE = `- **16x16, 32x32** - Favicon (также включены в favicon.ico)
- **180x180** - Apple Touch Icon
- **192x192, 512x512** - PWA стандарт`;

const FULL_SIZES_NOTE = `- **16x16, 32x32** - Favicon (также включены в favicon.ico)
- **48x48, 72x72, 96x96** - Android Chrome
- **128x128, 144x144, 152x152** - Android/Windows
- **192x192, 256x256, 384x384, 512x512** - PWA стандарт`;

/** README.md that is packed into the ZIP archive next to the icons. */
export function createArchiveReadme({ appName, sizes, isMinimal }) {
  return `# ${appName} - PWA Icons

Этот архив содержит ${isMinimal ? 'минимальный' : 'полный'} набор иконок для PWA приложения "${appName}".

## Содержимое

### Иконки (папка icons/)
${sizes.map((size) => `- ${iconFileName(size)}`).join('\n')}

### Файлы конфигурации
- manifest.json - Манифест PWA приложения
- favicon.ico - Favicon для браузеров (16x16, 32x32)

## Установка

1. Скопируйте папку \`icons/\` в корень вашего проекта
2. Скопируйте \`manifest.json\` в корень проекта
3. Скопируйте \`favicon.ico\` в корень проекта
4. Добавьте в HTML:
   \`\`\`html
   <link rel="manifest" href="/manifest.json">
   <link rel="icon" href="/favicon.ico" type="image/x-icon">
   \`\`\`

## Размеры иконок

${isMinimal ? MINIMAL_SIZES_NOTE : FULL_SIZES_NOTE}

## Favicon

Файл \`favicon.ico\` содержит иконки размером 16x16 и 32x32 пикселей в формате ICO для максимальной совместимости с браузерами.

## Поддержка

Иконки созданы с помощью IconForge: https://icon.d9911.org/
`;
}
