import { WordClass } from '../engine/types';
import type { WkPageType } from './wkItemInfo';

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

const WORD_CLASS_KEY: Record<WordClass, WordTypeKey> = {
  [WordClass.IchidanVerb]: 'ichidanVerb',
  [WordClass.GodanVerb]: 'godanVerb',
  [WordClass.IrregularVerb]: 'irregularVerb',
  [WordClass.IAdjective]: 'iAdjective',
  [WordClass.NaAdjective]: 'naAdjective',
  [WordClass.NoAdjective]: 'noAdjective',
  [WordClass.Noun]: 'noun',
};

const WORD_TYPE_KEYS: WordTypeKey[] = [
  'ichidanVerb',
  'godanVerb',
  'irregularVerb',
  'iAdjective',
  'naAdjective',
  'noAdjective',
  'noun',
];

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

function normalizeEnabledWordTypes(
  raw?: Partial<EnabledWordTypes>,
): EnabledWordTypes {
  const result = { ...DEFAULT_SETTINGS.enabledWordTypes };
  for (const key of WORD_TYPE_KEYS) {
    if (typeof raw?.[key] === 'boolean') {
      result[key] = raw[key];
    }
  }
  return result;
}

function normalizeSettings(raw?: Partial<Settings>): Settings {
  return {
    showFuriganaByDefault:
      typeof raw?.showFuriganaByDefault === 'boolean'
        ? raw.showFuriganaByDefault
        : DEFAULT_SETTINGS.showFuriganaByDefault,
    openOnItemPage:
      typeof raw?.openOnItemPage === 'boolean'
        ? raw.openOnItemPage
        : DEFAULT_SETTINGS.openOnItemPage,
    openInReviews:
      typeof raw?.openInReviews === 'boolean'
        ? raw.openInReviews
        : DEFAULT_SETTINGS.openInReviews,
    openInLessons:
      typeof raw?.openInLessons === 'boolean'
        ? raw.openInLessons
        : DEFAULT_SETTINGS.openInLessons,
    enabledWordTypes: normalizeEnabledWordTypes(raw?.enabledWordTypes),
  };
}

function hasChanged(a: Settings, b: Settings): boolean {
  if (
    a.showFuriganaByDefault !== b.showFuriganaByDefault ||
    a.openOnItemPage !== b.openOnItemPage ||
    a.openInReviews !== b.openInReviews ||
    a.openInLessons !== b.openInLessons
  ) {
    return true;
  }
  return WORD_TYPE_KEYS.some(
    (key) => a.enabledWordTypes[key] !== b.enabledWordTypes[key],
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
  if (!framework) {
    return Promise.resolve(currentSettings);
  }

  const openDialog = (): void => {
    const existing = framework.settings[SCRIPT_ID] as
      | Partial<Settings>
      | undefined;
    framework.settings[SCRIPT_ID] = normalizeSettings(existing);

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
          content: {
            ichidanVerb: {
              type: 'checkbox',
              label: WordClass.IchidanVerb,
              path: '@enabledWordTypes.ichidanVerb',
              default: DEFAULT_SETTINGS.enabledWordTypes.ichidanVerb,
            },
            godanVerb: {
              type: 'checkbox',
              label: WordClass.GodanVerb,
              path: '@enabledWordTypes.godanVerb',
              default: DEFAULT_SETTINGS.enabledWordTypes.godanVerb,
            },
            irregularVerb: {
              type: 'checkbox',
              label: WordClass.IrregularVerb,
              path: '@enabledWordTypes.irregularVerb',
              default: DEFAULT_SETTINGS.enabledWordTypes.irregularVerb,
            },
            iAdjective: {
              type: 'checkbox',
              label: WordClass.IAdjective,
              path: '@enabledWordTypes.iAdjective',
              default: DEFAULT_SETTINGS.enabledWordTypes.iAdjective,
            },
            naAdjective: {
              type: 'checkbox',
              label: WordClass.NaAdjective,
              path: '@enabledWordTypes.naAdjective',
              default: DEFAULT_SETTINGS.enabledWordTypes.naAdjective,
            },
            noAdjective: {
              type: 'checkbox',
              label: WordClass.NoAdjective,
              path: '@enabledWordTypes.noAdjective',
              default: DEFAULT_SETTINGS.enabledWordTypes.noAdjective,
            },
            noun: {
              type: 'checkbox',
              label: WordClass.Noun,
              path: '@enabledWordTypes.noun',
              default: DEFAULT_SETTINGS.enabledWordTypes.noun,
            },
          },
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
      insertMenuLink();
      if (!menuListenerAttached && typeof document !== 'undefined') {
        menuListenerAttached = true;
        document.addEventListener('turbo:load', insertMenuLink);
      }
    })
    .catch(() => {});

  return settingsReady;
}
