import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class NounConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    return [
      { form: ConjugationForm.NonPast, plain: `${word}だ`, formal: `${word}です` },
      { form: ConjugationForm.Negative, plain: `${word}じゃない`, formal: `${word}ではありません` },
      { form: ConjugationForm.Past, plain: `${word}だった`, formal: `${word}でした` },
      { form: ConjugationForm.PastNegative, plain: `${word}じゃなかった`, formal: `${word}ではありませんでした` },
      { form: ConjugationForm.Te, plain: `${word}で`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${word}じゃなくて`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${word}なら`, formal: null },
    ];
  }
}
