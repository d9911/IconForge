import { readSetting, writeSetting } from '../../shared/settings.js';
import { DEFAULT_SETTINGS, parseSettings } from './domain/icon-settings.js';
import { createSettingsForm } from './ui/settings-form.js';

const STORAGE_KEY = 'iconForgeSettings';
const SAVED_NOTE_MS = 2000;

export function createIconSettings({ notify, onChange, onSubmit, root = document }) {
  const savedNote = root.querySelector('[data-saved-note]');
  let noteTimer;

  function save() {
    writeSetting(STORAGE_KEY, JSON.stringify(form.read()));
    savedNote.classList.add('is-visible');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => savedNote.classList.remove('is-visible'), SAVED_NOTE_MS);
    onChange();
  }

  const form = createSettingsForm({
    form: root.querySelector('[data-settings-form]'),
    onChange: save,
    onSubmit,
    onReset() {
      form.write(DEFAULT_SETTINGS);
      save();
      notify('settingsReset', 'success');
    },
  });
  form.write(parseSettings(readSetting(STORAGE_KEY)));

  return { read: form.read };
}
