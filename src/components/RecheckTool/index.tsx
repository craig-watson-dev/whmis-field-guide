import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {proofMethods, whereLabels} from '@site/src/data/proofMethods';
import {recheckItems, type HowRef, type RecheckItem} from '@site/src/data/recheckItems';
import styles from './styles.module.css';

/**
 * What changed on site? The safety officer ticks what has changed and gets
 * a list of what to re-check, how, where and by when.
 * Usage in a page: <RecheckTool />
 *
 * The eight changes are in src/data/recheckItems.ts.
 * The ticks are kept in this browser only (localStorage).
 */

const STORE_KEY = 'fg-recheck';
const SLOW = 700;
const PROOF_PAGE = '/docs/resources/pick-your-proof';
const DECK_PAGE = '/docs/resources/scenario-deck';

function useStrings() {
  return {
    board: translate({id: 'recheck.board', message: "Site change board"}),
    listTitle: translate({id: 'recheck.list.title', message: "My re-check list"}),
    empty: translate({id: 'recheck.empty', message: "Nothing ticked yet. Choose what's changed on your site to build a list."}),
    countOne: translate({id: 'recheck.count.one', message: "re-check to plan"}),
    countMany: translate({id: 'recheck.count.many', message: "re-checks to plan"}),
    recheck: translate({id: 'recheck.label.recheck', message: "Re-check"}),
    how: translate({id: 'recheck.label.how', message: "How"}),
    where: translate({id: 'recheck.label.where', message: "Where"}),
    by: translate({id: 'recheck.label.by', message: "By"}),
    print: translate({id: 'recheck.print', message: "Print my list"}),
    clear: translate({id: 'recheck.clear', message: "Clear my list"}),
    saved: translate({id: 'recheck.saved', message: "Your list is kept in this browser only. Nothing is sent anywhere."}),
    added: translate({id: 'recheck.status.added', message: "Added to your list:"}),
    removed: translate({id: 'recheck.status.removed', message: "Removed from your list:"}),
    cleared: translate({id: 'recheck.status.cleared', message: "List cleared."}),
  };
}

type Strings = ReturnType<typeof useStrings>;

function toolName(id: string): string {
  return proofMethods.find((m) => m.id === id)?.name ?? id;
}

function whereText(item: RecheckItem): string {
  return item.where.map((w) => whereLabels[w]).join(', ');
}

function howPlain(ref: HowRef): string {
  if ('deck' in ref) return ref.deck;
  return ref.note ? `${toolName(ref.tool)} (${ref.note})` : toolName(ref.tool);
}

