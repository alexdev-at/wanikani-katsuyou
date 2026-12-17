import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class IAdjectiveConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (trimmed.length < 2 || !trimmed.endsWith('い')) return [];

    const stem =
      trimmed.endsWith('いい') && !trimmed.endsWith('かわいい')
        ? `${trimmed.slice(0, -2)}よ`
        : trimmed.slice(0, -1);
    const isNai = trimmed === 'ない' || trimmed === '無い';

    return [
      { form: ConjugationForm.NonPast, plain: trimmed, formal: `${trimmed}です` },
      {
        form: ConjugationForm.Negative,
        plain: isNai ? null : `${stem}くない`,
        formal: isNai ? null : `${stem}くないです`,
      },
      { form: ConjugationForm.Past, plain: `${stem}かった`, formal: `${stem}かったです` },
      {
        form: ConjugationForm.PastNegative,
        plain: isNai ? null : `${stem}くなかった`,
        formal: isNai ? null : `${stem}くなかったです`,
      },
      { form: ConjugationForm.Te, plain: `${stem}くて`, formal: null },
      {
        form: ConjugationForm.NegativeTe,
        plain: isNai ? null : `${stem}くなくて`,
        formal: null,
      },
      { form: ConjugationForm.Provisional, plain: `${stem}ければ`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${stem}かったら`, formal: null },
      { form: ConjugationForm.Adverbial, plain: `${stem}く`, formal: null },
    ];
  }
}
