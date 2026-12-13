import { describe, expect, it } from 'vitest';
import { NoAdjectiveConjugator } from '../../src/engine/conjugators/adjectiveNo';
import { ConjugationForm } from '../../src/engine/types';

describe('NoAdjectiveConjugator', () => {
  const conjugator = new NoAdjectiveConjugator();

  it('conjugates a no-adjective', () => {
    expect(conjugator.conjugate('普通')).toEqual([
      { form: ConjugationForm.NonPast, plain: '普通だ', formal: '普通です' },
      { form: ConjugationForm.Negative, plain: '普通じゃない', formal: '普通ではありません' },
      { form: ConjugationForm.Past, plain: '普通だった', formal: '普通でした' },
      { form: ConjugationForm.PastNegative, plain: '普通じゃなかった', formal: '普通ではありませんでした' },
      { form: ConjugationForm.Te, plain: '普通で', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '普通じゃなくて', formal: null },
      { form: ConjugationForm.Conditional, plain: '普通なら', formal: null },
      { form: ConjugationForm.Modifier, plain: '普通の', formal: null },
    ]);
  });

  it('returns empty array for blank input', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('   ')).toEqual([]);
  });
});
