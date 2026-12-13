export enum WordClass {
  IchidanVerb = 'Ichidan Verb',
  GodanVerb = 'Godan Verb',
  IrregularVerb = 'Irregular Verb',
  IAdjective = 'い-Adjective',
  NaAdjective = 'な-Adjective',
  NoAdjective = 'の-Adjective',
  Noun = 'Noun',
}

export enum ConjugationForm {
  NonPast = 'Non-past',
  Negative = 'Negative',
  Past = 'Past',
  PastNegative = 'Past Negative',
  Te = 'Te-form',
  NegativeTe = 'Negative Te-form',
  Potential = 'Potential',
  Passive = 'Passive',
  Causative = 'Causative',
  CausativePassive = 'Causative-Passive',
  Volitional = 'Volitional',
  Imperative = 'Imperative',
  Prohibitive = 'Prohibitive',
  Provisional = 'Provisional',
  Conditional = 'Conditional',
  Desire = 'Desire',
  Modifier = 'Modifier',
  Adverbial = 'Adverbial',
}

export interface Conjugation {
  form: ConjugationForm;
  plain: string | null;
  formal: string | null;
}

export interface Conjugator {
  conjugate(word: string): Conjugation[];
}
