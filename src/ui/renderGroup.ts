import styles from './styles.css?inline';
import { Engine, WordClass } from '../engine/engine';
import { classify } from '../wk/classify';
import { isWordClassEnabled, type Settings } from '../wk/settings';
import { renderTable } from './renderTable';

const STYLE_ID = 'wk-katsuyou-styles';
const engine = new Engine();

export function ensureStyles(): void {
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

export interface RenderConjugationGroupOptions {
  word: string;
  partOfSpeech: string[];
  reading?: string;
  openByDefault: boolean;
  settings: Settings;
}

export function renderConjugationGroup({
  word,
  partOfSpeech,
  reading,
  openByDefault,
  settings,
}: RenderConjugationGroupOptions): HTMLElement | null {
  ensureStyles();
  const classes = classify(word, partOfSpeech).filter((wordClass) =>
    isWordClassEnabled(wordClass, settings),
  );
  if (classes.length === 0) return null;

  const container = document.createElement('div');
  container.className = 'wk-katsuyou-group';
  container.dataset.furigana = String(settings.showFuriganaByDefault);

  const hasFurigana = Boolean(reading && reading !== word);
  const tables: HTMLElement[] = [];

  for (const wordClass of classes) {
    const conjugations = engine.conjugate(word, wordClass);
    if (conjugations.length === 0) continue;

    const readingConjugations =
      hasFurigana && reading
        ? wordClass === WordClass.IrregularVerb &&
          word.endsWith('する') &&
          word.length === 3 &&
          reading.endsWith('する')
          ? conjugations.map((row) => ({
              form: row.form,
              plain: row.plain
                ? `${reading.slice(0, -2)}${row.plain.slice(1)}`
                : null,
              formal: row.formal
                ? `${reading.slice(0, -2)}${row.formal.slice(1)}`
                : null,
            }))
          : engine.conjugate(reading, wordClass)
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
