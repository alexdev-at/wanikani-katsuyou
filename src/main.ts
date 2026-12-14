import { ensureStyles, renderConjugationGroup } from './ui/renderGroup';
import { initLessons, syncLessonTab } from './wk/lessons';
import { getDisplayMode, getSettings, initSettings } from './wk/settings';
import type { WkItemInfoState } from './wk/wkItemInfo';

function renderConjugations(state: WkItemInfoState): HTMLElement | null {
  const word = state.characters;
  if (!word || !state.partOfSpeech) return null;

  const settings = getSettings();
  const mode = getDisplayMode(state.on, settings);
  if (mode === 'hidden') return null;

  return renderConjugationGroup({
    word,
    partOfSpeech: state.partOfSpeech,
    reading: state.reading?.[0],
    openByDefault: mode === 'expanded',
    settings,
  });
}

function init(): void {
  ensureStyles();
  initLessons();

  const handle =
    typeof wkItemInfo === 'undefined'
      ? null
      : wkItemInfo
          .on('itemPage,lessonQuiz,review,extraStudy')
          .forType('vocabulary,kanaVocabulary')
          .under('meaning,reading')
          .append('Conjugations', renderConjugations);

  if (!handle) {
    console.error('WK Item Info Injector is not loaded.');
  }

  void initSettings(() => {
    if (typeof wkItemInfo !== 'undefined' && wkItemInfo.currentState.on) {
      handle?.renew();
    }
    syncLessonTab();
  });
}

init();
