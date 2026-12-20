import { describe, expect, it } from 'vitest';
import { IrregularVerbConjugator } from '../../src/engine/conjugators/irregular';
import { ConjugationForm } from '../../src/engine/types';

describe('IrregularVerbConjugator', () => {
  const conjugator = new IrregularVerbConjugator();

  it('conjugates standalone する', () => {
    expect(conjugator.conjugate('する')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'する', formal: 'します' },
      { form: ConjugationForm.Negative, plain: 'しない', formal: 'しません' },
      { form: ConjugationForm.Past, plain: 'した', formal: 'しました' },
      { form: ConjugationForm.PastNegative, plain: 'しなかった', formal: 'しませんでした' },
      { form: ConjugationForm.Te, plain: 'して', formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'しないで', formal: null },
      { form: ConjugationForm.Potential, plain: 'できる', formal: 'できます' },
      { form: ConjugationForm.Passive, plain: 'される', formal: 'されます' },
      { form: ConjugationForm.Causative, plain: 'させる', formal: 'させます' },
      { form: ConjugationForm.CausativePassive, plain: 'させられる', formal: 'させられます' },
      { form: ConjugationForm.Volitional, plain: 'しよう', formal: 'しましょう' },
      { form: ConjugationForm.Imperative, plain: 'しろ', formal: null },
      { form: ConjugationForm.Prohibitive, plain: 'するな', formal: null },
      { form: ConjugationForm.Provisional, plain: 'すれば', formal: null },
      { form: ConjugationForm.Conditional, plain: 'したら', formal: null },
      { form: ConjugationForm.Desire, plain: 'したい', formal: 'したいです' },
    ]);
  });

  it('conjugates compound する verbs and bare verbal nouns identically', () => {
    expect(conjugator.conjugate('勉強する')).toEqual(conjugator.conjugate('勉強'));
    expect(conjugator.conjugate('勉強')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: '勉強できる',
      formal: '勉強できます',
    });
  });

  it('handles 1-kanji する verb potentials and 愛する negatives', () => {
    const aisuru = conjugator.conjugate('愛する');
    expect(aisuru).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '愛さない',
      formal: '愛しません',
    });
    expect(aisuru).toContainEqual({
      form: ConjugationForm.PastNegative,
      plain: '愛さなかった',
      formal: '愛しませんでした',
    });
    expect(aisuru).toContainEqual({
      form: ConjugationForm.NegativeTe,
      plain: '愛さないで',
      formal: null,
    });
    expect(aisuru).toContainEqual({
      form: ConjugationForm.Potential,
      plain: '愛せる',
      formal: '愛せます',
    });
    expect(conjugator.conjugate('達する')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '達しない',
      formal: '達しません',
    });
    expect(conjugator.conjugate('達する')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: '達せられる',
      formal: '達せられます',
    });
    expect(conjugator.conjugate('旅')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: '旅できる',
      formal: '旅できます',
    });
    expect(conjugator.conjugate('損')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: '損できる',
      formal: '損できます',
    });
  });

  it('conjugates 来る, くる, and 来る compounds', () => {
    expect(conjugator.conjugate('来る')).toEqual([
      { form: ConjugationForm.NonPast, plain: '来る', formal: '来ます' },
      { form: ConjugationForm.Negative, plain: '来ない', formal: '来ません' },
      { form: ConjugationForm.Past, plain: '来た', formal: '来ました' },
      { form: ConjugationForm.PastNegative, plain: '来なかった', formal: '来ませんでした' },
      { form: ConjugationForm.Te, plain: '来て', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '来ないで', formal: null },
      { form: ConjugationForm.Potential, plain: '来られる', formal: '来られます' },
      { form: ConjugationForm.Passive, plain: '来られる', formal: '来られます' },
      { form: ConjugationForm.Causative, plain: '来させる', formal: '来させます' },
      { form: ConjugationForm.CausativePassive, plain: '来させられる', formal: '来させられます' },
      { form: ConjugationForm.Volitional, plain: '来よう', formal: '来ましょう' },
      { form: ConjugationForm.Imperative, plain: '来い', formal: null },
      { form: ConjugationForm.Prohibitive, plain: '来るな', formal: null },
      { form: ConjugationForm.Provisional, plain: '来れば', formal: null },
      { form: ConjugationForm.Conditional, plain: '来たら', formal: null },
      { form: ConjugationForm.Desire, plain: '来たい', formal: '来たいです' },
    ]);

    expect(conjugator.conjugate('くる')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'くる', formal: 'きます' },
      { form: ConjugationForm.Negative, plain: 'こない', formal: 'きません' },
      { form: ConjugationForm.Past, plain: 'きた', formal: 'きました' },
      { form: ConjugationForm.PastNegative, plain: 'こなかった', formal: 'きませんでした' },
      { form: ConjugationForm.Te, plain: 'きて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'こないで', formal: null },
      { form: ConjugationForm.Potential, plain: 'こられる', formal: 'こられます' },
      { form: ConjugationForm.Passive, plain: 'こられる', formal: 'こられます' },
      { form: ConjugationForm.Causative, plain: 'こさせる', formal: 'こさせます' },
      { form: ConjugationForm.CausativePassive, plain: 'こさせられる', formal: 'こさせられます' },
      { form: ConjugationForm.Volitional, plain: 'こよう', formal: 'きましょう' },
      { form: ConjugationForm.Imperative, plain: 'こい', formal: null },
      { form: ConjugationForm.Prohibitive, plain: 'くるな', formal: null },
      { form: ConjugationForm.Provisional, plain: 'くれば', formal: null },
      { form: ConjugationForm.Conditional, plain: 'きたら', formal: null },
      { form: ConjugationForm.Desire, plain: 'きたい', formal: 'きたいです' },
    ]);

    expect(conjugator.conjugate('持って来る')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: '持って来い',
      formal: null,
    });
  });

  it('conjugates ある and 有る', () => {
    expect(conjugator.conjugate('ある')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'ある', formal: 'あります' },
      { form: ConjugationForm.Negative, plain: 'ない', formal: 'ありません' },
      { form: ConjugationForm.Past, plain: 'あった', formal: 'ありました' },
      { form: ConjugationForm.PastNegative, plain: 'なかった', formal: 'ありませんでした' },
      { form: ConjugationForm.Te, plain: 'あって', formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'なくて', formal: null },
      { form: ConjugationForm.Potential, plain: null, formal: null },
      { form: ConjugationForm.Passive, plain: null, formal: null },
      { form: ConjugationForm.Causative, plain: null, formal: null },
      { form: ConjugationForm.CausativePassive, plain: null, formal: null },
      { form: ConjugationForm.Volitional, plain: null, formal: null },
      { form: ConjugationForm.Imperative, plain: null, formal: null },
      { form: ConjugationForm.Prohibitive, plain: null, formal: null },
      { form: ConjugationForm.Provisional, plain: 'あれば', formal: null },
      { form: ConjugationForm.Conditional, plain: 'あったら', formal: null },
      { form: ConjugationForm.Desire, plain: null, formal: null },
    ]);

    expect(conjugator.conjugate('有る')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: 'ない',
      formal: '有りません',
    });
  });

  it('conjugates literary ずる verbs', () => {
    expect(conjugator.conjugate('応ずる')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '応じない',
      formal: '応じません',
    });
    expect(conjugator.conjugate('応ずる')).toContainEqual({
      form: ConjugationForm.Provisional,
      plain: '応ずれば',
      formal: null,
    });
  });

  it('returns empty array for blank input', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('   ')).toEqual([]);
  });
});
