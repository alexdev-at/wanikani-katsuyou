import { describe, expect, it } from 'vitest';
import { NaAdjectiveConjugator } from '../../src/engine/conjugators/adjectiveNa';
import { ConjugationForm } from '../../src/engine/types';

describe('NaAdjectiveConjugator', () => {
  const conjugator = new NaAdjectiveConjugator();

  it('conjugates a standard na-adjective', () => {
    expect(conjugator.conjugate('静か')).toEqual([
      { form: ConjugationForm.NonPast, plain: '静かだ', formal: '静かです' },
      { form: ConjugationForm.Negative, plain: '静かじゃない', formal: '静かではありません' },
      { form: ConjugationForm.Past, plain: '静かだった', formal: '静かでした' },
      { form: ConjugationForm.PastNegative, plain: '静かじゃなかった', formal: '静かではありませんでした' },
      { form: ConjugationForm.Te, plain: '静かで', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '静かじゃなくて', formal: null },
      { form: ConjugationForm.Conditional, plain: '静かなら', formal: null },
      { form: ConjugationForm.Modifier, plain: '静かな', formal: null },
      { form: ConjugationForm.Adverbial, plain: '静かに', formal: null },
    ]);
  });

  it('conjugates a na-adjective ending in い without dropping い', () => {
    expect(conjugator.conjugate('嫌い')).toEqual([
      { form: ConjugationForm.NonPast, plain: '嫌いだ', formal: '嫌いです' },
      { form: ConjugationForm.Negative, plain: '嫌いじゃない', formal: '嫌いではありません' },
      { form: ConjugationForm.Past, plain: '嫌いだった', formal: '嫌いでした' },
      { form: ConjugationForm.PastNegative, plain: '嫌いじゃなかった', formal: '嫌いではありませんでした' },
      { form: ConjugationForm.Te, plain: '嫌いで', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '嫌いじゃなくて', formal: null },
      { form: ConjugationForm.Conditional, plain: '嫌いなら', formal: null },
      { form: ConjugationForm.Modifier, plain: '嫌いな', formal: null },
      { form: ConjugationForm.Adverbial, plain: '嫌いに', formal: null },
    ]);
  });

  it('conjugates irregular 同じ and おなじ without な and with adverbial く', () => {
    expect(conjugator.conjugate('同じ')).toEqual([
      { form: ConjugationForm.NonPast, plain: '同じだ', formal: '同じです' },
      { form: ConjugationForm.Negative, plain: '同じじゃない', formal: '同じではありません' },
      { form: ConjugationForm.Past, plain: '同じだった', formal: '同じでした' },
      { form: ConjugationForm.PastNegative, plain: '同じじゃなかった', formal: '同じではありませんでした' },
      { form: ConjugationForm.Te, plain: '同じで', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '同じじゃなくて', formal: null },
      { form: ConjugationForm.Conditional, plain: '同じなら', formal: null },
      { form: ConjugationForm.Modifier, plain: '同じ', formal: null },
      { form: ConjugationForm.Adverbial, plain: '同じく', formal: null },
    ]);

    expect(conjugator.conjugate('おなじ')).toContainEqual({
      form: ConjugationForm.Modifier,
      plain: 'おなじ',
      formal: null,
    });
    expect(conjugator.conjugate('おなじ')).toContainEqual({
      form: ConjugationForm.Adverbial,
      plain: 'おなじく',
      formal: null,
    });
  });

  it('returns empty array for blank input', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('   ')).toEqual([]);
  });
});
