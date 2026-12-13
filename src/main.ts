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

function createWkIcon(name: string): Element {
  const template = document.createElement('template');
  template.innerHTML = `<wk-icon icon="${name}" aria-hidden="true"></wk-icon>`;
  return template.content.firstElementChild as Element;
}

function createFuriganaToggle(container: HTMLElement): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'wk-button wk-button--frameless wk-katsuyou__toggle';
  button.setAttribute('aria-pressed', 'false');

  const content = document.createElement('span');
  content.className = 'wk-button__content';

  const icon = document.createElement('span');
  icon.className = 'wk-button__icon wk-button__icon--before';
  icon.appendChild(createWkIcon('eye'));

  const text = document.createElement('span');
  text.className = 'wk-button__text';
  text.textContent = 'Show Furigana';

  content.appendChild(icon);
  content.appendChild(text);
  button.appendChild(content);

  button.addEventListener('click', () => {
    const visible = container.dataset.furigana !== 'true';
    container.dataset.furigana = visible ? 'true' : 'false';
    button.setAttribute('aria-pressed', String(visible));
    text.textContent = visible ? 'Hide Furigana' : 'Show Furigana';
  });

  return button;
}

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
  container.dataset.furigana = 'false';

  const openByDefault = state.on === 'itemPage' || state.on === 'lesson';
  const primaryReading = state.reading?.[0];
  const hasFurigana = Boolean(primaryReading && primaryReading !== word);

  if (hasFurigana) {
    container.appendChild(createFuriganaToggle(container));
  }

  for (const wordClass of classes) {
    const conjugations = engine.conjugate(word, wordClass);
    const readingConjugations =
      hasFurigana && primaryReading
        ? wordClass === WordClass.IrregularVerb &&
          word.endsWith('する') &&
          word.length === 3 &&
          primaryReading.endsWith('する')
          ? conjugations.map((row) => ({
              form: row.form,
              plain: row.plain
                ? `${primaryReading.slice(0, -2)}${row.plain.slice(1)}`
                : null,
              formal: row.formal
                ? `${primaryReading.slice(0, -2)}${row.formal.slice(1)}`
                : null,
            }))
          : engine.conjugate(primaryReading, wordClass)
        : undefined;
    container.appendChild(
      renderTable(wordClass, conjugations, openByDefault, readingConjugations),
    );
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
