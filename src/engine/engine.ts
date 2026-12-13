import { IAdjectiveConjugator } from './conjugators/adjectiveI';
import { NaAdjectiveConjugator } from './conjugators/adjectiveNa';
import { NoAdjectiveConjugator } from './conjugators/adjectiveNo';
import { GodanVerbConjugator } from './conjugators/godan';
import { IchidanVerbConjugator } from './conjugators/ichidan';
import { IrregularVerbConjugator } from './conjugators/irregular';
import { NounConjugator } from './conjugators/noun';
import { type Conjugation, type Conjugator, WordClass } from './types';

export * from './types';

export class Engine {
  private readonly conjugators: Record<WordClass, Conjugator> = {
    [WordClass.IchidanVerb]: new IchidanVerbConjugator(),
    [WordClass.GodanVerb]: new GodanVerbConjugator(),
    [WordClass.IrregularVerb]: new IrregularVerbConjugator(),
    [WordClass.IAdjective]: new IAdjectiveConjugator(),
    [WordClass.NaAdjective]: new NaAdjectiveConjugator(),
    [WordClass.NoAdjective]: new NoAdjectiveConjugator(),
    [WordClass.Noun]: new NounConjugator(),
  };

  conjugate(word: string, wordClass: WordClass): Conjugation[] {
    const trimmed = word.trim();
    if (!trimmed) return [];
    return this.conjugators[wordClass].conjugate(trimmed);
  }
}
