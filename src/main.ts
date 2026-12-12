import type { WkItemInfoState } from './wk/wkItemInfo';

function renderConjugations(state: WkItemInfoState): HTMLElement {
  const container = document.createElement('p');
  container.textContent = 'Placeholder'
  return container;
}

function init(): void {
  if (typeof wkItemInfo === 'undefined') {
    console.error('WK Item Info Injector is not loaded.');
    return;
  }

  wkItemInfo
    .on('itemPage,lesson,lessonQuiz,review,extraStudy')
    .forType('vocabulary,kanaVocabulary')
    .under('reading')
    .append('Conjugations', renderConjugations);
}

init();
