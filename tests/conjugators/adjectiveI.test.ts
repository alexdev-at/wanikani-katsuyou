import { describe, expect, it } from 'vitest';
import { IAdjectiveConjugator } from '../../src/engine/conjugators/adjectiveI';
import { ConjugationForm } from '../../src/engine/types';

describe('IAdjectiveConjugator', () => {
  const conjugator = new IAdjectiveConjugator();

  it('conjugates a regular i-adjective', () => {
    expect(conjugator.conjugate('大きい')).toEqual([
      { form: ConjugationForm.NonPast, plain: '大きい', formal: '大きいです' },
      { form: ConjugationForm.Negative, plain: '大きくない', formal: '大きくないです' },
      { form: ConjugationForm.Past, plain: '大きかった', formal: '大きかったです' },
      { form: ConjugationForm.PastNegative, plain: '大きくなかった', formal: '大きくなかったです' },
      { form: ConjugationForm.Te, plain: '大きくて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '大きくなくて', formal: null },
      { form: ConjugationForm.Provisional, plain: '大きければ', formal: null },
      { form: ConjugationForm.Conditional, plain: '大きかったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: '大きく', formal: null },
    ]);
  });

  it('conjugates kanji 良い', () => {
    expect(conjugator.conjugate('良い')).toEqual([
      { form: ConjugationForm.NonPast, plain: '良い', formal: '良いです' },
      { form: ConjugationForm.Negative, plain: '良くない', formal: '良くないです' },
      { form: ConjugationForm.Past, plain: '良かった', formal: '良かったです' },
      { form: ConjugationForm.PastNegative, plain: '良くなかった', formal: '良くなかったです' },
      { form: ConjugationForm.Te, plain: '良くて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '良くなくて', formal: null },
      { form: ConjugationForm.Provisional, plain: '良ければ', formal: null },
      { form: ConjugationForm.Conditional, plain: '良かったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: '良く', formal: null },
    ]);
  });

  it('conjugates irregular kana いい', () => {
    expect(conjugator.conjugate('いい')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'いい', formal: 'いいです' },
      { form: ConjugationForm.Negative, plain: 'よくない', formal: 'よくないです' },
      { form: ConjugationForm.Past, plain: 'よかった', formal: 'よかったです' },
      { form: ConjugationForm.PastNegative, plain: 'よくなかった', formal: 'よくなかったです' },
      { form: ConjugationForm.Te, plain: 'よくて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'よくなくて', formal: null },
      { form: ConjugationForm.Provisional, plain: 'よければ', formal: null },
      { form: ConjugationForm.Conditional, plain: 'よかったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: 'よく', formal: null },
    ]);
  });

  it('conjugates いい compounds like 気持ちいい and 運がいい', () => {
    expect(conjugator.conjugate('気持ちいい')).toEqual([
      { form: ConjugationForm.NonPast, plain: '気持ちいい', formal: '気持ちいいです' },
      { form: ConjugationForm.Negative, plain: '気持ちよくない', formal: '気持ちよくないです' },
      { form: ConjugationForm.Past, plain: '気持ちよかった', formal: '気持ちよかったです' },
      { form: ConjugationForm.PastNegative, plain: '気持ちよくなかった', formal: '気持ちよくなかったです' },
      { form: ConjugationForm.Te, plain: '気持ちよくて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '気持ちよくなくて', formal: null },
      { form: ConjugationForm.Provisional, plain: '気持ちよければ', formal: null },
      { form: ConjugationForm.Conditional, plain: '気持ちよかったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: '気持ちよく', formal: null },
    ]);

    expect(conjugator.conjugate('運がいい')).toContainEqual({
      form: ConjugationForm.Past,
      plain: '運がよかった',
      formal: '運がよかったです',
    });
  });

  it('conjugates かわいい and 可愛い regularly', () => {
    expect(conjugator.conjugate('かわいい')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'かわいい', formal: 'かわいいです' },
      { form: ConjugationForm.Negative, plain: 'かわいくない', formal: 'かわいくないです' },
      { form: ConjugationForm.Past, plain: 'かわいかった', formal: 'かわいかったです' },
      { form: ConjugationForm.PastNegative, plain: 'かわいくなかった', formal: 'かわいくなかったです' },
      { form: ConjugationForm.Te, plain: 'かわいくて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: 'かわいくなくて', formal: null },
      { form: ConjugationForm.Provisional, plain: 'かわいければ', formal: null },
      { form: ConjugationForm.Conditional, plain: 'かわいかったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: 'かわいく', formal: null },
    ]);

    expect(conjugator.conjugate('可愛い')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '可愛くない',
      formal: '可愛くないです',
    });

    expect(conjugator.conjugate('大人かわいい')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '大人かわいくない',
      formal: '大人かわいくないです',
    });
  });

  it('omits double-negative forms for ない and 無い while keeping other -ない adjectives intact', () => {
    expect(conjugator.conjugate('ない')).toEqual([
      { form: ConjugationForm.NonPast, plain: 'ない', formal: 'ないです' },
      { form: ConjugationForm.Negative, plain: null, formal: null },
      { form: ConjugationForm.Past, plain: 'なかった', formal: 'なかったです' },
      { form: ConjugationForm.PastNegative, plain: null, formal: null },
      { form: ConjugationForm.Te, plain: 'なくて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: null, formal: null },
      { form: ConjugationForm.Provisional, plain: 'なければ', formal: null },
      { form: ConjugationForm.Conditional, plain: 'なかったら', formal: null },
      { form: ConjugationForm.Adverbial, plain: 'なく', formal: null },
    ]);

    expect(conjugator.conjugate('無い')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: null,
      formal: null,
    });

    expect(conjugator.conjugate('少ない')).toContainEqual({
      form: ConjugationForm.Negative,
      plain: '少なくない',
      formal: '少なくないです',
    });
  });

  it('returns empty array for blank or invalid endings', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('い')).toEqual([]);
    expect(conjugator.conjugate('静か')).toEqual([]);
  });
});
