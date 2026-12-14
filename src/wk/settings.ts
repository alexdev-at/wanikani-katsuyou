import { WordClass } from '../engine/types';
import type { WkPageType } from './wkItemInfo';
import type { WkofCheckboxItem } from './wkof';

const SCRIPT_ID = 'wanikani_katsuyou';
const SCRIPT_TITLE = 'WaniKani Katsuyou';

export type WordTypeKey =
  | 'ichidanVerb'
  | 'godanVerb'
  | 'irregularVerb'
  | 'iAdjective'
  | 'naAdjective'
  | 'noAdjective'
  | 'noun';

export type EnabledWordTypes = Record<WordTypeKey, boolean>;

export interface Settings {
  showFuriganaByDefault: boolean;
  openOnItemPage: boolean;
  openInReviews: boolean;
  openInLessons: boolean;
  enabledWordTypes: EnabledWordTypes;
}

const WORD_TYPES: Array<[WordTypeKey, WordClass]> = [
  ['ichidanVerb', WordClass.IchidanVerb],
  ['godanVerb', WordClass.GodanVerb],
  ['irregularVerb', WordClass.IrregularVerb],
  ['iAdjective', WordClass.IAdjective],
  ['naAdjective', WordClass.NaAdjective],
  ['noAdjective', WordClass.NoAdjective],
  ['noun', WordClass.Noun],
];

const WORD_CLASS_KEY = Object.fromEntries(
  WORD_TYPES.map(([key, wordClass]) => [wordClass, key]),
) as Record<WordClass, WordTypeKey>;

export const DEFAULT_SETTINGS: Settings = {
  showFuriganaByDefault: false,
  openOnItemPage: true,
  openInReviews: false,
  openInLessons: true,
  enabledWordTypes: {
    ichidanVerb: true,
    godanVerb: true,
    irregularVerb: true,
    iAdjective: true,
    naAdjective: true,
    noAdjective: true,
    noun: true,
  },
};

function cloneDefaults(): Settings {
  return {
    ...DEFAULT_SETTINGS,
    enabledWordTypes: { ...DEFAULT_SETTINGS.enabledWordTypes },
  };
}

let currentSettings: Settings = cloneDefaults();
let menuListenerAttached = false;

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function normalizeSettings(raw?: Partial<Settings>): Settings {
  const enabledWordTypes = { ...DEFAULT_SETTINGS.enabledWordTypes };
  for (const [key] of WORD_TYPES) {
    enabledWordTypes[key] = bool(
      raw?.enabledWordTypes?.[key],
      DEFAULT_SETTINGS.enabledWordTypes[key],
    );
  }
  return {
    showFuriganaByDefault: bool(
      raw?.showFuriganaByDefault,
      DEFAULT_SETTINGS.showFuriganaByDefault,
    ),
    openOnItemPage: bool(raw?.openOnItemPage, DEFAULT_SETTINGS.openOnItemPage),
    openInReviews: bool(raw?.openInReviews, DEFAULT_SETTINGS.openInReviews),
    openInLessons: bool(raw?.openInLessons, DEFAULT_SETTINGS.openInLessons),
    enabledWordTypes,
  };
}

function hasChanged(a: Settings, b: Settings): boolean {
  return (
    a.showFuriganaByDefault !== b.showFuriganaByDefault ||
    a.openOnItemPage !== b.openOnItemPage ||
    a.openInReviews !== b.openInReviews ||
    a.openInLessons !== b.openInLessons ||
    WORD_TYPES.some(
      ([key]) => a.enabledWordTypes[key] !== b.enabledWordTypes[key],
    )
  );
}

export function getSettings(): Settings {
  return currentSettings;
}

export function isOpenByDefault(page: WkPageType, settings: Settings): boolean {
  if (page === 'itemPage') return settings.openOnItemPage;
  if (page === 'lesson') return settings.openInLessons;
  return settings.openInReviews;
}

export function isWordClassEnabled(
  wordClass: WordClass,
  settings: Settings,
): boolean {
  return settings.enabledWordTypes[WORD_CLASS_KEY[wordClass]];
}

export function initSettings(
  onChange?: (settings: Settings) => void,
): Promise<Settings> {
  const framework = globalThis.wkof;
  if (!framework) return Promise.resolve(currentSettings);

  const wordTypeFields = Object.fromEntries(
    WORD_TYPES.map(([key, label]): [WordTypeKey, WkofCheckboxItem] => [
      key,
      {
        type: 'checkbox',
        label,
        path: `@enabledWordTypes.${key}`,
        default: DEFAULT_SETTINGS.enabledWordTypes[key],
      },
    ]),
  );

  const openDialog = (): void => {
    framework.settings[SCRIPT_ID] = normalizeSettings(
      framework.settings[SCRIPT_ID] as Partial<Settings> | undefined,
    );

    const dialog = new framework.Settings<Settings>({
      script_id: SCRIPT_ID,
      title: SCRIPT_TITLE,
      content: {
        displayGroup: {
          type: 'group',
          label: 'Display',
          content: {
            showFuriganaByDefault: {
              type: 'checkbox',
              label: 'Show furigana by default',
              default: DEFAULT_SETTINGS.showFuriganaByDefault,
            },
            openOnItemPage: {
              type: 'checkbox',
              label: 'Expand tables on Item Pages',
              default: DEFAULT_SETTINGS.openOnItemPage,
            },
            openInReviews: {
              type: 'checkbox',
              label: 'Expand tables in Reviews, Quizzes & Extra Study',
              default: DEFAULT_SETTINGS.openInReviews,
            },
            openInLessons: {
              type: 'checkbox',
              label: 'Expand tables in Lessons',
              default: DEFAULT_SETTINGS.openInLessons,
            },
          },
        },
        wordTypesGroup: {
          type: 'group',
          label: 'Word types',
          content: wordTypeFields,
        },
        resetDefaults: {
          type: 'button',
          label: 'Reset to defaults',
          text: 'Reset',
          on_click: () => {
            framework.settings[SCRIPT_ID] = cloneDefaults();
            dialog.refresh();
          },
        },
      },
      on_save: (saved) => {
        const next = normalizeSettings(saved);
        if (!hasChanged(currentSettings, next)) return;
        currentSettings = next;
        onChange?.(currentSettings);
      },
    });
    dialog.open();
  };

  const insertMenuLink = (): void => {
    try {
      framework.Menu.insert_script_link({
        name: SCRIPT_ID,
        submenu: 'Settings',
        title: SCRIPT_TITLE,
        on_click: openDialog,
      });
    } catch {
      return;
    }
  };

  framework.include('Menu,Settings');

  const settingsReady = framework
    .ready('Settings')
    .then(() => framework.Settings.load(SCRIPT_ID, cloneDefaults()))
    .then((loaded) => {
      const next = normalizeSettings(loaded);
      if (hasChanged(currentSettings, next)) {
        currentSettings = next;
        onChange?.(currentSettings);
      }
      return currentSettings;
    })
    .catch(() => currentSettings);

  void framework
    .ready('Menu,Settings')
    .then(() => {
      if (!menuListenerAttached) {
        menuListenerAttached = true;
        if (typeof framework.on_pageload === 'function') {
          framework.on_pageload('*', insertMenuLink);
        } else {
          insertMenuLink();
        }
      }
    })
    .catch(() => {});

  return settingsReady;
}
