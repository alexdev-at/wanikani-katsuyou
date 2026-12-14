import styles from './ui/styles.css?inline';
import { Engine, WordClass } from './engine/engine';
import { renderTable } from './ui/renderTable';
import { classify } from './wk/classify';
import {
  getSettings,
  initSettings,
  isOpenByDefault,
  isWordClassEnabled,
} from './wk/settings';
import type { WkItemInfoState } from './wk/wkItemInfo';

const STYLE_ID = 'wk-katsuyou-styles';
const engine = new Engine();

function ensureStyles(): void {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = styles;
  document.head.appendChild(style);
}

function createWkIcon(name: string): Element {
  const template = document.createElement('template');
  template.innerHTML = `<wk-icon icon="${name}" aria-hidden="true"></wk-icon>`;
  return template.content.firstElementChild as Element;
}

function createFuriganaToggle(
  container: HTMLElement,
  initialVisible: boolean,
): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'wk-button wk-button--frameless wk-katsuyou__toggle';
  button.setAttribute('aria-pressed', String(initialVisible));

  const content = document.createElement('span');
  content.className = 'wk-button__content';

  const icon = document.createElement('span');
  icon.className = 'wk-button__icon wk-button__icon--before';
  icon.appendChild(createWkIcon('eye'));

  const text = document.createElement('span');
  text.className = 'wk-button__text';
  text.textContent = initialVisible ? 'Hide Furigana' : 'Show Furigana';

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
  ensureStyles();
  const word = state.characters;
  if (!word || !state.partOfSpeech) return null;

  const settings = getSettings();
  const classes = classify(word, state.partOfSpeech).filter((wordClass) =>
    isWordClassEnabled(wordClass, settings),
  );
  if (classes.length === 0) return null;

  const container = document.createElement('div');
  container.className = 'wk-katsuyou-group';
  container.dataset.furigana = String(settings.showFuriganaByDefault);

  const openByDefault = isOpenByDefault(state.on, settings);
  const primaryReading = state.reading?.[0];
  const hasFurigana = Boolean(primaryReading && primaryReading !== word);
  const tables: HTMLElement[] = [];

  for (const wordClass of classes) {
    const conjugations = engine.conjugate(word, wordClass);
    if (conjugations.length === 0) continue;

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

    tables.push(
      renderTable(wordClass, conjugations, openByDefault, readingConjugations),
    );
  }

  if (tables.length === 0) return null;

  if (hasFurigana) {
    container.appendChild(
      createFuriganaToggle(container, settings.showFuriganaByDefault),
    );
  }
  for (const table of tables) {
    container.appendChild(table);
  }

  return container;
}

function init(): void {
  if (typeof wkItemInfo === 'undefined') {
    console.error('WK Item Info Injector is not loaded.');
    return;
  }

  ensureStyles();
  const handle = wkItemInfo
    .on('itemPage,lesson,lessonQuiz,review,extraStudy')
    .forType('vocabulary,kanaVocabulary')
    .under('meaning,reading')
    .append('Conjugations', renderConjugations);

  void initSettings(() => {
    if (wkItemInfo.currentState.on) {
      handle?.renew();
    }
  });
}

init();
