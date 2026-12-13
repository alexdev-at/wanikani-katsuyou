import { describe, expect, it } from 'vitest';
import { NounConjugator } from '../../src/engine/conjugators/noun';
import { ConjugationForm } from '../../src/engine/types';

describe('NounConjugator', () => {
  const conjugator = new NounConjugator();

  it('conjugates a standard noun', () => {
    expect(conjugator.conjugate('犬')).toEqual([
      { form: ConjugationForm.NonPast, plain: '犬だ', formal: '犬です' },
      { form: ConjugationForm.Negative, plain: '犬じゃない', formal: '犬ではありません' },
      { form: ConjugationForm.Past, plain: '犬だった', formal: '犬でした' },
      { form: ConjugationForm.PastNegative, plain: '犬じゃなかった', formal: '犬ではありませんでした' },
      { form: ConjugationForm.Te, plain: '犬で', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '犬じゃなくて', formal: null },
      { form: ConjugationForm.Conditional, plain: '犬なら', formal: null },
    ]);
  });

  it('returns empty array for blank input', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('   ')).toEqual([]);
  });
});
