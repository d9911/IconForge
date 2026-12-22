import { createArchiveFiles, createFavicon, createManifestJson } from './application/export-icon-set.js';
import { FULL_SET, MINIMAL_SET, iconFileName } from './domain/icon-sizes.js';
import { downloadBlob } from './infrastructure/download.js';
import { renderIcon, toPngBlob } from './infrastructure/render-icon.js';
import { createZip } from './infrastructure/zip.js';
import { createIconSheet } from './ui/icon-sheet.js';

// Browsers drop downloads that start at the same moment.
const DOWNLOAD_GAP_MS = 500;

const pause = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

export function createIconSet({ t, notify, getImage, getSettings, root = document }) {
  const sheet = createIconSheet({ root, t, onDownload: downloadIcon });
  let iconSet = null;
  let isGenerating = false;

  const manifestJson = () => createManifestJson(iconSet, getSettings());

  function refreshManifest() {
    if (iconSet) sheet.showManifest(manifestJson());
  }

  async function generate() {
    const image = getImage();
    if (!image) {
      notify('imageMissing', 'error');
      return;
    }
    if (isGenerating) return;

    isGenerating = true;
    notify('generating');
    try {
      const settings = getSettings();
      const sizes = settings.useMinimalSet ? MINIMAL_SET : FULL_SET;
      const icons = new Map();
      sheet.start(sizes.length);
      for (const size of sizes) {
        const canvas = renderIcon(image, size, settings);
        icons.set(size, canvas);
        sheet.add(size, canvas);
        await pause(); // lets the browser draw the progress
      }
      iconSet = { icons, isMinimal: settings.useMinimalSet };
      refreshManifest();
      sheet.finish();
      notify('generated', 'success');
    } finally {
      isGenerating = false;
    }
  }

  async function downloadIcon(size) {
    downloadBlob(await toPngBlob(iconSet.icons.get(size)), iconFileName(size));
  }

  async function downloadArchive() {
    notify('zipPreparing');
    const files = await createArchiveFiles(iconSet, getSettings());
    let zip;
    try {
      zip = await createZip(files);
    } catch (error) {
      console.warn('ZIP is unavailable, downloading the files one by one.', error);
      await downloadSeparately(files);
      return;
    }
    downloadBlob(zip, 'pwa-icons.zip');
    notify('zipDownloaded', 'success');
  }

  async function downloadSeparately(files) {
    notify('downloadingSeparately');
    for (const [path, content] of Object.entries(files)) {
      downloadBlob(new Blob([content]), path.split('/').at(-1));
      await pause(DOWNLOAD_GAP_MS);
    }
    notify('allDownloaded', 'success');
  }

  function downloadManifest() {
    downloadBlob(new Blob([manifestJson()], { type: 'application/json' }), 'manifest.json');
    notify('manifestDownloaded', 'success');
  }

  async function downloadFavicon() {
    downloadBlob(await createFavicon(iconSet), 'favicon.ico');
    notify('faviconDownloaded', 'success');
  }

  async function copyManifest() {
    await navigator.clipboard.writeText(manifestJson());
    notify('manifestCopied', 'success');
  }

  function onClick(selector, action, errorKey) {
    root.querySelector(selector).addEventListener('click', async () => {
      try {
        await action();
      } catch (error) {
        console.error(error);
        notify(errorKey, 'error');
      }
    });
  }

  onClick('[data-download-archive]', downloadArchive, 'zipFailed');
  onClick('[data-download-manifest]', downloadManifest, 'downloadFailed');
  onClick('[data-download-favicon]', downloadFavicon, 'faviconFailed');
  onClick('[data-copy-manifest]', copyManifest, 'copyFailed');

  return { generate, refreshManifest };
}
