/** Fits the source image into a square icon, keeping its proportions. */
export function placeImage({ width, height }, size, padding) {
  const box = size - padding * 2;
  // SVG files without dimensions report 0 in some browsers and are drawn as a square.
  const longest = Math.max(width, height) || 1;
  const drawnWidth = box * ((width || longest) / longest);
  const drawnHeight = box * ((height || longest) / longest);
  return {
    x: (size - drawnWidth) / 2,
    y: (size - drawnHeight) / 2,
    width: drawnWidth,
    height: drawnHeight,
  };
}
