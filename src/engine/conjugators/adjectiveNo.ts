import { type Conjugation, ConjugationForm } from '../types';
import { NounConjugator } from './noun';

export class NoAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];

    return [
      ...super.conjugate(trimmed),
      { form: ConjugationForm.Modifier, plain: `${trimmed}の`, formal: null },
    ];
  }
}
