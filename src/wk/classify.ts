import { WordClass } from '../engine/types';

const POS_MAP: Record<string, WordClass> = {
  'ichidan verb': WordClass.IchidanVerb,
  'godan verb': WordClass.GodanVerb,
  'する verb': WordClass.IrregularVerb,
  'verbal noun': WordClass.IrregularVerb,
  'い adjective': WordClass.IAdjective,
  'な adjective': WordClass.NaAdjective,
  'の adjective': WordClass.NoAdjective,
  'noun': WordClass.Noun,
  'independent noun': WordClass.Noun,
};

const BOUND_AFFIX = /^[〜～~]|[〜～~]$/;

export function classify(word: string, partOfSpeech: string[]): WordClass[] {
  const trimmed = word.trim();
  if (!trimmed || BOUND_AFFIX.test(trimmed)) return [];

  const pos = partOfSpeech.map((p) => p.toLowerCase());
  const classes = new Set<WordClass>();

  for (const p of pos) {
    const mapped = POS_MAP[p];
    if (mapped !== undefined) classes.add(mapped);
  }

  const hasTrueVerb = pos.some(
    (p) => p !== 'verbal noun' && p.includes('verb'),
  );
  const hasExplicitVerbClass =
    pos.includes('godan verb') || pos.includes('ichidan verb');

  if (trimmed === 'ある' || trimmed === '有る' || trimmed === '在る') {
    classes.delete(WordClass.GodanVerb);
    classes.add(WordClass.IrregularVerb);
  } else if (
    (trimmed.endsWith('来る') && trimmed !== '出来る') ||
    (hasTrueVerb &&
      !hasExplicitVerbClass &&
      (trimmed === 'くる' ||
        trimmed.endsWith('てくる') ||
        trimmed.endsWith('でくる') ||
        (trimmed.endsWith('ずる') && trimmed.length > 2)))
  ) {
    classes.add(WordClass.IrregularVerb);
  }

  if (!trimmed.endsWith('る')) classes.delete(WordClass.IchidanVerb);
  if (!trimmed.endsWith('い')) classes.delete(WordClass.IAdjective);

  return [...classes];
}