// The "How" line, with each tool linked to the page it lives on.
function HowLinks({item}: {item: RecheckItem}): ReactNode {
  return (
    <>
      {item.how.map((ref, i) => (
        <React.Fragment key={i}>
          {i > 0 && ', '}
          {'deck' in ref ? (
            <Link to={DECK_PAGE}>{ref.deck}</Link>
          ) : (
            <>
              <Link to={PROOF_PAGE}>{toolName(ref.tool)}</Link>
              {ref.note && ` (${ref.note})`}
            </>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

// "plain" is for the printed copy: the tool names are text, because a link is no use on paper.
function Details({item, t, plain}: {item: RecheckItem; t: Strings; plain?: boolean}): ReactNode {
  return (
    <dl className={styles.details}>
      <div>
        <dt>{t.recheck}</dt>
        <dd>{item.recheck}</dd>
      </div>
      <div>
        <dt>{t.how}</dt>
        <dd>
          {plain ? item.how.map(howPlain).join(', ') : <HowLinks item={item} />}
        </dd>
      </div>
      <div>
        <dt>{t.where}</dt>
        <dd>{whereText(item)}</dd>
      </div>
      <div>
        <dt>{t.by}</dt>
        <dd>{item.by}</dd>
      </div>
    </dl>
  );
}

function reducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function RecheckTool(): ReactNode {
  const t = useStrings();

  const [ticked, setTicked] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState('');
  const [emptyAnim, setEmptyAnim] = useState<'' | 'in' | 'out'>('');
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState('');

  const leavingRef = useRef<string[]>([]);
  const lastCount = useRef(1);
  const timers = useRef<number[]>([]);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      const saved: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(saved)) {
        setTicked(recheckItems.map((i) => i.id).filter((id) => saved.includes(id)));
      }
    } catch {
      // Nothing saved, or storage is blocked. The tool still works.
    }
    setLoaded(true);
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      if (statusTimer.current) clearTimeout(statusTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(ticked.filter((id) => !leaving.includes(id))));
    } catch {
      // Storage is blocked. The list stays until the page is closed.
    }
  }, [ticked, leaving, loaded]);

  function later(fn: () => void) {
    if (reducedMotion()) {
      fn();
      return;
    }
    timers.current.push(window.setTimeout(fn, SLOW));
  }

  function say(message: string) {
    setStatus(message);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(''), 6000);
  }

  function setLeavingBoth(next: string[]) {
    leavingRef.current = next;
    setLeaving(next);
  }

  // Slide the given items out, then take them off the list.
  function slideOut(ids: string[]) {
    setLeavingBoth([...leavingRef.current, ...ids.filter((id) => !leavingRef.current.includes(id))]);
    later(() => {
      const gone = ids.filter((id) => leavingRef.current.includes(id));
      if (gone.length === 0) return;
      setTicked((current) => {
        const next = current.filter((id) => !gone.includes(id));
        if (next.length === 0) {
          setEmptyAnim('in');
          later(() => setEmptyAnim(''));
        }
        return next;
      });
      setLeavingBoth(leavingRef.current.filter((id) => !gone.includes(id)));
    });
  }

  const active = ticked.filter((id) => !leaving.includes(id));

  function toggle(item: RecheckItem) {
    if (active.includes(item.id)) {
      setJustAdded('');
      slideOut([item.id]);
      say(`${t.removed} ${item.name}`);
      return;
    }
    if (leaving.includes(item.id)) {
      // Ticked again while it was sliding out: keep it.
      setLeavingBoth(leavingRef.current.filter((id) => id !== item.id));
    } else {
      if (ticked.length === 0) {
        setEmptyAnim('out');
        later(() => setEmptyAnim(''));
      }
      setJustAdded(item.id);
      setTicked((current) => recheckItems.map((i) => i.id).filter((id) => id === item.id || current.includes(id)));
    }
    say(`${t.added} ${item.name}`);
  }

  function clearAll() {
    if (active.length === 0) return;
    setJustAdded('');
    slideOut(active);
    say(t.cleared);
  }

  // Prints only the list. The browser's print window also offers "Save as PDF".
  function printList() {
    const esc = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const lang = document.documentElement.lang || 'en';
    const date = new Date().toLocaleDateString(lang, {year: 'numeric', month: 'long', day: 'numeric'});
    const blocks = recheckItems
      .filter((i) => active.includes(i.id))
      .map(
        (i) =>
          `<h2>${esc(i.name)}</h2><table><tbody>` +
          `<tr><th scope="row">${esc(t.recheck)}</th><td>${esc(i.recheck)}</td></tr>` +
          `<tr><th scope="row">${esc(t.how)}</th><td>${esc(i.how.map(howPlain).join(', '))}</td></tr>` +
          `<tr><th scope="row">${esc(t.where)}</th><td>${esc(whereText(i))}</td></tr>` +
          `<tr><th scope="row">${esc(t.by)}</th><td>${esc(i.by)}</td></tr>` +
          `</tbody></table>`,
      )
      .join('');
    const html = `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><title>${esc(
      t.listTitle,
    )}</title><style>
      @page { margin: 15mm; }
      body { font-family: Arial, Helvetica, sans-serif; color: #000; font-size: 11pt; margin: 0; }
      h1 { font-size: 16pt; margin: 0 0 2pt; padding-bottom: 4pt; border-bottom: 3pt solid #f2a900; }
      h2 { font-size: 12pt; margin: 12pt 0 3pt; }
      p { margin: 4pt 0 6pt; color: #333; font-size: 9pt; }
      table { width: 100%; border-collapse: collapse; break-inside: avoid; }
      th, td { border: 1px solid #555; padding: 4pt 6pt; text-align: left; vertical-align: top; }
      th { width: 22%; background: #eee; }
    </style></head><body><h1>${esc(t.listTitle)}</h1><p>${esc(date)}</p>${blocks}</body></html>`;

    const frame = document.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    frame.onload = () => {
      const win = frame.contentWindow;
      if (!win) return;
      win.onafterprint = () => frame.remove();
      win.focus();
      win.print();
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
  }

  const shown = recheckItems.filter((i) => ticked.includes(i.id));
  // While the last items slide out, keep showing the last number instead of 0.
  if (active.length > 0) lastCount.current = active.length;
  const shownCount = active.length || lastCount.current;

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={styles.interactive}>
        <fieldset className={styles.board}>
          <legend className={styles.boardTitle}>{t.board}</legend>
          <div className={styles.tiles}>
            {recheckItems.map((item) => {
              const on = active.includes(item.id);
              return (
                <label key={item.id} className={`${styles.tile} ${on ? styles.tileOn : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggle(item)} />
                  <span className={styles.box} aria-hidden="true">
                    {on && '✓'}
                  </span>
                  <span className={styles.tileText}>
                    <strong>{item.name}</strong>
                    <span>{item.desc}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>

        <section className={styles.list} aria-labelledby="recheck-list-title">
          <h3 id="recheck-list-title" className={styles.listTitle}>
            {t.listTitle}
          </h3>

          {ticked.length > 0 && (
            <div
              className={`${styles.reveal} ${
                emptyAnim === 'out' ? styles.revealIn : active.length === 0 ? styles.revealOut : ''
              }`}>
              <div>
                <p className={styles.count}>
                  <span className={styles.number}>{shownCount}</span>{' '}
                  {shownCount === 1 ? t.countOne : t.countMany}
                </p>
              </div>
            </div>
          )}

          {(ticked.length === 0 || emptyAnim === 'out') && (
            <div
              className={`${styles.reveal} ${
                emptyAnim === 'in' ? styles.revealIn : emptyAnim === 'out' ? styles.revealOut : ''
              }`}>
              <div>
                <p className={styles.empty}>{t.empty}</p>
              </div>
            </div>
          )}

          {shown.map((item) => (
            <div
              key={item.id}
              className={`${styles.reveal} ${
                leaving.includes(item.id) ? styles.revealOut : item.id === justAdded ? styles.revealIn : ''
              }`}>
              <div>
                <article className={`${styles.item} ${item.id === justAdded ? styles.itemNew : ''}`}>
                  <h4 className={styles.itemTitle}>{item.name}</h4>
                  <Details item={item} t={t} />
                </article>
              </div>
            </div>
          ))}

          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnMain}`}
              disabled={active.length === 0}
              onClick={printList}>
              <svg
                className={styles.btnIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false">
                <path d="M6 9V3h12v6" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <path d="M6 14h12v7H6z" />
              </svg>
              {t.print}
            </button>
            <button type="button" className={styles.btn} disabled={active.length === 0} onClick={clearAll}>
              {t.clear}
            </button>
          </div>
          <p className={styles.small}>{t.saved}</p>
        </section>
      </div>

      {/* Printed pages and the site PDF get all eight changes in full. */}
      <div className={styles.printOnly}>
        {recheckItems.map((item) => (
          <section key={item.id} className={styles.printItem}>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <Details item={item} t={t} plain />
          </section>
        ))}
      </div>
    </div>
  );
}
