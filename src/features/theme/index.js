import { readSetting, writeSetting } from '../../shared/settings.js';

const STORAGE_KEY = 'iconForgeTheme';
const NEXT_THEME = { light: 'dark', dark: 'system', system: 'light' };
const LABEL_KEY = { light: 'lightThemeName', dark: 'darkThemeName', system: 'systemThemeName' };
// Same values as --ground in app/styles/tokens.css: the browser bar continues the page background.
const BROWSER_BAR = { dark: '#10201b', light: '#e9ecdf' };

export function createTheme({ t, root = document }) {
  const button = root.querySelector('[data-theme-toggle]');
  const label = root.querySelector('[data-theme-label]');
  const browserBar = root.querySelector('meta[name="theme-color"]');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const saved = readSetting(STORAGE_KEY);
  let theme = Object.hasOwn(NEXT_THEME, saved ?? '') ? saved : 'dark';

  function render() {
    const effective = theme === 'system' ? (systemDark.matches ? 'dark' : 'light') : theme;
    document.documentElement.dataset.theme = effective;
    browserBar.content = BROWSER_BAR[effective];
    const name = t(LABEL_KEY[theme]);
    button.dataset.themeToggle = theme;
    label.textContent = name;
    button.setAttribute('aria-label', `${t('theme')}: ${name}. ${t('themeAction')}`);
  }

  button.addEventListener('click', () => {
    theme = NEXT_THEME[theme];
    writeSetting(STORAGE_KEY, theme);
    render();
  });
  systemDark.addEventListener('change', render);

  return { render };
}
