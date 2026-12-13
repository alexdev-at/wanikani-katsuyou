import { describe, expect, it } from 'vitest';
import { GodanVerbConjugator } from '../../src/engine/conjugators/godan';
import { ConjugationForm } from '../../src/engine/types';

describe('GodanVerbConjugator', () => {
  const conjugator = new GodanVerbConjugator();

  it('conjugates a standard く godan verb', () => {
    expect(conjugator.conjugate('書く')).toEqual([
      { form: ConjugationForm.NonPast, plain: '書く', formal: '書きます' },
      { form: ConjugationForm.Negative, plain: '書かない', formal: '書きません' },
      { form: ConjugationForm.Past, plain: '書いた', formal: '書きました' },
      { form: ConjugationForm.PastNegative, plain: '書かなかった', formal: '書きませんでした' },
      { form: ConjugationForm.Te, plain: '書いて', formal: null },
      { form: ConjugationForm.NegativeTe, plain: '書かないで', formal: null },
      { form: ConjugationForm.Potential, plain: '書ける', formal: '書けます' },
      { form: ConjugationForm.Passive, plain: '書かれる', formal: '書かれます' },
      { form: ConjugationForm.Causative, plain: '書かせる', formal: '書かせます' },
      { form: ConjugationForm.CausativePassive, plain: '書かせられる', formal: '書かせられます' },
      { form: ConjugationForm.Volitional, plain: '書こう', formal: '書きましょう' },
      { form: ConjugationForm.Imperative, plain: '書け', formal: null },
      { form: ConjugationForm.Prohibitive, plain: '書くな', formal: null },
      { form: ConjugationForm.Provisional, plain: '書けば', formal: null },
      { form: ConjugationForm.Conditional, plain: '書いたら', formal: null },
      { form: ConjugationForm.Desire, plain: '書きたい', formal: '書きたいです' },
    ]);
  });

  it('handles all remaining godan endings (う, ぐ, す, つ, ぬ, ぶ, む, る)', () => {
    const cases: Array<[string, string, string, string]> = [
      ['買う', '買わない', '買って', '買った'],
      ['泳ぐ', '泳がない', '泳いで', '泳いだ'],
      ['話す', '話さない', '話して', '話した'],
      ['待つ', '待たない', '待って', '待った'],
      ['死ぬ', '死なない', '死んで', '死んだ'],
      ['遊ぶ', '遊ばない', '遊んで', '遊んだ'],
      ['飲む', '飲まない', '飲んで', '飲んだ'],
      ['取る', '取らない', '取って', '取った'],
    ];

    for (const [verb, negative, te, past] of cases) {
      const result = conjugator.conjugate(verb);
      expect(result).toContainEqual({
        form: ConjugationForm.Negative,
        plain: negative,
        formal: expect.any(String),
      });
      expect(result).toContainEqual({
        form: ConjugationForm.Te,
        plain: te,
        formal: null,
      });
      expect(result).toContainEqual({
        form: ConjugationForm.Past,
        plain: past,
        formal: expect.any(String),
      });
    }
  });

  it('handles 行く, いく, and 行く compounds', () => {
    expect(conjugator.conjugate('行く')).toContainEqual({
      form: ConjugationForm.Te,
      plain: '行って',
      formal: null,
    });
    expect(conjugator.conjugate('行く')).toContainEqual({
      form: ConjugationForm.Conditional,
      plain: '行ったら',
      formal: null,
    });
    expect(conjugator.conjugate('いく')).toContainEqual({
      form: ConjugationForm.Past,
      plain: 'いった',
      formal: 'いきました',
    });
    expect(conjugator.conjugate('持って行く')).toContainEqual({
      form: ConjugationForm.Te,
      plain: '持って行って',
      formal: null,
    });
  });

  it('handles 問う, とう, and 請う', () => {
    expect(conjugator.conjugate('問う')).toContainEqual({
      form: ConjugationForm.Te,
      plain: '問うて',
      formal: null,
    });
    expect(conjugator.conjugate('問う')).toContainEqual({
      form: ConjugationForm.Past,
      plain: '問うた',
      formal: '問いました',
    });
    expect(conjugator.conjugate('とう')).toContainEqual({
      form: ConjugationForm.Te,
      plain: 'とうて',
      formal: null,
    });
    expect(conjugator.conjugate('請う')).toContainEqual({
      form: ConjugationForm.Conditional,
      plain: '請うたら',
      formal: null,
    });
  });

  it('handles the 5 honorific -aru verbs', () => {
    expect(conjugator.conjugate('くださる')).toContainEqual({
      form: ConjugationForm.NonPast,
      plain: 'くださる',
      formal: 'くださいます',
    });
    expect(conjugator.conjugate('下さる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: '下さい',
      formal: null,
    });
    expect(conjugator.conjugate('いらっしゃる')).toContainEqual({
      form: ConjugationForm.NonPast,
      plain: 'いらっしゃる',
      formal: 'いらっしゃいます',
    });
    expect(conjugator.conjugate('おっしゃる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: 'おっしゃい',
      formal: null,
    });
    expect(conjugator.conjugate('なさる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: 'なさい',
      formal: null,
    });
    expect(conjugator.conjugate('ござる')).toContainEqual({
      form: ConjugationForm.NonPast,
      plain: 'ござる',
      formal: 'ございます',
    });
    expect(conjugator.conjugate('くださる')).toContainEqual({
      form: ConjugationForm.Desire,
      plain: null,
      formal: null,
    });
    expect(conjugator.conjugate('いらっしゃる')).toContainEqual({
      form: ConjugationForm.Desire,
      plain: null,
      formal: null,
    });
    expect(conjugator.conjugate('ござる')).toContainEqual({
      form: ConjugationForm.Imperative,
      plain: null,
      formal: null,
    });
  });

  it('returns empty array for blank or invalid endings', () => {
    expect(conjugator.conjugate('')).toEqual([]);
    expect(conjugator.conjugate('く')).toEqual([]);
    expect(conjugator.conjugate('静か')).toEqual([]);
  });
});
