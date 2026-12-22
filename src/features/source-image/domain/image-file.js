const MAX_SIZE_BYTES = 10 * 1024 * 1024;

/** Returns the message key of the problem, or null for a usable file. */
export function findFileProblem({ type, size }) {
  if (!type.startsWith('image/')) return 'notAnImage';
  if (size > MAX_SIZE_BYTES) return 'fileTooLarge';
  return null;
}

export function isSameFile(a, b) {
  return a !== null && a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
}

export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const units = ['Bytes', 'KB', 'MB'];
  const power = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${parseFloat((bytes / 1024 ** power).toFixed(2))} ${units[power]}`;
}
