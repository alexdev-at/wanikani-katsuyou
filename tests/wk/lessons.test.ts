import { describe, expect, it } from 'vitest';
import {
  parseLessonSubject,
  parsePartOfSpeechText,
} from '../../src/wk/lessons';

function createMockLessonRoot(options: {
  isVocabulary?: boolean;
  characters?: string;
  wordTypes?: string[];
  reading?: string;
}): ParentNode {
  const header = options.isVocabulary
    ? {
        querySelector: (selector: string) =>
          selector === '.character-header__characters'
            ? { textContent: options.characters ?? '' }
            : null,
      }
    : null;

  const content = options.wordTypes
    ? {
        textContent: options.wordTypes.join(', '),
        querySelectorAll: (selector: string) =>
          selector === 'p'
            ? options.wordTypes!.map((text) => ({ textContent: text }))
            : [],
      }
    : null;

  const section = content
    ? {
        querySelector: (selector: string) =>
          selector === '.subject-section__content' ? content : null,
      }
    : null;

  const titles = [
    { textContent: 'Other Meanings', closest: () => null },
    ...(options.wordTypes
      ? [{ textContent: 'Word Type', closest: () => section }]
      : []),
    { textContent: 'Reading Explanation', closest: () => null },
  ];

  return {
    querySelector: (selector: string) => {
      if (selector === '.character-header--vocabulary') return header;
      if (selector === '.reading-with-audio__reading') {
        return options.reading ? { textContent: options.reading } : null;
      }
      return null;
    },
    querySelectorAll: (selector: string) =>
      selector === '.subject-section__title-text' ? titles : [],
  } as unknown as ParentNode;
}

describe('lessons', () => {
  it('splits and trims comma-separated part-of-speech strings', () => {
    expect(parsePartOfSpeechText('intransitive verb, ichidan verb')).toEqual([
      'intransitive verb',
      'ichidan verb',
    ]);
    expect(parsePartOfSpeechText('  noun ,  な adjective , ')).toEqual([
      'noun',
      'な adjective',
    ]);
  });

  it('parses a vocabulary lesson with characters, word types, and reading', () => {
    const root = createMockLessonRoot({
      isVocabulary: true,
      characters: ' 売れる ',
      wordTypes: ['intransitive verb, ichidan verb'],
      reading: ' うれる ',
    });

    expect(parseLessonSubject(root)).toEqual({
      characters: '売れる',
      partOfSpeech: ['intransitive verb', 'ichidan verb'],
      reading: 'うれる',
    });
  });

  it('parses a kana-only vocabulary lesson without a reading element', () => {
    const root = createMockLessonRoot({
      isVocabulary: true,
      characters: 'おやつ',
      wordTypes: ['noun'],
    });

    expect(parseLessonSubject(root)).toEqual({
      characters: 'おやつ',
      partOfSpeech: ['noun'],
      reading: undefined,
    });
  });

  it('returns null for non-vocabulary lessons or missing word types', () => {
    expect(
      parseLessonSubject(
        createMockLessonRoot({
          isVocabulary: false,
          characters: '聞',
          wordTypes: ['kanji'],
        }),
      ),
    ).toBeNull();

    expect(
      parseLessonSubject(
        createMockLessonRoot({
          isVocabulary: true,
          characters: '売れる',
        }),
      ),
    ).toBeNull();
  });
});
