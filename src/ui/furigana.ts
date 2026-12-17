export interface RubySegment {
  text: string;
  reading: string | null;
}

const KANJI = /[\u4E00-\u9FFF\u3400-\u4DBF々ヶヵ〆]/;
const KANJI_SPLIT = /([\u4E00-\u9FFF\u3400-\u4DBF々ヶヵ〆]+)/;

const toHiragana = (s: string) =>
  s.replace(/[\u30A1-\u30F4]/g, (c) =>
    String.fromCharCode(c.charCodeAt(0) - 0x60),
  );

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function alignFurigana(
  text: string,
  reading: string | null,
): RubySegment[] {
  if (!reading || text === reading || !KANJI.test(text)) {
    return [{ text, reading: null }];
  }

  const parts = text.split(KANJI_SPLIT).filter(Boolean);
  const pattern = parts
    .map((p) => (KANJI.test(p) ? '(.+?)' : escapeRegExp(toHiragana(p))))
    .join('');

  const match = new RegExp(`^${pattern}$`).exec(toHiragana(reading));
  if (!match) return [{ text, reading }];

  let i = 1;
  return parts.map((p) => ({
    text: p,
    reading: KANJI.test(p) ? (match[i++] ?? null) : null,
  }));
}

export function renderFurigana(
  text: string,
  reading: string | null,
): DocumentFragment {
  const fragment = document.createDocumentFragment();
  for (const seg of alignFurigana(text, reading)) {
    if (seg.reading === null) {
      fragment.append(seg.text);
    } else {
      const ruby = document.createElement('ruby');
      const rt = document.createElement('rt');
      rt.textContent = seg.reading;
      ruby.append(seg.text, rt);
      fragment.append(ruby);
    }
  }
  return fragment;
}
