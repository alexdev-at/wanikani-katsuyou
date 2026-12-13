import type { Conjugation, WordClass } from '../engine/types';
import { renderFurigana } from './furigana';

function createValueCell(
  value: string | null,
  reading: string | null,
): HTMLTableCellElement {
  const td = document.createElement('td');
  if (value === null) {
    td.textContent = '—';
    td.className = 'wk-katsuyou__empty';
  } else {
    td.lang = 'ja';
    td.appendChild(renderFurigana(value, reading));
  }
  return td;
}

export function renderTable(
  wordClass: WordClass,
  conjugations: Conjugation[],
  open = true,
  readingConjugations?: Conjugation[],
): HTMLElement {
  const details = document.createElement('details');
  details.className = 'wk-katsuyou';
  details.open = open;

  const summary = document.createElement('summary');
  summary.className = 'wk-katsuyou__summary';
  summary.textContent = wordClass;
  details.appendChild(summary);

  const table = document.createElement('table');
  table.className = 'wk-katsuyou__table';

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  for (const heading of ['Form', 'Plain', 'Formal']) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = heading;
    headerRow.appendChild(th);
  }
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (let i = 0; i < conjugations.length; i++) {
    const row = conjugations[i];
    if (!row) continue;
    const readingRow = readingConjugations?.[i];

    const tr = document.createElement('tr');

    const formCell = document.createElement('th');
    formCell.scope = 'row';
    formCell.textContent = row.form;
    tr.appendChild(formCell);

    tr.appendChild(createValueCell(row.plain, readingRow?.plain ?? null));
    tr.appendChild(createValueCell(row.formal, readingRow?.formal ?? null));
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);

  details.appendChild(table);
  return details;
}
