const HEADER_BYTES = 6;
const ENTRY_BYTES = 16;

/** Packs PNG images (up to 256 px) into one .ico file. */
export function encodeIco(images) {
  const headersLength = HEADER_BYTES + ENTRY_BYTES * images.length;
  const file = new Uint8Array(images.reduce((length, { png }) => length + png.byteLength, headersLength));
  const view = new DataView(file.buffer);
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, images.length, true);

  let offset = headersLength;
  images.forEach(({ size, png }, index) => {
    const entry = HEADER_BYTES + ENTRY_BYTES * index;
    const side = size === 256 ? 0 : size; // one byte per side, 0 stands for 256
    view.setUint8(entry, side);
    view.setUint8(entry + 1, side);
    view.setUint32(entry + 8, png.byteLength, true);
    view.setUint32(entry + 12, offset, true);
    file.set(png, offset);
    offset += png.byteLength;
  });
  return file;
}
