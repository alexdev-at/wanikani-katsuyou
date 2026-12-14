import { WordClass } from '../engine/types';
import type { WkPageType } from './wkItemInfo';
import type { WkofCheckboxItem } from './wkof';

const SCRIPT_ID = 'wanikani_katsuyou';
const SCRIPT_TITLE = 'WaniKani Katsuyou';

export type DisplayMode = 'expanded' | 'collapsed' | 'hidden';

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
  itemPageDisplay: DisplayMode;
  reviewDisplay: DisplayMode;
  lessonDisplay: DisplayMode;
  enabledWordTypes: EnabledWordTypes;
}

const DISPLAY_MODE_LABELS: Record<DisplayMode, string> = {
  expanded: 'Expanded',
  collapsed: 'Collapsed',
  hidden: 'Hidden',
};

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
  itemPageDisplay: 'expanded',
  reviewDisplay: 'collapsed',
  lessonDisplay: 'expanded',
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

function displayMode(value: unknown, fallback: DisplayMode): DisplayMode {
  return value === 'expanded' || value === 'collapsed' || value === 'hidden'
    ? value
    : fallback;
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
    itemPageDisplay: displayMode(
      raw?.itemPageDisplay,
      DEFAULT_SETTINGS.itemPageDisplay,
    ),
    reviewDisplay: displayMode(
      raw?.reviewDisplay,
      DEFAULT_SETTINGS.reviewDisplay,
    ),
    lessonDisplay: displayMode(
      raw?.lessonDisplay,
      DEFAULT_SETTINGS.lessonDisplay,
    ),
    enabledWordTypes,
  };
}

function hasChanged(a: Settings, b: Settings): boolean {
  return (
    a.showFuriganaByDefault !== b.showFuriganaByDefault ||
    a.itemPageDisplay !== b.itemPageDisplay ||
    a.reviewDisplay !== b.reviewDisplay ||
    a.lessonDisplay !== b.lessonDisplay ||
    WORD_TYPES.some(
      ([key]) => a.enabledWordTypes[key] !== b.enabledWordTypes[key],
    )
  );
}

export function getSettings(): Settings {
  return currentSettings;
}

export function getDisplayMode(
  page: WkPageType,
  settings: Settings,
): DisplayMode {
  if (page === 'itemPage') return settings.itemPageDisplay;
  if (page === 'lesson') return settings.lessonDisplay;
  return settings.reviewDisplay;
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
            itemPageDisplay: {
              type: 'dropdown',
              label: 'Item Pages',
              content: DISPLAY_MODE_LABELS,
              default: DEFAULT_SETTINGS.itemPageDisplay,
            },
            reviewDisplay: {
              type: 'dropdown',
              label: 'Reviews, Quizzes & Extra Study',
              content: DISPLAY_MODE_LABELS,
              default: DEFAULT_SETTINGS.reviewDisplay,
            },
            lessonDisplay: {
              type: 'dropdown',
              label: 'Lessons',
              content: DISPLAY_MODE_LABELS,
              default: DEFAULT_SETTINGS.lessonDisplay,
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
