import { copyDesign } from './infrastructure/copy-design.js';

const FEEDBACK_MS = 1500;

/** An unlabelled ornament in the footer. Its color is the only sign of the result. */
export function createDesignPrompt(root = document) {
  const button = root.querySelector('[data-copy-design]');
  let resetTimer;

  function showResult(result) {
    button.dataset.copyDesign = result;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.dataset.copyDesign = '';
    }, FEEDBACK_MS);
  }

  button.addEventListener('click', async () => {
    try {
      await copyDesign();
      showResult('copied');
    } catch (error) {
      console.error(error);
      showResult('failed');
    }
  });
}
