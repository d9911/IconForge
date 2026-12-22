import { findFileProblem, isSameFile } from './domain/image-file.js';
import { createDropZone } from './ui/drop-zone.js';
import { createSourcePlate } from './ui/source-plate.js';

async function decodeImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('Failed to load image'));
      image.src = url;
    });
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function createSourceImage({ t, notify, root = document }) {
  const plate = createSourcePlate({
    plate: root.querySelector('[data-source-plate]'),
    details: root.querySelector('[data-source-details]'),
    t,
  });
  let currentFile = null;
  let currentImage = null;

  async function open(file) {
    if (isSameFile(currentFile, file)) return;
    const problem = findFileProblem(file);
    if (problem) {
      notify(problem, 'error');
      return;
    }

    notify('imageLoading');
    currentFile = file;
    try {
      const image = await decodeImage(file);
      // Another file may have been chosen while this one was decoding.
      if (currentFile !== file) return;
      currentImage = image;
      plate.show(image, file);
      notify('imageLoaded', 'success');
    } catch (error) {
      console.error('Error loading image:', error);
      if (currentFile !== file) return;
      currentFile = null;
      notify('imageFailed', 'error');
    }
  }

  createDropZone({
    zone: root.querySelector('[data-drop-zone]'),
    input: root.querySelector('[data-file-input]'),
    button: root.querySelector('[data-file-button]'),
    onFile: open,
  });

  return {
    /** The decoded image, or null before the first successful upload. */
    get image() {
      return currentImage;
    },
  };
}
