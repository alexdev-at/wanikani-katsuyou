import { type Conjugation, ConjugationForm } from '../types';
import { NounConjugator } from './noun';

export class NaAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];

    return [
      ...super.conjugate(trimmed),
      { form: ConjugationForm.Modifier, plain: `${trimmed}な`, formal: null },
      { form: ConjugationForm.Adverbial, plain: `${trimmed}に`, formal: null },
    ];
  }
}
