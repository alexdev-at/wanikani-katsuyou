import { WordClass } from '../engine/types';

const POS_MAP: Record<string, WordClass> = {
  'ichidan verb': WordClass.IchidanVerb,
  'godan verb': WordClass.GodanVerb,
  'する verb': WordClass.IrregularVerb,
  'verbal noun': WordClass.IrregularVerb,
  'い adjective': WordClass.IAdjective,
  'な adjective': WordClass.NaAdjective,
  'の adjective': WordClass.NoAdjective,
  noun: WordClass.Noun,
};

export function classify(word: string, partOfSpeech: string[]): WordClass[] {
  const pos = partOfSpeech.map((p) => p.toLowerCase());
  const classes = new Set<WordClass>();

  for (const p of pos) {
    const mapped = POS_MAP[p];
    if (mapped !== undefined) classes.add(mapped);
  }

  if (word === 'ある' || word === '有る' || word === '在る') {
    classes.delete(WordClass.GodanVerb);
    classes.add(WordClass.IrregularVerb);
  } else if (
    (word.endsWith('来る') && word !== '出来る') ||
    (word === 'くる' &&
      !pos.includes('godan verb') &&
      !pos.includes('ichidan verb') &&
      pos.some((p) => p.includes('verb')))
  ) {
    classes.add(WordClass.IrregularVerb);
  }

  if (!word.endsWith('る')) classes.delete(WordClass.IchidanVerb);
  if (!word.endsWith('い')) classes.delete(WordClass.IAdjective);

  return [...classes];
}
