/** Creates an element with a translated label; the language switcher updates it later through data-i18n. */
export function createTranslated(tag, key, t) {
  const element = document.createElement(tag);
  element.dataset.i18n = key;
  element.textContent = t(key);
  return element;
}
