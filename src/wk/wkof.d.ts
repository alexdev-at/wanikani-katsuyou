export type WkofModuleName =
  | 'Apiv2'
  | 'ItemData'
  | 'Jquery'
  | 'Menu'
  | 'Progress'
  | 'Settings'
  | 'document'
  | 'wkof';

export type WkofModuleList = WkofModuleName | (string & {});

export type WkofVersionCompareResult = 'older' | 'same' | 'newer';

export interface WkofIncludeResult {
  loaded: string[];
  failed: Array<{ name?: string; url?: string } | string>;
}

export interface WkofFileCacheEntry {
  added: string;
  last_loaded: string;
  [key: string]: unknown;
}

export interface WkofFileCache {
  dir: Record<string, WkofFileCacheEntry | undefined>;
  ls(): void;
  clear(): Promise<void>;
  delete(name: string): Promise<string>;
  flush(): Promise<void>;
  load<T = unknown>(name: string): Promise<T>;
  save(
    name: string,
    content: unknown,
    extraAttribs?: Record<string, unknown>,
  ): Promise<string>;
  no_cache(modules?: string): void;
}

export interface WkofVersion {
  readonly value: string;
  compare_to(clientVersion: string): WkofVersionCompareResult;
}

export interface WkofUserSubscription {
  active: boolean;
  type: string;
  max_level_granted: number;
  period_ends_at: string | null;
}

export interface WkofUser {
  id: string;
  username: string;
  level: number;
  profile_url: string;
  started_at: string;
  current_vacation_started_at: string | null;
  subscription: WkofUserSubscription;
  preferences: Record<string, unknown>;
}

export interface WkofMenuLinkConfig {
  name: string;
  submenu?: string;
  title: string;
  class?: string;
  class_html?: string;
  on_click: (event?: Event) => void;
}

export interface WkofMenu {
  insert_script_link(config: WkofMenuLinkConfig): void;
}

export type WkofValidationResult =
  | boolean
  | string
  | { valid: boolean; msg?: string }
  | undefined;

export interface WkofSettingFieldBase {
  label?: string;
  path?: string;
  hover_tip?: string;
  full_width?: boolean;
  no_save?: boolean;
  refresh_on_change?: boolean;
  on_change?: (name: string, value: unknown, item: WkofSettingsItem) => void;
  validate?: (value: unknown, item: WkofSettingsItem) => WkofValidationResult;
}

export interface WkofTabsetItem {
  type: 'tabset';
  content: Record<string, WkofSettingsItem>;
}

export interface WkofPageItem {
  type: 'page';
  label: string;
  hover_tip?: string;
  content: Record<string, WkofSettingsItem>;
}

export interface WkofGroupItem {
  type: 'group';
  label: string;
  content: Record<string, WkofSettingsItem>;
}

export interface WkofSectionItem {
  type: 'section';
  label?: string;
}

export interface WkofDividerItem {
  type: 'divider';
}

export interface WkofHtmlItem {
  type: 'html';
  label?: string;
  html: string;
  wrapper?: 'row' | 'left' | 'right';
  hover_tip?: string;
}

export interface WkofCheckboxItem extends WkofSettingFieldBase {
  type: 'checkbox';
  default?: boolean;
}

export interface WkofDropdownItem extends WkofSettingFieldBase {
  type: 'dropdown';
  content: Record<string, string>;
  default?: string;
  multi?: boolean;
}

export interface WkofListItem extends WkofSettingFieldBase {
  type: 'list';
  content: Record<string, string>;
  default?: string | Record<string, boolean>;
  multi?: boolean;
  size?: number;
}

export interface WkofInputItem extends WkofSettingFieldBase {
  type: 'input';
  subtype?: 'text' | 'number' | (string & {});
  default?: string | number;
  placeholder?: string;
  min?: number;
  max?: number;
  match?: RegExp;
  error_msg?: string;
}

export interface WkofNumberItem extends WkofSettingFieldBase {
  type: 'number';
  default?: number;
  placeholder?: string;
  min?: number;
  max?: number;
}

export interface WkofTextItem extends WkofSettingFieldBase {
  type: 'text';
  default?: string;
  placeholder?: string;
  match?: RegExp;
  error_msg?: string;
}

export interface WkofColorItem extends WkofSettingFieldBase {
  type: 'color';
  default?: string;
}

export interface WkofButtonItem extends WkofSettingFieldBase {
  type: 'button';
  text?: string;
  on_click?: (
    name: string,
    item: WkofSettingsItem,
    onChange: (event?: Event) => void,
  ) => void;
}

export type WkofSettingsItem =
  | WkofTabsetItem
  | WkofPageItem
  | WkofGroupItem
  | WkofSectionItem
  | WkofDividerItem
  | WkofHtmlItem
  | WkofCheckboxItem
  | WkofDropdownItem
  | WkofListItem
  | WkofInputItem
  | WkofNumberItem
  | WkofTextItem
  | WkofColorItem
  | WkofButtonItem;

export interface WkofSettingsConfig<
  T extends object = Record<string, unknown>,
> {
  script_id: string;
  title: string;
  content?: Record<string, WkofSettingsItem>;
  settings?: Record<string, WkofSettingsItem>;
  autosave?: boolean;
  background?: boolean;
  pre_open?: (dialog: unknown) => void;
  on_save?: (settings: T) => void;
  on_cancel?: (settings: T) => void;
  on_close?: (settings: T) => void;
  on_refresh?: (settings: T) => void;
  on_change?: (name: string, value: unknown, item: WkofSettingsItem) => void;
}

