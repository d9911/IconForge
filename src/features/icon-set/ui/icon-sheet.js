import { createTranslated } from '../../../shared/ui/create-element.js';

const MAX_SHOWN_PX = 128;

export function createIconSheet({ root, t, onDownload }) {
  const section = root.querySelector('[data-icon-set]');
  const grid = section.querySelector('[data-icon-grid]');
  const actions = section.querySelector('[data-icon-actions]');
  const manifest = section.querySelector('[data-manifest-preview]');
  const progress = root.querySelector('[data-progress]');

  return {
    start(total) {
      grid.replaceChildren();
      actions.hidden = true;
      section.hidden = false;
      progress.max = total;
      progress.value = 0;
      progress.hidden = false;
    },
    add(size, canvas) {
      // Small icons are shown at their real size, large ones are scaled down to fit the sheet.
      canvas.style.width = `${Math.min(size, MAX_SHOWN_PX)}px`;
      const caption = document.createElement('figcaption');
      caption.textContent = `${size} × ${size}`;
      const button = createTranslated('button', 'download', t);
      button.type = 'button';
      button.className = 'link-button';
      button.setAttribute('aria-describedby', (caption.id = `icon-${size}`));
      button.addEventListener('click', () => onDownload(size));

      const figure = document.createElement('figure');
      figure.className = 'specimen';
      figure.append(canvas, caption, button);
      grid.append(figure);
      progress.value += 1;
    },
    finish() {
      progress.hidden = true;
      actions.hidden = false;
      section.scrollIntoView({ block: 'start' });
    },
    showManifest(json) {
      manifest.textContent = json;
    },
  };
}
