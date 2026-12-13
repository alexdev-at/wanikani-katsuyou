import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class IAdjectiveConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const stem =
      word.endsWith('いい') && word !== 'かわいい'
        ? `${word.slice(0, -2)}よ`
        : word.slice(0, -1);

    return [
      { form: ConjugationForm.NonPast, plain: word, formal: `${word}です` },
      { form: ConjugationForm.Negative, plain: `${stem}くない`, formal: `${stem}くないです` },
      { form: ConjugationForm.Past, plain: `${stem}かった`, formal: `${stem}かったです` },
      { form: ConjugationForm.PastNegative, plain: `${stem}くなかった`, formal: `${stem}くなかったです` },
      { form: ConjugationForm.Te, plain: `${stem}くて`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${stem}くなくて`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${stem}ければ`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${stem}かったら`, formal: null },
      { form: ConjugationForm.Adverbial, plain: `${stem}く`, formal: null },
    ];
  }
}
