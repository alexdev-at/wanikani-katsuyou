import { describe, expect, it } from 'vitest';
import { IchidanVerbConjugator } from '../../src/engine/conjugators/ichidan';
import { ConjugationForm } from '../../src/engine/types';

describe('IchidanVerbConjugator', () => {
  const conjugator = new IchidanVerbConjugator();

  it('conjugates a standard ichidan verb', () => {
    expect(conjugator.conjugate('食べる')).toEqual([
      { form: ConjugationForm.NonPast, plain: '食べる', formal: '食べます' },
      { form: ConjugationForm.Negative, plain: '食べない', formal: '食べません' },
      { form: ConjugationForm.Past, plain: '食べた', formal: '食べました' },
      { form: ConjugationForm.PastNegative, plain: '食べなかった', formal: '食べませんでした' },
      { form: ConjugationForm.Te, plain: '食べて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '食べないで', formal: null },
      { form: ConjugationForm.Potential, plain: '食べられる', formal: '食べられます' },
      { form: ConjugationForm.Passive, plain: '食べられる', formal: '食べられます' },
      { form: ConjugationForm.Causative, plain: '食べさせる', formal: '食べさせます' },
      { form: ConjugationForm.CausativePassive, plain: '食べさせられる', formal: '食べさせられます' },
      { form: ConjugationForm.Volitional, plain: '食べよう', formal: '食べましょう' },
      { form: ConjugationForm.Imperative, plain: '食べろ', formal: null },
      { form: ConjugationForm.Prohibitive, plain: '食べるな', formal: null },
      { form: ConjugationForm.Provisional, plain: '食べれば', formal: null },
      { form: ConjugationForm.Conditional, plain: '食べたら', formal: null },
      { form: ConjugationForm.Desire, plain: '食べたい', formal: '食べたいです' },
    ]);
  });

  it('handles くれる and 呉れる irregular imperative', () => {
    expect(conjugator.conjugate('くれる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: 'くれ',
      formal: null,
    });
    expect(conjugator.conjugate('呉れる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: '呉れ',
      formal: null,
    });
  });

  it('omits potential for できる and 出来る', () => {
    expect(conjugator.conjugate('できる')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: null,
      formal: null,
    });
    expect(conjugator.conjugate('出来る')).toContainEqual({
      form: ConjugationForm.Potential,
      plain: null,
      formal: null,
    });
  });

  it('returns empty array for blank or invalid endings', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('る')).toEqual([]);
    expect(conjugator.conjugate('書く')).toEqual([]);
  });
});
