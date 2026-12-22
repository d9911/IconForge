import { createTranslated } from '../../../shared/ui/create-element.js';
import { formatFileSize } from '../domain/image-file.js';

export function createSourcePlate({ plate, details, t }) {
  function row(labelKey, value) {
    const definition = document.createElement('dd');
    definition.textContent = value;
    return [createTranslated('dt', labelKey, t), definition];
  }

  return {
    show(image, file) {
      image.className = 'source__image';
      image.dataset.i18nAlt = 'originalImageAlt';
      image.alt = t('originalImageAlt');
      plate.replaceChildren(image);
      details.replaceChildren(
        ...row('fileName', file.name),
        ...row('dimensions', `${image.naturalWidth} × ${image.naturalHeight} px`),
        ...row('fileSize', formatFileSize(file.size)),
      );
      details.hidden = false;
    },
  };
}
