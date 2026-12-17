import { describe, expect, it } from 'vitest';
import { alignFurigana } from '../../src/ui/furigana';

describe('alignFurigana', () => {
  it('aligns kanji stem with conjugated okurigana', () => {
    expect(alignFurigana('食べませんでした', 'たべませんでした')).toEqual([
      { text: '食', reading: 'た' },
      { text: 'べませんでした', reading: null },
    ]);
  });

  it('aligns kanji noun with copula suffix', () => {
    expect(alignFurigana('犬じゃない', 'いぬじゃない')).toEqual([
      { text: '犬', reading: 'いぬ' },
      { text: 'じゃない', reading: null },
    ]);
  });

  it('aligns multiple kanji chunks separated by kana', () => {
    expect(alignFurigana('持ち上げる', 'もちあげる')).toEqual([
      { text: '持', reading: 'も' },
      { text: 'ち', reading: null },
      { text: '上', reading: 'あ' },
      { text: 'げる', reading: null },
    ]);

    expect(alignFurigana('言い返す', 'いいかえす')).toEqual([
      { text: '言', reading: 'い' },
      { text: 'い', reading: null },
      { text: '返', reading: 'かえ' },
      { text: 'す', reading: null },
    ]);
  });

  it('aligns irregular reading changes like 来ない and 良かった', () => {
    expect(alignFurigana('来ない', 'こない')).toEqual([
      { text: '来', reading: 'こ' },
      { text: 'ない', reading: null },
    ]);

    expect(alignFurigana('良かった', 'よかった')).toEqual([
      { text: '良', reading: 'よ' },
      { text: 'かった', reading: null },
    ]);
  });

  it('aligns katakana prefixes and いい compounds', () => {
    expect(alignFurigana('ゴミ箱じゃない', 'ごみばこじゃない')).toEqual([
      { text: 'ゴミ', reading: null },
      { text: '箱', reading: 'ばこ' },
      { text: 'じゃない', reading: null },
    ]);

    expect(alignFurigana('運がよかった', 'うんがよかった')).toEqual([
      { text: '運', reading: 'うん' },
      { text: 'がよかった', reading: null },
    ]);
  });

  it('aligns counter kanji containing ヶ, ヵ, or 〆', () => {
    expect(
      alignFurigana('一ヶ月ではありませんでした', 'いっかげつではありませんでした'),
    ).toEqual([
      { text: '一ヶ月', reading: 'いっかげつ' },
      { text: 'ではありませんでした', reading: null },
    ]);

    expect(alignFurigana('一ヵ月だ', 'いっかげつだ')).toEqual([
      { text: '一ヵ月', reading: 'いっかげつ' },
      { text: 'だ', reading: null },
    ]);
  });

  it('returns plain text when there is no kanji or no reading', () => {
    expect(alignFurigana('かわいい', 'かわいい')).toEqual([
      { text: 'かわいい', reading: null },
    ]);

    expect(alignFurigana('食べる', null)).toEqual([
      { text: '食べる', reading: null },
    ]);
  });
});
