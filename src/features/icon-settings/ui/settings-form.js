export function createSettingsForm({ form, onChange, onSubmit, onReset }) {
  const { elements } = form;

  function renderValues() {
    form.querySelectorAll('[data-value-of]').forEach((output) => {
      const input = elements[output.dataset.valueOf];
      output.textContent = input.type === 'range' ? `${input.value}%` : input.value.toUpperCase();
    });
  }

  form.addEventListener('input', () => {
    renderValues();
    onChange();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    onSubmit();
  });
  // type="reset" would restore the HTML attributes, not DEFAULT_SETTINGS.
  form.addEventListener('reset', (event) => {
    event.preventDefault();
    onReset();
  });

  return {
    read: () => ({
      appName: elements.appName.value,
      shortName: elements.shortName.value,
      themeColor: elements.themeColor.value,
      backgroundColor: elements.backgroundColor.value,
      cornerRadius: elements.cornerRadius.valueAsNumber,
      padding: elements.padding.valueAsNumber,
      addBackground: elements.addBackground.checked,
      useMinimalSet: elements.useMinimalSet.checked,
    }),
    write(settings) {
      for (const [name, value] of Object.entries(settings)) {
        if (typeof value === 'boolean') elements[name].checked = value;
        else elements[name].value = value;
      }
      renderValues();
    },
  };
}