export interface WkofSettingsBackground {
  open(): void;
  close(): void;
}

export interface WkofSettingsDialog<
  T extends object = Record<string, unknown>,
> {
  open(): void;
  close(keepSettings?: boolean): void;
  cancel(): void;
  load(defaults?: Partial<T>): Promise<T>;
  save(): Promise<void>;
  refresh(): void;
  background: WkofSettingsBackground;
}

export interface WkofSettingsStatic {
  new <T extends object = Record<string, unknown>>(
    config: WkofSettingsConfig<T>,
  ): WkofSettingsDialog<T>;
  load<T extends object = Record<string, unknown>>(
    scriptId: string,
    defaults?: Partial<T>,
  ): Promise<T>;
  save(scriptId: string): Promise<void>;
  background: WkofSettingsBackground;
}

export interface WkofApiv2FetchOptions {
  filters?: Record<string, string | number | boolean | Array<string | number>>;
  last_update?: string | Date;
  disable_progress_dialog?: boolean;
  progress_callback?: (
    endpoint: string,
    firstNew: number,
    soFar: number,
    total: number,
  ) => void;
}

export interface WkofApiv2EndpointOptions extends WkofApiv2FetchOptions {
  force_update?: boolean;
  min_update_interval?: number;
}

export interface WkofApiv2 {
  key?: string;
  clear_cache(includeNonUser?: boolean): Promise<unknown>;
  fetch_endpoint<T = unknown>(
    endpoint: string,
    options?: WkofApiv2FetchOptions,
  ): Promise<T>;
  get_endpoint<T = unknown>(
    endpoint: string,
    options?: WkofApiv2EndpointOptions,
  ): Promise<T>;
  is_valid_apikey_format(str: string): boolean;
  spoof(key?: string): void;
}

export interface WkofItem {
  id: number;
  object: 'radical' | 'kanji' | 'vocabulary' | 'kana_vocabulary' | (string & {});
  url?: string;
  data_updated_at?: string;
  data: Record<string, unknown>;
  assignments?: Record<string, unknown>;
  review_statistics?: Record<string, unknown>;
  study_materials?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface WkofItemDataFilterConfig {
  value?: unknown;
  invert?: boolean;
}

export interface WkofItemDataSourceConfig {
  options?: Record<string, boolean | Record<string, unknown>>;
  filters?: Record<string, unknown | WkofItemDataFilterConfig>;
}

export type WkofItemDataConfig = Record<string, WkofItemDataSourceConfig>;

export interface WkofItemDataFilterSpec {
  type?: string;
  label?: string;
  default?: unknown;
  filter_value_map?: (value: unknown) => unknown;
  filter_func: (filterValue: unknown, item: WkofItem) => boolean;
  set_options?: (options: Record<string, unknown>) => void;
  hover_tip?: string;
}

export interface WkofItemDataSource {
  description?: string;
  fetcher: (
    config: WkofItemDataSourceConfig,
    globalOptions?: Record<string, unknown>,
  ) => Promise<WkofItem[]>;
  filters?: Record<string, WkofItemDataFilterSpec>;
}

export type WkofItemDataIndexName =
  | 'item_type'
  | 'level'
  | 'slug'
  | 'srs_stage'
  | 'subject_id'
  | (string & {});

export interface WkofItemData {
  presets: Record<string, unknown>;
  registry: {
    sources: Record<string, WkofItemDataSource>;
    indices: Record<string, (items: WkofItem[]) => Record<string, unknown>>;
  };
  get_items(
    config?: string | WkofItemDataConfig,
    globalOptions?: Record<string, unknown>,
  ): Promise<WkofItem[]>;
  get_index<T = Record<string, WkofItem | WkofItem[]>>(
    items: WkofItem[],
    indexName: WkofItemDataIndexName,
  ): T;
  pause_ready_event(value: boolean): void;
}

export interface WkofProgressData {
  name: string;
  label: string;
  value: number;
  max: number;
}

export interface WkofProgress {
  update(data?: WkofProgressData): void;
  popup_delay(delay?: number | 'default', silent?: boolean): void;
}

export interface Wkof {
  on_pageload(
    urlPatterns: string | RegExp | Array<string | RegExp>,
    loadHandler: (url: string, patternIdx: number) => void,
    unloadHandler?: (url: string, patternIdx: number) => void,
  ): void;
  include(moduleList: WkofModuleList): Promise<WkofIncludeResult>;
  ready(moduleList: WkofModuleList): Promise<unknown>;
  load_file(url: string, useCache?: boolean): Promise<string>;
  load_css(url: string, useCache?: boolean): Promise<string | undefined>;
  load_script(url: string, useCache?: boolean): Promise<string | undefined>;
  file_cache: WkofFileCache;
  on(event: string, callback: (...args: unknown[]) => void): Wkof;
  trigger(event: string, ...args: unknown[]): Wkof | undefined;
  get_state(stateVar: string): unknown;
  set_state(stateVar: string, value: unknown): void;
  wait_state(
    stateVar: string,
    value: unknown,
    callback?: (newValue: unknown, oldValue: unknown) => void,
    persistent?: boolean,
  ): Promise<unknown>;
  version: WkofVersion;
  support_files: Record<string, string>;
  user?: WkofUser;
  Menu: WkofMenu;
  Settings: WkofSettingsStatic;
  settings: Record<string, object | undefined>;
  Apiv2: WkofApiv2;
  ItemData: WkofItemData;
  Progress: WkofProgress;
}

declare global {
  var wkof: Wkof | undefined;
  interface Window {
    wkof?: Wkof;
  }
}
