import { type Conjugation, ConjugationForm } from '../types';
import { NounConjugator } from './noun';

export class NaAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];

    const isOnaji = trimmed === '同じ' || trimmed === 'おなじ';

    return [
      ...super.conjugate(trimmed),
      {
        form: ConjugationForm.Modifier,
        plain: isOnaji ? trimmed : `${trimmed}な`,
        formal: null,
      },
      {
        form: ConjugationForm.Adverbial,
        plain: isOnaji ? `${trimmed}く` : `${trimmed}に`,
        formal: null,
      },
    ];
  }
}
