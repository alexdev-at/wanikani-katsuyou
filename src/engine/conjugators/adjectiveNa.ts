import type { Conjugation } from '../types';
import { NounConjugator } from './noun';

export class NaAdjectiveConjugator extends NounConjugator {
  override conjugate(word: string): Conjugation[] {
    throw new Error('Not implemented');
  }
}
