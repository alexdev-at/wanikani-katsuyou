export enum WordClass {
  IchidanVerb,
  GodanVerb,
  IrregularVerb,
  IAdjective,
  NaAdjective,
  NoAdjective,
  Noun,
}

export enum ConjugationForm {
  NonPast,
  Negative,
  Past,
  PastNegative,
  Te,
  Potential,
  Passive,
  Causative,
  CausativePassive,
  Volitional,
  Imperative,
  Provisional,
  Conditional,
  Desire,
  Modifier,
  Adverbial,
}

export interface Conjugation {
  form: ConjugationForm;
  plain: string | null;
  formal: string | null;
}

export interface Conjugator {
  conjugate(word: string): Conjugation[];
}
