import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class NounConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];

    return [
      { form: ConjugationForm.NonPast, plain: `${trimmed}だ`, formal: `${trimmed}です` },
      { form: ConjugationForm.Negative, plain: `${trimmed}じゃない`, formal: `${trimmed}ではありません` },
      { form: ConjugationForm.Past, plain: `${trimmed}だった`, formal: `${trimmed}でした` },
      { form: ConjugationForm.PastNegative, plain: `${trimmed}じゃなかった`, formal: `${trimmed}ではありませんでした` },
      { form: ConjugationForm.Te, plain: `${trimmed}で`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${trimmed}じゃなくて`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${trimmed}なら`, formal: null },
    ];
  }
}
