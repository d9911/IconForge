const VISIBLE_MS = 3000;

/** Shows one message at a time. Errors stay until the next message. */
export function createStatus({ element, t }) {
  let hideTimer;

  return function notify(key, type = 'info') {
    clearTimeout(hideTimer);
    element.dataset.i18n = key;
    element.dataset.type = type;
    element.textContent = t(key);
    if (type !== 'error') {
      hideTimer = setTimeout(() => {
        // The language switcher translates every [data-i18n] element, so the key has to go too.
        delete element.dataset.i18n;
        element.textContent = '';
      }, VISIBLE_MS);
    }
  };
}
