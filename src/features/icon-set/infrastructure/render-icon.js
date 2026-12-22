import { placeImage } from '../domain/placement.js';

export function renderIcon(image, size, { cornerRadius, padding, backgroundColor, addBackground }) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');

  if (addBackground) {
    context.fillStyle = backgroundColor;
    context.fill(roundedSquare(size, (size * cornerRadius) / 100));
  }

  // Without a background the image takes the whole icon: padding and corners shape the background only.
  const place = placeImage({ width: image.naturalWidth, height: image.naturalHeight }, size, addBackground ? (size * padding) / 100 : 0);
  context.drawImage(image, place.x, place.y, place.width, place.height);
  return canvas;
}

// Quadratic corners give a slightly fuller shape than the arcs of Path2D.roundRect().
function roundedSquare(size, radius) {
  const path = new Path2D();
  path.moveTo(radius, 0);
  path.lineTo(size - radius, 0);
  path.quadraticCurveTo(size, 0, size, radius);
  path.lineTo(size, size - radius);
  path.quadraticCurveTo(size, size, size - radius, size);
  path.lineTo(radius, size);
  path.quadraticCurveTo(0, size, 0, size - radius);
  path.lineTo(0, radius);
  path.quadraticCurveTo(0, 0, radius, 0);
  path.closePath();
  return path;
}

export function toPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('The browser could not encode the icon'))));
  });
}
