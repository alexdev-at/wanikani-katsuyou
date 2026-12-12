// Duplicated for type checking in TypeScript

export type WkPageType =
  | 'itemPage'
  | 'lesson'
  | 'lessonQuiz'
  | 'review'
  | 'extraStudy';

export type WkItemType = 'radical' | 'kanji' | 'vocabulary' | 'kanaVocabulary';

export type WkUnderSection = 'composition' | 'meaning' | 'reading' | 'examples';

export type WkKanjiEmphasis = 'onyomi' | 'kunyomi' | 'nanori';

export type WkPageSelector = WkPageType | (string & {});
export type WkTypeSelector = WkItemType | (string & {});
export type WkUnderSelector = WkUnderSection | (string & {});
export type WkSpoilerSelector = WkUnderSection | 'nothing' | (string & {});

export interface WkCompositionItem {
  characters?: string;
  meaning: string[];
  reading?: string[];
}

export interface WkItemInfoState {
  on: WkPageType;
  type: WkItemType;
  under: WkUnderSection[];
  hiddenSpoiler: WkUnderSection[];
  id: number;
  meaning: string[];
  characters?: string;
  reading?: string[];
  composition?: WkCompositionItem[];
  emphasis?: WkKanjiEmphasis;
  onyomi?: string[];
  kunyomi?: string[];
  nanori?: string[];
  partOfSpeech?: string[];
}

export interface WkInjectorAppendOptions {
  under?: WkUnderSection;
  sectionName?: string;
  injectImmediately?: boolean;
}

export type WkContentAtom = string | Node;
export type WkContentResolved =
  | WkContentAtom
  | WkContentAtom[]
  | null
  | undefined;
export type WkContentValue = WkContentResolved | Promise<WkContentResolved>;
export type WkContentInput =
  | WkContentValue
  | ((state: WkItemInfoState) => WkContentValue);

export interface WkInjector {
  readonly active: boolean;
  registerAppendedElement(element: Element | Text): void;
  append(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendSubsection(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendSideInfo(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendAtTop(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendAtBottom(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendSideInfoAtTop(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
  appendSideInfoAtBottom(
    heading: WkContentValue,
    body: WkContentValue,
    additionalSettings?: WkInjectorAppendOptions,
  ): HTMLElement | null;
}

export interface WkInjectorState extends WkItemInfoState {
  injector: WkInjector;
}

export type WkNotifyCallback = (state: WkInjectorState) => void;

export interface WkActionHandle {
  remove(): void;
  renew(): void;
}

export interface WkItemInfoActions {
  notify(callback: WkNotifyCallback): WkActionHandle | null;
  notifyWhenVisible(callback: WkNotifyCallback): WkActionHandle | null;
  append(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendSideInfo(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendSubsection(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendAtTop(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendAtBottom(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendSideInfoAtTop(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
  appendSideInfoAtBottom(
    heading: WkContentInput,
    body: WkContentInput,
  ): WkActionHandle | null;
}

export interface WkItemInfoAfterUnder extends WkItemInfoActions {
  spoiling(...spoilers: WkSpoilerSelector[]): WkItemInfoActions;
}

export interface WkItemInfoAfterForType extends WkItemInfoAfterUnder {
  under(...tabs: WkUnderSelector[]): WkItemInfoAfterUnder;
}

export interface WkItemInfoAfterOn extends WkItemInfoAfterForType {
  forType(...types: WkTypeSelector[]): WkItemInfoAfterForType;
}

export interface WkItemInfo extends WkItemInfoAfterOn {
  on(...pages: WkPageSelector[]): WkItemInfoAfterOn;
  readonly version: string;
  readonly currentState: WkItemInfoState;
}

declare global {
  const wkItemInfo: WkItemInfo | undefined;
  interface Window {
    wkItemInfo?: WkItemInfo;
  }
}
