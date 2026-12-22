/** Packs `{ path: Blob | string }` into a ZIP. JSZip is loaded on first use. */
export async function createZip(files) {
  // The UMD bundle registers window.JSZip when it is loaded as a module.
  await import('../../../vendor/jszip.min.js');
  const zip = new window.JSZip();
  for (const [path, content] of Object.entries(files)) zip.file(path, content);
  return zip.generateAsync({ type: 'blob' });
}
