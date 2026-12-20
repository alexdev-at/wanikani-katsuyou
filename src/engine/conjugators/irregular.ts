import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

export class IrregularVerbConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];

    if (trimmed === 'ある' || trimmed === '有る' || trimmed === '在る') {
      return this.conjugateAru(trimmed);
    }

    if (
      trimmed.endsWith('来る') ||
      trimmed === 'くる' ||
      trimmed.endsWith('てくる') ||
      trimmed.endsWith('でくる')
    ) {
      return this.conjugateKuru(trimmed);
    }

    if (trimmed.endsWith('ずる') && trimmed.length > 2) {
      return this.conjugateZuru(trimmed.slice(0, -2));
    }

    const hasSuruSuffix = trimmed.endsWith('する');
    const prefix = hasSuruSuffix ? trimmed.slice(0, -2) : trimmed;
    return this.conjugateSuru(prefix, hasSuruSuffix);
  }

  private conjugateSuru(prefix: string, hasSuruSuffix: boolean): Conjugation[] {
    const isSingleCharSuru = hasSuruSuffix && prefix.length === 1;
    const isAisuru = hasSuruSuffix && prefix === '愛';
    const negativeStem = isAisuru ? 'さ' : 'し';
    const potentialPlain = isSingleCharSuru
      ? isAisuru
        ? `${prefix}せる`
        : `${prefix}せられる`
      : `${prefix}できる`;
    const potentialFormal = isSingleCharSuru
      ? isAisuru
        ? `${prefix}せます`
        : `${prefix}せられます`
      : `${prefix}できます`;

    return [
      { form: ConjugationForm.NonPast, plain: `${prefix}する`, formal: `${prefix}します` },
      { form: ConjugationForm.Negative, plain: `${prefix}${negativeStem}ない`, formal: `${prefix}しません` },
      { form: ConjugationForm.Past, plain: `${prefix}した`, formal: `${prefix}しました` },
      { form: ConjugationForm.PastNegative, plain: `${prefix}${negativeStem}なかった`, formal: `${prefix}しませんでした` },
      { form: ConjugationForm.Te, plain: `${prefix}して`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${prefix}${negativeStem}ないで`, formal: null },
      { form: ConjugationForm.Potential, plain: potentialPlain, formal: potentialFormal },
      { form: ConjugationForm.Passive, plain: `${prefix}される`, formal: `${prefix}されます` },
      { form: ConjugationForm.Causative, plain: `${prefix}させる`, formal: `${prefix}させます` },
      { form: ConjugationForm.CausativePassive, plain: `${prefix}させられる`, formal: `${prefix}させられます` },
      { form: ConjugationForm.Volitional, plain: `${prefix}しよう`, formal: `${prefix}しましょう` },
      { form: ConjugationForm.Imperative, plain: `${prefix}しろ`, formal: null },
      { form: ConjugationForm.Prohibitive, plain: `${prefix}するな`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${prefix}すれば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${prefix}したら`, formal: null },
      { form: ConjugationForm.Desire, plain: `${prefix}したい`, formal: `${prefix}したいです` },
    ];
  }

  private conjugateKuru(word: string): Conjugation[] {
    const prefix = word.slice(0, -2);
    const isKana = word.endsWith('くる');
    const u = isKana ? 'く' : '来';
    const i = isKana ? 'き' : '来';
    const o = isKana ? 'こ' : '来';

    return [
      { form: ConjugationForm.NonPast, plain: `${prefix}${u}る`, formal: `${prefix}${i}ます` },
      { form: ConjugationForm.Negative, plain: `${prefix}${o}ない`, formal: `${prefix}${i}ません` },
      { form: ConjugationForm.Past, plain: `${prefix}${i}た`, formal: `${prefix}${i}ました` },
      { form: ConjugationForm.PastNegative, plain: `${prefix}${o}なかった`, formal: `${prefix}${i}ませんでした` },
      { form: ConjugationForm.Te, plain: `${prefix}${i}て`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${prefix}${o}ないで`, formal: null },
      { form: ConjugationForm.Potential, plain: `${prefix}${o}られる`, formal: `${prefix}${o}られます` },
      { form: ConjugationForm.Passive, plain: `${prefix}${o}られる`, formal: `${prefix}${o}られます` },
      { form: ConjugationForm.Causative, plain: `${prefix}${o}させる`, formal: `${prefix}${o}させます` },
      { form: ConjugationForm.CausativePassive, plain: `${prefix}${o}させられる`, formal: `${prefix}${o}させられます` },
      { form: ConjugationForm.Volitional, plain: `${prefix}${o}よう`, formal: `${prefix}${i}ましょう` },
      { form: ConjugationForm.Imperative, plain: `${prefix}${o}い`, formal: null },
      { form: ConjugationForm.Prohibitive, plain: `${prefix}${u}るな`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${prefix}${u}れば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${prefix}${i}たら`, formal: null },
      { form: ConjugationForm.Desire, plain: `${prefix}${i}たい`, formal: `${prefix}${i}たいです` },
    ];
  }

  private conjugateAru(word: string): Conjugation[] {
    const base = word.slice(0, -1);

    return [
      { form: ConjugationForm.NonPast, plain: word, formal: `${base}ります` },
      { form: ConjugationForm.Negative, plain: 'ない', formal: `${base}りません` },
      { form: ConjugationForm.Past, plain: `${base}った`, formal: `${base}りました` },
      { form: ConjugationForm.PastNegative, plain: 'なかった', formal: `${base}りませんでした` },
      { form: ConjugationForm.Te, plain: `${base}って`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'なくて', formal: null },
      { form: ConjugationForm.Potential, plain: null, formal: null },
      { form: ConjugationForm.Passive, plain: null, formal: null },
      { form: ConjugationForm.Causative, plain: null, formal: null },
      { form: ConjugationForm.CausativePassive, plain: null, formal: null },
      { form: ConjugationForm.Volitional, plain: null, formal: null },
      { form: ConjugationForm.Imperative, plain: null, formal: null },
      { form: ConjugationForm.Prohibitive, plain: null, formal: null },
      { form: ConjugationForm.Provisional, plain: `${base}れば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${base}ったら`, formal: null },
      { form: ConjugationForm.Desire, plain: null, formal: null },
    ];
  }

  private conjugateZuru(prefix: string): Conjugation[] {
    return [
      { form: ConjugationForm.NonPast, plain: `${prefix}ずる`, formal: `${prefix}じます` },
      { form: ConjugationForm.Negative, plain: `${prefix}じない`, formal: `${prefix}じません` },
      { form: ConjugationForm.Past, plain: `${prefix}じた`, formal: `${prefix}じました` },
      { form: ConjugationForm.PastNegative, plain: `${prefix}じなかった`, formal: `${prefix}じませんでした` },
      { form: ConjugationForm.Te, plain: `${prefix}じて`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${prefix}じないで`, formal: null },
      { form: ConjugationForm.Potential, plain: `${prefix}じられる`, formal: `${prefix}じられます` },
      { form: ConjugationForm.Passive, plain: `${prefix}じられる`, formal: `${prefix}じられます` },
      { form: ConjugationForm.Causative, plain: `${prefix}じさせる`, formal: `${prefix}じさせます` },
      { form: ConjugationForm.CausativePassive, plain: `${prefix}じさせられる`, formal: `${prefix}じさせられます` },
      { form: ConjugationForm.Volitional, plain: `${prefix}じよう`, formal: `${prefix}じましょう` },
      { form: ConjugationForm.Imperative, plain: `${prefix}じろ`, formal: null },
      { form: ConjugationForm.Prohibitive, plain: `${prefix}ずるな`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${prefix}ずれば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${prefix}じたら`, formal: null },
      { form: ConjugationForm.Desire, plain: `${prefix}じたい`, formal: `${prefix}じたいです` },
    ];
  }
}
