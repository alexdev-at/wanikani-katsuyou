import { describe, expect, it } from 'vitest';
import { WordClass } from '../../src/engine/types';
import { classify } from '../../src/wk/classify';

describe('classify', () => {
  it('classifies 来る, くる, てくる, and ずる verbs without godan/ichidan tags', () => {
    expect(classify('来る', ['Intransitive Verb'])).toEqual([
      WordClass.IrregularVerb,
    ]);
    expect(classify('くる', ['Intransitive Verb'])).toEqual([
      WordClass.IrregularVerb,
    ]);
    expect(classify('もってくる', ['Transitive Verb'])).toEqual([
      WordClass.IrregularVerb,
    ]);
    expect(classify('応ずる', ['Intransitive Verb'])).toEqual([
      WordClass.IrregularVerb,
    ]);
  });

  it('classifies independent nouns', () => {
    expect(classify('恋', ['Independent Noun'])).toEqual([WordClass.Noun]);
    expect(classify('得', ['な Adjective', 'Independent Noun'])).toEqual([
      WordClass.NaAdjective,
      WordClass.Noun,
    ]);
  });

  it('keeps 出来る as ichidan rather than 来る', () => {
    expect(classify('出来る', ['Intransitive Verb', 'Ichidan Verb'])).toEqual([
      WordClass.IchidanVerb,
    ]);
  });

  it('routes ある to irregular even if tagged godan verb', () => {
    expect(classify('ある', ['Intransitive Verb', 'Godan Verb'])).toEqual([
      WordClass.IrregularVerb,
    ]);
  });

  it('guards invalid endings for ichidan verbs and i-adjectives', () => {
    expect(classify('食べる', ['Ichidan Verb'])).toEqual([
      WordClass.IchidanVerb,
    ]);
    expect(classify('食べるな', ['Ichidan Verb'])).toEqual([]);
    expect(classify('大きい', ['い Adjective'])).toEqual([WordClass.IAdjective]);
    expect(classify('静か', ['い Adjective'])).toEqual([]);
  });

  it('skips bound affixes starting or ending with wave dash or tilde', () => {
    expect(classify('〜円', ['noun', 'suffix'])).toEqual([]);
    expect(classify('〜県', ['noun', 'suffix'])).toEqual([]);
    expect(classify('〜的', ['suffix', 'な adjective'])).toEqual([]);
    expect(classify('不〜', ['prefix', 'noun'])).toEqual([]);
    expect(classify('愛', ['noun', 'suffix'])).toEqual([WordClass.Noun]);
  });
});
