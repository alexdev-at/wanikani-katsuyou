import type { Conjugation, Conjugator } from '../types';

export class GodanVerbConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    throw new Error('Not implemented');
  }
}
