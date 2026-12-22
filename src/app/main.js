import { createDesignPrompt } from '../features/design-prompt/index.js';
import { createIconSet } from '../features/icon-set/index.js';
import { createIconSettings } from '../features/icon-settings/index.js';
import { createLanguage } from '../features/language/index.js';
import { createSourceImage } from '../features/source-image/index.js';
import { createTheme } from '../features/theme/index.js';
import { createStatus } from '../shared/ui/status.js';

// Features do not import each other; this file is the only place where they meet.
const language = createLanguage({ onChange: () => theme.render() });
const { t } = language;
const theme = createTheme({ t });
const notify = createStatus({ element: document.querySelector('[data-status]'), t });

const source = createSourceImage({ t, notify });
const settings = createIconSettings({
  notify,
  onChange: () => iconSet.refreshManifest(),
  onSubmit: () => iconSet.generate(),
});
const iconSet = createIconSet({ t, notify, getImage: () => source.image, getSettings: settings.read });
createDesignPrompt();

language.apply();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => console.warn('Service worker registration failed.', error));
  });
}
