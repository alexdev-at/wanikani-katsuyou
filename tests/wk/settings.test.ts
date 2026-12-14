import { afterEach, describe, expect, it, vi } from 'vitest';
import { WordClass } from '../../src/engine/types';
import type { Settings } from '../../src/wk/settings';
import type {
  Wkof,
  WkofMenuLinkConfig,
  WkofSettingsConfig,
} from '../../src/wk/wkof';

async function loadModule() {
  vi.resetModules();
  return import('../../src/wk/settings');
}

function createMockWkof(loaded: Record<string, unknown> = {}) {
  const open = vi.fn();
  const refresh = vi.fn();
  let menuConfig: WkofMenuLinkConfig | undefined;
  let dialogConfig: WkofSettingsConfig<Settings> | undefined;

  class MockSettingsDialog {
    static load = vi.fn(async (_id: string, defaults?: Settings) => ({
      ...defaults,
      ...loaded,
    }));
    static save = vi.fn(async () => {});

    constructor(config: WkofSettingsConfig<Settings>) {
      dialogConfig = config;
    }

    open = open;
    close = vi.fn();
    refresh = refresh;
  }

  const mock = {
    on_pageload: vi.fn((_patterns: string, handler: () => void) => handler()),
    include: vi.fn(),
    ready: vi.fn(async () => {}),
    Menu: {
      insert_script_link: vi.fn((config: WkofMenuLinkConfig) => {
        menuConfig = config;
      }),
    },
    Settings: MockSettingsDialog as unknown as Wkof['Settings'],
    settings: {},
  } as unknown as Wkof;

  return {
    mock,
    open,
    refresh,
    getMenuConfig: () => menuConfig,
    getDialogConfig: () => dialogConfig,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('settings', () => {
  it('returns default settings without firing onChange when wkof is absent', async () => {
    vi.stubGlobal('wkof', undefined);
    const { DEFAULT_SETTINGS, getSettings, initSettings } = await loadModule();
    const onChange = vi.fn();

    const loaded = await initSettings(onChange);

    expect(loaded).toEqual(DEFAULT_SETTINGS);
    expect(getSettings()).toEqual(DEFAULT_SETTINGS);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('maps each page type to its configured display mode', async () => {
    const { DEFAULT_SETTINGS, getDisplayMode } = await loadModule();
    const settings: Settings = {
      ...DEFAULT_SETTINGS,
      itemPageDisplay: 'hidden',
      reviewDisplay: 'expanded',
      lessonDisplay: 'collapsed',
    };

    expect(getDisplayMode('itemPage', settings)).toBe('hidden');
    expect(getDisplayMode('lesson', settings)).toBe('collapsed');
    expect(getDisplayMode('review', settings)).toBe('expanded');
    expect(getDisplayMode('lessonQuiz', settings)).toBe('expanded');
    expect(getDisplayMode('extraStudy', settings)).toBe('expanded');
  });

  it('checks enabled word classes against enabledWordTypes', async () => {
    const { DEFAULT_SETTINGS, isWordClassEnabled } = await loadModule();
    const settings: Settings = {
      ...DEFAULT_SETTINGS,
      enabledWordTypes: {
        ...DEFAULT_SETTINGS.enabledWordTypes,
        noun: false,
        noAdjective: false,
      },
    };

    expect(isWordClassEnabled(WordClass.IchidanVerb, settings)).toBe(true);
    expect(isWordClassEnabled(WordClass.GodanVerb, settings)).toBe(true);
    expect(isWordClassEnabled(WordClass.IrregularVerb, settings)).toBe(true);
    expect(isWordClassEnabled(WordClass.IAdjective, settings)).toBe(true);
    expect(isWordClassEnabled(WordClass.NaAdjective, settings)).toBe(true);
    expect(isWordClassEnabled(WordClass.NoAdjective, settings)).toBe(false);
    expect(isWordClassEnabled(WordClass.Noun, settings)).toBe(false);
  });

  it('loads saved settings from wkof and normalizes invalid or partial values', async () => {
    const { mock } = createMockWkof({
      showFuriganaByDefault: true,
      itemPageDisplay: 'hidden',
      reviewDisplay: 'invalid-value',
      lessonDisplay: 'collapsed',
      enabledWordTypes: { noun: false },
    });
    vi.stubGlobal('wkof', mock);

    const { DEFAULT_SETTINGS, getSettings, initSettings } = await loadModule();
    const onChange = vi.fn();

    const loaded = await initSettings(onChange);

    expect(mock.include).toHaveBeenCalledWith('Menu,Settings');
    expect(mock.Settings.load).toHaveBeenCalledWith(
      'wanikani_katsuyou',
      DEFAULT_SETTINGS,
    );
    expect(loaded).toEqual({
      showFuriganaByDefault: true,
      itemPageDisplay: 'hidden',
      reviewDisplay: 'collapsed',
      lessonDisplay: 'collapsed',
      enabledWordTypes: {
        ichidanVerb: true,
        godanVerb: true,
        irregularVerb: true,
        iAdjective: true,
        naAdjective: true,
        noAdjective: true,
        noun: false,
      },
    });
    expect(getSettings()).toEqual(loaded);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(loaded);
  });

  it('registers the menu link and applies saved dialog changes live', async () => {
    const { mock, open, getMenuConfig, getDialogConfig } = createMockWkof();
    vi.stubGlobal('wkof', mock);

    const { DEFAULT_SETTINGS, getSettings, initSettings } = await loadModule();
    const onChange = vi.fn();

    await initSettings(onChange);
    await Promise.resolve();

    const menuConfig = getMenuConfig();
    expect(menuConfig).toBeDefined();
    expect(menuConfig?.submenu).toBe('Settings');
    expect(menuConfig?.title).toBe('WaniKani Katsuyou');
    expect(onChange).not.toHaveBeenCalled();

    menuConfig?.on_click();
    expect(open).toHaveBeenCalledTimes(1);

    const dialogConfig = getDialogConfig();
    expect(dialogConfig?.script_id).toBe('wanikani_katsuyou');
    const displayGroup = dialogConfig?.content?.displayGroup;
    const wordTypesGroup = dialogConfig?.content?.wordTypesGroup;
    expect(displayGroup?.type).toBe('group');
    expect(wordTypesGroup?.type).toBe('group');
    if (displayGroup?.type === 'group') {
      expect(displayGroup.content.itemPageDisplay?.type).toBe('dropdown');
      expect(displayGroup.content.reviewDisplay?.type).toBe('dropdown');
      expect(displayGroup.content.lessonDisplay?.type).toBe('dropdown');
    }
    if (wordTypesGroup?.type === 'group') {
      expect(wordTypesGroup.content.noun?.type).toBe('checkbox');
      if (wordTypesGroup.content.noun?.type === 'checkbox') {
        expect(wordTypesGroup.content.noun.path).toBe('@enabledWordTypes.noun');
      }
    }

    dialogConfig?.on_save?.({
      ...DEFAULT_SETTINGS,
      lessonDisplay: 'hidden',
      enabledWordTypes: {
        ...DEFAULT_SETTINGS.enabledWordTypes,
        noun: false,
      },
    });

    expect(getSettings().lessonDisplay).toBe('hidden');
    expect(getSettings().enabledWordTypes.noun).toBe(false);
    expect(DEFAULT_SETTINGS.enabledWordTypes.noun).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);

    dialogConfig?.on_save?.(getSettings());
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('resets dialog values to defaults and refreshes the dialog on click', async () => {
    const { mock, refresh, getMenuConfig, getDialogConfig } = createMockWkof({
      showFuriganaByDefault: true,
      itemPageDisplay: 'hidden',
      reviewDisplay: 'expanded',
      lessonDisplay: 'hidden',
      enabledWordTypes: { noun: false, ichidanVerb: false },
    });
    vi.stubGlobal('wkof', mock);

    const { DEFAULT_SETTINGS, initSettings } = await loadModule();
    await initSettings();
    await Promise.resolve();

    getMenuConfig()?.on_click();
    const resetItem = getDialogConfig()?.content?.resetDefaults;
    expect(resetItem?.type).toBe('button');

    if (resetItem?.type === 'button') {
      resetItem.on_click?.('resetDefaults', resetItem, vi.fn());
    }

    const resetSettings = mock.settings.wanikani_katsuyou as
      | Settings
      | undefined;
    expect(resetSettings).toEqual(DEFAULT_SETTINGS);
    expect(resetSettings?.enabledWordTypes).not.toBe(
      DEFAULT_SETTINGS.enabledWordTypes,
    );
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it('falls back cleanly to defaults if wkof fails to load settings', async () => {
    const { mock } = createMockWkof();
    vi.mocked(mock.Settings.load).mockRejectedValueOnce(new Error('cache err'));
    vi.stubGlobal('wkof', mock);

    const { DEFAULT_SETTINGS, getSettings, initSettings } = await loadModule();
    const onChange = vi.fn();

    const loaded = await initSettings(onChange);

    expect(loaded).toEqual(DEFAULT_SETTINGS);
    expect(getSettings()).toEqual(DEFAULT_SETTINGS);
    expect(onChange).not.toHaveBeenCalled();
  });
});
