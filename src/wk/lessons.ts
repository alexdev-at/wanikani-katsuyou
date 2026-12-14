import { renderConjugationGroup } from '../ui/renderGroup';
import { getDisplayMode, getSettings } from './settings';

const SLIDE_ID = 'conjugations';
const SLIDE_HASH = `#${SLIDE_ID}`;
const MARKER_ATTR = 'data-wk-katsuyou-lesson';
const SLIDES_SELECTOR =
  '.lesson-container .subject-slides[data-controller="subject-slides"]';

export interface LessonSubject {
  characters: string;
  partOfSpeech: string[];
  reading?: string;
}

export function parsePartOfSpeechText(text: string): string[] {
  return text
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function parseLessonSubject(root: ParentNode): LessonSubject | null {
  const header = root.querySelector('.character-header--vocabulary');
  const characters =
    header?.querySelector('.character-header__characters')?.textContent?.trim();
  if (!characters) return null;

  const content = Array.from(
    root.querySelectorAll('.subject-section__title-text'),
  )
    .find((el) => el.textContent?.trim() === 'Word Type')
    ?.closest('.subject-section')
    ?.querySelector('.subject-section__content');
  if (!content) return null;

  const paragraphs = Array.from(content.querySelectorAll('p'));
  const partOfSpeech =
    paragraphs.length > 0
      ? paragraphs.flatMap((p) => parsePartOfSpeechText(p.textContent ?? ''))
      : parsePartOfSpeechText(content.textContent ?? '');
  if (partOfSpeech.length === 0) return null;

  const reading =
    root.querySelector('.reading-with-audio__reading')?.textContent?.trim() ||
    undefined;

  return { characters, partOfSpeech, reading };
}

function fromHtml<T extends Element>(html: string): T {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild as T;
}

function patchHref(link: HTMLAnchorElement | null, href: string): void {
  if (!link) return;
  link.dataset.wkKatsuyouOrigHref = link.getAttribute('href') ?? '';
  link.setAttribute('href', href);
}

function activateSlide(slidesRoot: HTMLElement, slideId: string): void {
  const href = `#${slideId}`;
  for (const slide of slidesRoot.querySelectorAll<HTMLElement>(
    '[data-subject-slides-target="slide"]',
  )) {
    slide.hidden = slide.id !== slideId;
  }
  for (const nav of slidesRoot.querySelectorAll<HTMLElement>(
    '[data-subject-slides-target="navigationItem"]',
  )) {
    if (nav.getAttribute('href') === href) {
      nav.setAttribute('aria-selected', 'true');
    } else {
      nav.removeAttribute('aria-selected');
    }
  }
}

export function cleanupLessonTab(root: ParentNode = document): void {
  const slidesRoot = root.querySelector<HTMLElement>(SLIDES_SELECTOR);
  if (!slidesRoot) return;

  const existingSlide = slidesRoot.querySelector<HTMLElement>(
    `#${SLIDE_ID}[${MARKER_ATTR}]`,
  );
  const wasActive = Boolean(existingSlide && !existingSlide.hidden);

  for (const link of slidesRoot.querySelectorAll<HTMLAnchorElement>(
    '[data-wk-katsuyou-orig-href]',
  )) {
    link.setAttribute('href', link.dataset.wkKatsuyouOrigHref ?? '');
    delete link.dataset.wkKatsuyouOrigHref;
  }
  for (const el of slidesRoot.querySelectorAll(`[${MARKER_ATTR}]`)) {
    el.remove();
  }

  if (wasActive) {
    const remaining = Array.from(
      slidesRoot.querySelectorAll<HTMLElement>(
        '[data-subject-slides-target="slide"]',
      ),
    );
    const fallback =
      remaining.find((slide) => slide.id === 'reading') ??
      remaining.find((slide) => slide.id === 'meaning') ??
      remaining[remaining.length - 1];
    if (fallback?.id) {
      activateSlide(slidesRoot, fallback.id);
      if (typeof window !== 'undefined' && window.location.hash === SLIDE_HASH) {
        window.history.replaceState(window.history.state, '', `#${fallback.id}`);
      }
    }
  }
}

export function syncLessonTab(root: ParentNode = document): void {
  const slidesRoot = root.querySelector<HTMLElement>(SLIDES_SELECTOR);
  if (!slidesRoot) return;

  const settings = getSettings();
  const mode = getDisplayMode('lesson', settings);
  const subject = mode === 'hidden' ? null : parseLessonSubject(root);
  const group = subject
    ? renderConjugationGroup({
        word: subject.characters,
        partOfSpeech: subject.partOfSpeech,
        reading: subject.reading,
        openByDefault: mode === 'expanded',
        settings,
      })
    : null;

  if (!group) {
    cleanupLessonTab(root);
    return;
  }

  const existingContent = slidesRoot.querySelector(
    `#${SLIDE_ID}[${MARKER_ATTR}] .subject-section__content`,
  );
  if (existingContent) {
    existingContent.replaceChildren(group);
    if (typeof window !== 'undefined' && window.location.hash === SLIDE_HASH) {
      activateSlide(slidesRoot, SLIDE_ID);
    }
    return;
  }

  const contextSlide = slidesRoot.querySelector<HTMLElement>(
    '.subject-slides__slides > #context.subject-slide',
  );
  const prevSlide = contextSlide?.previousElementSibling as HTMLElement | null;
  const contextTab = slidesRoot
    .querySelector('.subject-slides__navigation-items a[href="#context"]')
    ?.closest('.subject-slides__navigation-item');
  if (!contextSlide || !prevSlide?.id || !contextTab) return;

  patchHref(
    prevSlide.querySelector('[data-subject-slides-target="nextButton"]'),
    SLIDE_HASH,
  );
  patchHref(
    contextSlide.querySelector('[data-subject-slides-target="prevButton"]'),
    SLIDE_HASH,
  );

  const tab = fromHtml<HTMLLIElement>(`
    <li class="subject-slides__navigation-item" role="presentation" ${MARKER_ATTR}="tab">
      <a class="subject-slides__navigation-link" data-subject-slides-target="navigationItem" data-action="subject-slides#switchSlide" aria-controls="${SLIDE_ID}" role="tab" href="${SLIDE_HASH}">Conjugations</a>
    </li>
  `);

  const slide = fromHtml<HTMLDivElement>(`
    <div class="subject-slide" id="${SLIDE_ID}" data-subject-slides-target="slide" role="tabpanel" hidden ${MARKER_ATTR}="slide">
      <a class="subject-slide__navigation" data-action="subject-slides#switchSlide" data-subject-slides-target="prevButton" aria-label="previous slide" href="#${prevSlide.id}">
        <div class="subject-slide__navigation-icon"><wk-icon icon="chevron-left" aria-hidden="true"></wk-icon></div>
      </a>
      <div class="subject-slide__content">
        <div class="subject-slide__sections">
          <section class="subject-section">
            <h2 class="subject-section__title"><span class="subject-section__title-text">Conjugations</span></h2>
            <section class="subject-section__content"></section>
          </section>
        </div>
      </div>
      <a class="subject-slide__navigation" data-action="subject-slides#switchSlide" data-subject-slides-target="nextButton" aria-label="next slide" href="#context">
        <div class="subject-slide__navigation-icon"><wk-icon icon="chevron-right" aria-hidden="true"></wk-icon></div>
      </a>
    </div>
  `);

  slide.querySelector('.subject-section__content')?.appendChild(group);
  contextTab.before(tab);
  contextSlide.before(slide);

  if (typeof window !== 'undefined' && window.location.hash === SLIDE_HASH) {
    activateSlide(slidesRoot, SLIDE_ID);
  }
}

let listenersAttached = false;

export function initLessons(): void {
  syncLessonTab();
  if (!listenersAttached && typeof document !== 'undefined') {
    listenersAttached = true;
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (
            node instanceof Element &&
            (node.id === 'turbo-body' ||
              node.matches('.lesson-container, .subject-slides') ||
              node.querySelector(SLIDES_SELECTOR))
          ) {
            syncLessonTab();
            return;
          }
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }
}
