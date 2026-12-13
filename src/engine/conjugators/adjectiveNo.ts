import { type Conjugation, ConjugationForm } from '../types';
import { NounConjugator } from './noun';

export class NoAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    return [
      ...super.conjugate(word),
      { form: ConjugationForm.Modifier, plain: `${word}の`, formal: null },
    ];
  }
}
