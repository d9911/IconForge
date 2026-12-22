export function createDropZone({ zone, input, button, onFile }) {
  input.addEventListener('change', () => {
    if (input.files[0]) onFile(input.files[0]);
    // Allows choosing the same file again.
    input.value = '';
  });

  // The whole zone is clickable; the button gives the same action to the keyboard.
  zone.addEventListener('click', () => input.click());
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    input.click();
  });
  input.addEventListener('click', (event) => event.stopPropagation());

  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    zone.classList.add('is-dragover');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('is-dragover'));
  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('is-dragover');
    if (event.dataTransfer.files[0]) onFile(event.dataTransfer.files[0]);
  });
}
