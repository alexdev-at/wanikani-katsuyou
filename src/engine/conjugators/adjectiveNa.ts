import { type Conjugation, ConjugationForm } from '../types';
import { NounConjugator } from './noun';

export class NaAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    return [
      ...super.conjugate(word),
      { form: ConjugationForm.Modifier, plain: `${word}な`, formal: null },
      { form: ConjugationForm.Adverbial, plain: `${word}に`, formal: null },
    ];
  }
}
