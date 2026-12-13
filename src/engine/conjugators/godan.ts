import { type Conjugation, ConjugationForm, type Conjugator } from '../types';

interface GodanRow {
  a: string;
  i: string;
  e: string;
  o: string;
  te: string;
  ta: string;
}

const GODAN_TABLE: Record<string, GodanRow> = {
  う: { a: 'わ', i: 'い', e: 'え', o: 'お', te: 'って', ta: 'った' },
  く: { a: 'か', i: 'き', e: 'け', o: 'こ', te: 'いて', ta: 'いた' },
  ぐ: { a: 'が', i: 'ぎ', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ' },
  す: { a: 'さ', i: 'し', e: 'せ', o: 'そ', te: 'して', ta: 'した' },
  つ: { a: 'た', i: 'ち', e: 'て', o: 'と', te: 'って', ta: 'った' },
  ぬ: { a: 'な', i: 'に', e: 'ね', o: 'の', te: 'んで', ta: 'んだ' },
  ぶ: { a: 'ば', i: 'び', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ' },
  む: { a: 'ま', i: 'み', e: 'め', o: 'も', te: 'んで', ta: 'んだ' },
  る: { a: 'ら', i: 'り', e: 'れ', o: 'ろ', te: 'って', ta: 'った' },
};

const TOU_VERBS = new Set(['問う', '請う', '乞う', 'とう', 'こう']);
const HONORIFIC_ARU_VERBS = new Set([
  'いらっしゃる',
  'おっしゃる',
  'くださる',
  '下さる',
  'なさる',
  'ござる',
]);

export class GodanVerbConjugator implements Conjugator {
  conjugate(word: string): Conjugation[] {
    const trimmed = word.trim();
    if (trimmed.length < 2) return [];

    const base = trimmed.slice(0, -1);
    const last = trimmed.slice(-1);
    const forms = GODAN_TABLE[last];
    if (!forms) return [];

    const isIku =
      trimmed === '行く' ||
      trimmed.endsWith('行く') ||
      trimmed === 'いく' ||
      trimmed.endsWith('ていく') ||
      trimmed.endsWith('でいく');
    const isTou = TOU_VERBS.has(trimmed);
    const isHonorific = HONORIFIC_ARU_VERBS.has(trimmed);
    const isGozaru = trimmed === 'ござる';

    const te = isIku ? 'って' : isTou ? 'うて' : forms.te;
    const ta = isIku ? 'った' : isTou ? 'うた' : forms.ta;
    const politeStem = isHonorific ? 'い' : forms.i;
    const imperative = isGozaru
      ? null
      : isHonorific
        ? `${base}い`
        : `${base}${forms.e}`;

    return [
      { form: ConjugationForm.NonPast, plain: trimmed, formal: `${base}${politeStem}ます` },
      { form: ConjugationForm.Negative, plain: `${base}${forms.a}ない`, formal: `${base}${politeStem}ません` },
      { form: ConjugationForm.Past, plain: `${base}${ta}`, formal: `${base}${politeStem}ました` },
      { form: ConjugationForm.PastNegative, plain: `${base}${forms.a}なかった`, formal: `${base}${politeStem}ませんでした` },
      { form: ConjugationForm.Te, plain: `${base}${te}`, formal: null },
      { form: ConjugationForm.NegativeTe, plain: `${base}${forms.a}ないで`, formal: null },
      {
        form: ConjugationForm.Potential,
        plain: isGozaru ? null : `${base}${forms.e}る`,
        formal: isGozaru ? null : `${base}${forms.e}ます`,
      },
      {
        form: ConjugationForm.Passive,
        plain: isGozaru ? null : `${base}${forms.a}れる`,
        formal: isGozaru ? null : `${base}${forms.a}れます`,
      },
      {
        form: ConjugationForm.Causative,
        plain: isGozaru ? null : `${base}${forms.a}せる`,
        formal: isGozaru ? null : `${base}${forms.a}せます`,
      },
      {
        form: ConjugationForm.CausativePassive,
        plain: isGozaru ? null : `${base}${forms.a}せられる`,
        formal: isGozaru ? null : `${base}${forms.a}せられます`,
      },
      {
        form: ConjugationForm.Volitional,
        plain: isGozaru ? null : `${base}${forms.o}う`,
        formal: isGozaru ? null : `${base}${politeStem}ましょう`,
      },
      { form: ConjugationForm.Imperative, plain: imperative, formal: null },
      { form: ConjugationForm.Prohibitive, plain: isGozaru ? null : `${trimmed}な`, formal: null },
      { form: ConjugationForm.Provisional, plain: `${base}${forms.e}ば`, formal: null },
      { form: ConjugationForm.Conditional, plain: `${base}${ta}ら`, formal: null },
      {
        form: ConjugationForm.Desire,
        plain: isHonorific ? null : `${base}${politeStem}たい`,
        formal: isHonorific ? null : `${base}${politeStem}たいです`,
      },
    ];
  }
}
