import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class IchidanVerbConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (trimmed.length < 2 || !trimmed.endsWith('る')) return [];

    const stem = trimmed.slice(0, -1);
    const isKureru = trimmed === 'くれる' || trimmed === '呉れる';
    const isDekiru = trimmed === 'できる' || trimmed === '出来る';

    return [
      { form: ConjugationForm.NonPast, plain: `${stem}る`, formal: `${stem}ます` },
      { form: ConjugationForm.Negative, plain: `${stem}ない`, formal: `${stem}ません` },
      { form: ConjugationForm.Past, plain: `${stem}た`, formal: `${stem}ました` },
      { form: ConjugationForm.PastNegative, plain: `${stem}なかった`, formal: `${stem}ませんでした` },
      { form: ConjugationForm.Te, plain: `${stem}て`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${stem}ないで`, formal: null },
      {
        form: ConjugationForm.Potential,
        plain: isDekiru ? null : `${stem}られる`,
        formal: isDekiru ? null : `${stem}られます`,
      },
      { form: ConjugationForm.Passive, plain: `${stem}られる`, formal: `${stem}られます` },
      { form: ConjugationForm.Causative, plain: `${stem}させる`, formal: `${stem}させます` },
      { form: ConjugationForm.CausativePassive, plain: `${stem}させられる`, formal: `${stem}させられます` },
      { form: ConjugationForm.Volitional, plain: `${stem}よう`, formal: `${stem}ましょう` },
      { form: ConjugationForm.Imperative, plain: isKureru ? stem : `${stem}ろ`, formal: null },
      { form: ConjugationForm.Prohibitive, plain: `${trimmed}な`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${stem}れば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${stem}たら`, formal: null },
      { form: ConjugationForm.Desire, plain: `${stem}たい`, formal: `${stem}たいです` },
    ];
  }
}
