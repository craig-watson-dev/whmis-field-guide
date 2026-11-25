/**
 * Reading progress (optional feature).
 *
 * What it does
 * - Remembers which guide pages the reader has opened, in their own browser.
 * - Shows a tick beside those pages in the left menu, on the tiles and on the Previous and Next buttons.
 * - Shows "2 of 5 sections visited" and a Reset button on The guide tile page.
 *
 * Nothing is sent anywhere. Clearing browser data clears the ticks.
 *
 * To switch the whole feature off, remove (or comment out) this line in
 * docusaurus.config.ts:
 *     clientModules: ['./src/progress/index.ts'],
 * Everything it needs is in this folder (src/progress).
 */
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import {translate} from '@docusaurus/Translate';
import './progress.css';

/** The pages that count. Each entry is the end of the page address. */
const PAGES = [
  '/docs/guide/know-your-learners',
  '/docs/guide/plan-the-learning',
  '/docs/guide/teach-and-practise',
  '/docs/guide/check-the-learning',
  '/docs/references',
];

/** The tile page that shows the count and the Reset button. */
const SUMMARY_PAGE = '/docs/guide';

const STORAGE_KEY = 'fg-visited';
const TICK_ATTR = 'data-fg-visited';
const SUMMARY_ID = 'fg-progress';

/** Where ticks can appear: left menu links, tiles on tile pages, tiles on the home page, the Previous and Next buttons. */
const LINK_SELECTOR =
  "a.menu__link[href], a.theme-doc-card-container[href], main a[class*='card_'][href], a.pagination-nav__link[href]";

const clean = (path: string) => path.replace(/[?#].*$/, '').replace(/\/+$/, '');
const pageFor = (path: string) => PAGES.find((p) => clean(path).endsWith(p));

function readVisited(): string[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((p) => PAGES.includes(p)) : [];
  } catch {
    return [];
  }
}

function saveVisited(pages: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
  } catch {
    /* Storage is blocked or full: the feature simply shows nothing. */
  }
}

function markTicks(visited: string[]): void {
  const label = translate({id: 'progress.visited', message: 'visited'});
  document.querySelectorAll<HTMLAnchorElement>(LINK_SELECTOR).forEach((link) => {
    const page = pageFor(link.getAttribute('href') ?? '');
    const done = page !== undefined && visited.includes(page);
    if (done && link.getAttribute(TICK_ATTR) !== label) {
      link.setAttribute(TICK_ATTR, label);
    } else if (!done && link.hasAttribute(TICK_ATTR)) {
      link.removeAttribute(TICK_ATTR);
    }
  });
}

function summaryText(count: number): string {
  if (count === PAGES.length) {
    return translate(
      {id: 'progress.allDone', message: 'All {total} sections visited.'},
      {total: PAGES.length},
    );
  }
  return translate(
    {id: 'progress.count', message: '{done} of {total} sections visited.'},
    {done: count, total: PAGES.length},
  );
}

function showSummary(visited: string[]): void {
  const onSummaryPage = clean(window.location.pathname).endsWith(SUMMARY_PAGE);
  let box = document.getElementById(SUMMARY_ID);

  if (!onSummaryPage) {
    box?.remove();
    return;
  }

  const banner = document.querySelector("[class*='generatedIndexPage'] > header");
  if (!banner) {
    return;
  }

  if (!box) {
    box = document.createElement('div');
    box.id = SUMMARY_ID;
    box.className = 'fg-progress';

    const text = document.createElement('p');
    text.className = 'fg-progress__text';
    text.setAttribute('role', 'status');

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'fg-progress__reset';
    reset.textContent = translate({id: 'progress.reset', message: 'Reset'});
    reset.addEventListener('click', () => {
      saveVisited([]);
      refresh();
    });

    box.append(text, reset);
    banner.insertAdjacentElement('afterend', box);
  }

  const text = box.querySelector('.fg-progress__text');
  const wanted = summaryText(visited.length);
  if (text && text.textContent !== wanted) {
    text.textContent = wanted;
  }
  box.querySelector<HTMLButtonElement>('.fg-progress__reset')!.hidden = visited.length === 0;
}

function refresh(): void {
  const visited = readVisited();
  markTicks(visited);
  showSummary(visited);
}

let waiting = false;
function refreshSoon(): void {
  if (waiting) {
    return;
  }
  waiting = true;
  window.requestAnimationFrame(() => {
    waiting = false;
    refresh();
  });
}

if (ExecutionEnvironment.canUseDOM) {
  /* The left menu draws its groups when they are opened, so re-check when the page changes. */
  new MutationObserver(refreshSoon).observe(document.body, {childList: true, subtree: true});
}

/** Docusaurus calls this each time a page has been shown. */
export function onRouteDidUpdate({location}: {location: {pathname: string}}): void {
  const page = pageFor(location.pathname);
  if (page) {
    const visited = readVisited();
    if (!visited.includes(page)) {
      saveVisited([...visited, page]);
    }
  }
  refreshSoon();
}
