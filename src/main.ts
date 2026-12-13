import './ui/styles.css';
import { Engine, WordClass } from './engine/engine';
import { renderTable } from './ui/renderTable';
import type { WkItemInfoState } from './wk/wkItemInfo';

const POS_TO_WORD_CLASS: Record<string, WordClass> = {
  'ichidan verb': WordClass.IchidanVerb,
  'godan verb': WordClass.GodanVerb,
  'する verb': WordClass.IrregularVerb,
  'verbal noun': WordClass.IrregularVerb,
  'い adjective': WordClass.IAdjective,
  'な adjective': WordClass.NaAdjective,
  'の adjective': WordClass.NoAdjective,
  noun: WordClass.Noun,
};

const engine = new Engine();

function renderConjugations(state: WkItemInfoState): HTMLElement | null {
  const word = state.characters;
  if (!word || !state.partOfSpeech) return null;

  const classes = new Set<WordClass>();
  for (const pos of state.partOfSpeech) {
    const mapped = POS_TO_WORD_CLASS[pos.toLowerCase()];
    if (mapped !== undefined) {
      classes.add(mapped);
    }
  }

  if (classes.size === 0) return null;

  const container = document.createElement('div');
  container.className = 'wk-katsuyou-group';

  const openByDefault = state.on === 'itemPage' || state.on === 'lesson';
  for (const wordClass of classes) {
    const conjugations = engine.conjugate(word, wordClass);
    container.appendChild(renderTable(wordClass, conjugations, openByDefault));
  }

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
