import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {
  proofMethods,
  suitsLabels,
  whereLabels,
  type IconKey,
  type ProofMethod,
  type SuitsKey,
} from '@site/src/data/proofMethods';
import styles from './styles.module.css';

/**
 * "Pick your proof": nine ways to check WHMIS skills without a written test,
 * and a plan the safety officer can build and print.
 *
 * The methods come from src/data/proofMethods.ts.
 * The plan is kept in this browser only (localStorage key fg-proof-plan).
 * Usage in a page: <ProofToolbox />
 */

const STORE_KEY = 'fg-proof-plan';
const FILTERS: SuitsKey[] = ['lowLit', 'eal', 'shortTime', 'experienced'];

function useStrings() {
  return {
    filter_legend: translate({id: 'proof.filter.legendTool', message: "Show tools for"}),
    filter_all: translate({id: 'proof.filter.allTools', message: "All tools"}),
    kit_title: translate({id: 'proof.kit.titleToolbox', message: "WHMIS toolbox"}),
    kit_inPlan: translate({id: 'proof.kit.inPlan', message: "In my plan"}),
    card_what: translate({id: 'proof.card.what', message: "What it is"}),
    card_where: translate({id: 'proof.card.where', message: "Where it happens"}),
    card_suits: translate({id: 'proof.card.suits', message: "Who it suits"}),
    card_how: translate({id: 'proof.card.how', message: "How to run it"}),
    card_score: translate({id: 'proof.card.score', message: "Score it, with the corrective action"}),
    card_toHow: translate({id: 'proof.card.toHow', message: "How to run and score it"}),
    card_toWhat: translate({id: 'proof.card.toWhat', message: "Back to what it is"}),
    card_add: translate({id: 'proof.card.add', message: "Add to my plan"}),
    card_remove: translate({id: 'proof.card.remove', message: "Remove from my plan"}),
    card_pick: translate({id: 'proof.card.pickTool', message: "Choose a tool in the toolbox to see how to run and score it."}),
    score_meets: translate({id: 'proof.score.meets', message: "Meets"}),
    score_coach: translate({id: 'proof.score.coach', message: "Coach"}),
    score_retrain: translate({id: 'proof.score.retrain', message: "Retrain"}),
    plan_title: translate({id: 'proof.plan.title', message: "My WHMIS assessment plan"}),
    plan_empty: translate({id: 'proof.plan.emptyPrint', message: "Nothing here yet. Choose \"Add to my plan\" on any card to build a plan you can print or save as a PDF."}),
    plan_method: translate({id: 'proof.plan.tool', message: "Tool"}),
    plan_print: translate({id: 'proof.plan.print', message: "Print my plan"}),
    plan_clear: translate({id: 'proof.plan.clear', message: "Clear my plan"}),
    plan_saved: translate({id: 'proof.plan.saved', message: "Your plan is kept in this browser only. Nothing is sent anywhere."}),
    plan_region: translate({id: 'proof.plan.region', message: "My WHMIS assessment plan, table"}),
    status_added: translate({id: 'proof.status.added', message: "Added to your plan:"}),
    status_removed: translate({id: 'proof.status.removed', message: "Removed from your plan:"}),
    status_cleared: translate({id: 'proof.status.cleared', message: "Plan cleared."}),
    text_show: translate({id: 'proof.text.showTool', message: "Read tool as text"}),
    text_hide: translate({id: 'proof.text.hide', message: "Hide the text"}),
  };
}

const ICONS: Record<IconKey, ReactNode> = {
  magnifier: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
    </>
  ),
  binder: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M9 3v18M12.5 8h3.5M12.5 12h3.5" />
    </>
  ),
  gloves: (
    <>
      <path d="M8 21v-6l-3-3.5V7a1.5 1.5 0 013 0V4.5a1.5 1.5 0 013 0V4a1.5 1.5 0 013 0v1a1.5 1.5 0 013 0v8.5L16 15v6z" />
      <path d="M8 17.5h8" />
    </>
  ),
  flashlight: (
    <>
      <path d="M8 3h8l-1.5 6h-5z" />
      <rect x="9.5" y="9" width="5" height="12" rx="1" />
      <path d="M12 12.5v2.5" />
    </>
  ),
  radio: (
    <>
      <rect x="7" y="8" width="10" height="13" rx="1.5" />
      <path d="M10 8V3M10 12h4M10 15h4M10 18h4" />
    </>
  ),
  speech: (
    <>
      <path d="M3 5h11v7H8l-3 3v-3H3z" />
      <path d="M17 9h4v7h-2v3l-3-3h-5v-1" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <circle cx="12" cy="11" r="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="17" rx="1.5" />
      <path d="M9 4.5V3h6v1.5M8.5 13l2.5 2.5 4.5-5" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20l1-4.5L16.5 4a1.8 1.8 0 012.5 0l1 1a1.8 1.8 0 010 2.5L8.5 19z" />
      <path d="M14.5 6l3.5 3.5" />
    </>
  ),
};

function Icon({name}: {name: IconKey}): ReactNode {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      {ICONS[name]}
    </svg>
  );
}

function whereText(m: ProofMethod): string {
  return m.where.map((w) => whereLabels[w]).join(', ');
}

function suitsText(m: ProofMethod): string {
  return m.suits.map((s) => suitsLabels[s]).join(', ');
}

/** Every method written out in full. Used for "Read as text" and for print. */
function Cell({children}: {children: ReactNode}): ReactNode {
  return (
    <div className={styles.cell}>
      <div>{children}</div>
    </div>
  );
}

// One method as plain text, shown inside the card.
function MethodText({m, t}: {m: ProofMethod; t: ReturnType<typeof useStrings>}): ReactNode {
  return (
    <div className={styles.methodText}>
      <p>{m.what}</p>
      <p>
        <strong>{t.card_where}:</strong> {whereText(m)}
        <br />
        <strong>{t.card_suits}:</strong> {suitsText(m)}
      </p>
      <p>
        <strong>{t.card_how}</strong>
      </p>
      <ol>
        {m.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>
        <strong>{t.card_score}</strong>
      </p>
      <ul>
        <li>
          <strong>{t.score_meets}:</strong> {m.meets}
        </li>
        <li>
          <strong>{t.score_coach}:</strong> {m.coach}
        </li>
        <li>
          <strong>{t.score_retrain}:</strong> {m.retrain}
        </li>
      </ul>
    </div>
  );
}

function AllMethods({t}: {t: ReturnType<typeof useStrings>}): ReactNode {
  return (
    <div className={styles.allMethods}>
      {proofMethods.map((m) => (
        <table key={m.id} className={styles.methodTable}>
          <caption>{m.name}</caption>
          <tbody>
            <tr>
              <th scope="row">{t.card_what}</th>
              <td>{m.what}</td>
            </tr>
            <tr>
              <th scope="row">{t.card_where}</th>
              <td>{whereText(m)}</td>
            </tr>
            <tr>
              <th scope="row">{t.card_suits}</th>
              <td>{suitsText(m)}</td>
            </tr>
            <tr className={styles.rowHow}>
              <th scope="row">{t.card_how}</th>
              <td>
                <ol>
                  {m.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </td>
            </tr>
            <tr className={styles.rowMeets}>
              <th scope="row">{t.score_meets}</th>
              <td>{m.meets}</td>
            </tr>
            <tr className={styles.rowCoach}>
              <th scope="row">{t.score_coach}</th>
              <td>{m.coach}</td>
            </tr>
            <tr className={styles.rowRetrain}>
              <th scope="row">{t.score_retrain}</th>
              <td>{m.retrain}</td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
}

export default function ProofToolbox(): ReactNode {
  const t = useStrings();
  const [filter, setFilter] = useState<SuitsKey | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(proofMethods[0].id);
  const [side, setSide] = useState<'what' | 'how'>('what');
  const [plan, setPlan] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState('');
  const [justAdded, setJustAdded] = useState('');
  const [leaving, setLeaving] = useState('');
  const [wrapAnim, setWrapAnim] = useState<'' | 'in' | 'out'>('');
  const [textState, setTextState] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const timers = useRef<number[]>([]);

  // Slow transitions. With reduced motion on, everything happens at once.
  const SLOW = 700;
  function later(fn: () => void) {
    const still =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      fn();
      return;
    }
    timers.current.push(window.setTimeout(fn, SLOW));
  }

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Read the saved plan once, in the browser only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        const ids = JSON.parse(raw);
        if (Array.isArray(ids)) {
          setPlan(ids.filter((id) => proofMethods.some((m) => m.id === id)));
        }
      }
    } catch {
      // No storage, or it is blocked. The plan still works for this visit.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(plan));
    } catch {
      // Ignore. See above.
    }
  }, [plan, loaded]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function say(message: string) {
    setStatus(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 6000);
  }

  const selected = proofMethods.find((m) => m.id === selectedId) ?? proofMethods[0];
  const inPlan = plan.includes(selected.id) && selected.id !== leaving && wrapAnim !== 'out';
  const planMethods = proofMethods.filter((m) => plan.includes(m.id));

  function choose(id: string) {
    setSelectedId(id);
    setSide('what');
  }

  function togglePlan(m: ProofMethod) {
    if (leaving || wrapAnim === 'out') return;
    if (plan.includes(m.id)) {
      setJustAdded('');
      if (plan.length === 1) {
        // Last one: close the whole table
        setWrapAnim('out');
        later(() => {
          setPlan([]);
          setWrapAnim('');
        });
      } else {
        setLeaving(m.id);
        later(() => {
          setPlan((current) => current.filter((id) => id !== m.id));
          setLeaving('');
        });
      }
      say(`${t.status_removed} ${m.name}`);
    } else {
      if (plan.length === 0) {
        setWrapAnim('in');
        later(() => setWrapAnim(''));
        setJustAdded('');
      } else {
        setJustAdded(m.id);
      }
      setPlan([...plan, m.id]);
      say(`${t.status_added} ${m.name}`);
    }
  }

  function toggleText() {
    if (textState === 'closed') {
      setTextState('opening');
      later(() => setTextState('open'));
    } else if (textState === 'open') {
      setTextState('closing');
      later(() => setTextState('closed'));
    }
  }

  // Prints only the plan. The browser's print window also offers "Save as PDF".
  function printPlan() {
    const esc = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const lang = document.documentElement.lang || 'en';
    const date = new Date().toLocaleDateString(lang, {year: 'numeric', month: 'long', day: 'numeric'});
    const head = [t.plan_method, t.card_where, t.score_meets, t.score_coach, t.score_retrain]
      .map((h) => `<th scope="col">${esc(h)}</th>`)
      .join('');
    const body = planMethods
      .map(
        (m) =>
          `<tr><th scope="row">${esc(m.name)}</th><td>${esc(whereText(m))}</td><td>${esc(m.meets)}</td><td>${esc(
            m.coach,
          )}</td><td>${esc(m.retrain)}</td></tr>`,
      )
      .join('');
    const html = `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><title>${esc(
      t.plan_title,
    )}</title><style>
      @page { margin: 15mm; }
      body { font-family: Arial, Helvetica, sans-serif; color: #000; font-size: 11pt; margin: 0; }
      h1 { font-size: 16pt; margin: 0 0 2pt; padding-bottom: 4pt; border-bottom: 3pt solid #f2a900; }
      p { margin: 4pt 0 10pt; color: #333; font-size: 9pt; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #555; padding: 5pt 6pt; text-align: left; vertical-align: top; }
      thead th { background: #eee; }
      tr { break-inside: avoid; }
    </style></head><body><h1>${esc(t.plan_title)}</h1><p>${esc(date)}</p><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`;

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

  function clearPlan() {
    if (leaving || wrapAnim === 'out') return;
    setJustAdded('');
    setWrapAnim('out');
    later(() => {
      setPlan([]);
      setWrapAnim('');
    });
    say(t.status_cleared);
  }

  function flip(next: 'what' | 'how') {
    setSide(next);
    // Keep keyboard users on the card after its content changes.
    requestAnimationFrame(() => cardRef.current?.focus());
  }

  const planButton = (
    <button
      type="button"
      className={`${styles.btn} ${inPlan ? styles.btnOn : ''}`}
      aria-pressed={inPlan}
      onClick={() => togglePlan(selected)}>
      {inPlan ? t.card_remove : t.card_add}
    </button>
  );

  const textOpen = textState === 'opening' || textState === 'open';
  const textButton = (
    <button
      type="button"
      className={styles.btn}
      aria-expanded={textOpen}
      aria-controls="proof-method-text"
      onClick={toggleText}>
      {textOpen ? t.text_hide : t.text_show}
    </button>
  );

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={styles.interactive}>
        <div className={styles.filters} role="group" aria-label={t.filter_legend}>
          <button
            type="button"
            className={styles.pill}
            data-label={t.filter_all}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}>
            {t.filter_all}
          </button>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={styles.pill}
              data-label={suitsLabels[f]}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}>
              {suitsLabels[f]}
            </button>
          ))}
        </div>

        <div className={styles.columns}>
          <div className={styles.kit}>
            <div className={styles.handle} aria-hidden="true" />
            <p className={styles.kitTitle} id="proof-kit-title" role="heading" aria-level={2}>
              {t.kit_title}
            </p>
            <div className={styles.grid} role="group" aria-labelledby="proof-kit-title">
              {proofMethods.map((m) => {
                const match = filter === 'all' || m.suits.includes(filter);
                const added = plan.includes(m.id) && m.id !== leaving && wrapAnim !== 'out';
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`${styles.tool} ${match ? '' : styles.dim}`}
                    aria-pressed={m.id === selected.id}
                    onClick={() => choose(m.id)}>
                    <Icon name={m.icon} />
                    <span className={styles.toolName}>{m.name}</span>
                    {added && (
                      <span className={styles.badge}>
                        <span aria-hidden="true">✓</span>
                        <span className={styles.srOnly}>{t.kit_inPlan}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={styles.card}
            ref={cardRef}
            tabIndex={-1}
            aria-live="polite"
            data-side={side}>
            {side === 'how' && <p className={styles.eyebrow}>{t.card_how}</p>}
            <h3 className={styles.cardTitle}>{selected.name}</h3>

            {side === 'what' ? (
              <div key={`${selected.id}-what`} className={styles.face}>
                <p>{selected.what}</p>
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={`${styles.btn} ${styles.btnMain}`}
                    onClick={() => flip('how')}>
                    {t.card_toHow}
                  </button>
                  {planButton}
                  {textButton}
                </div>
              </div>
            ) : (
              <div key={`${selected.id}-how`} className={styles.face}>
                <ol className={styles.steps}>
                  {selected.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className={styles.scoreTitle}>{t.card_score}</p>
                <dl className={styles.scores}>
                  <div className={styles.meets}>
                    <dt>{t.score_meets}</dt>
                    <dd>{selected.meets}</dd>
                  </div>
                  <div className={styles.coach}>
                    <dt>{t.score_coach}</dt>
                    <dd>{selected.coach}</dd>
                  </div>
                  <div className={styles.retrain}>
                    <dt>{t.score_retrain}</dt>
                    <dd>{selected.retrain}</dd>
                  </div>
                </dl>
                <div className={styles.actions}>
                  <button type="button" className={styles.btn} onClick={() => flip('what')}>
                    {t.card_toWhat}
                  </button>
                  {planButton}
                  {textButton}
                </div>
              </div>
            )}

            <div
              id="proof-method-text"
              className={`${styles.reveal} ${
                textState === 'opening' ? styles.revealIn : textState === 'closing' ? styles.revealOut : ''
              }`}
              hidden={textState === 'closed'}>
              <div>
                <MethodText m={selected} t={t} />
              </div>
            </div>
          </div>
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>

        <section className={styles.plan} aria-labelledby="proof-plan-title">
          <h3 id="proof-plan-title" className={styles.planTitle}>
            {t.plan_title}
          </h3>
          {(planMethods.length === 0 || wrapAnim !== '') && (
            <div
              className={`${styles.reveal} ${
                wrapAnim === 'out' ? styles.revealIn : wrapAnim === 'in' ? styles.revealOut : ''
              }`}>
              <div>
                <p className={styles.empty}>{t.plan_empty}</p>
              </div>
            </div>
          )}
          {planMethods.length > 0 && (
            <div
              className={`${styles.reveal} ${
                wrapAnim === 'in' ? styles.revealIn : wrapAnim === 'out' ? styles.revealOut : ''
              }`}>
              <div>
              <div className={styles.scroll} tabIndex={0} role="region" aria-label={t.plan_region}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">{t.plan_method}</th>
                      <th scope="col">{t.card_where}</th>
                      <th scope="col">{t.score_meets}</th>
                      <th scope="col">{t.score_coach}</th>
                      <th scope="col">{t.score_retrain}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planMethods.map((m) => (
                      <tr
                        key={m.id}
                        className={
                          m.id === leaving ? styles.rowOut : m.id === justAdded ? styles.rowNew : undefined
                        }>
                        <th scope="row">
                          <Cell>{m.name}</Cell>
                        </th>
                        <td>
                          <Cell>{whereText(m)}</Cell>
                        </td>
                        <td>
                          <Cell>{m.meets}</Cell>
                        </td>
                        <td>
                          <Cell>{m.coach}</Cell>
                        </td>
                        <td>
                          <Cell>{m.retrain}</Cell>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={styles.actions}>
                <button type="button" className={`${styles.btn} ${styles.btnMain}`} onClick={printPlan}>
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
                  {t.plan_print}
                </button>
                <button type="button" className={styles.btn} onClick={clearPlan}>
                  {t.plan_clear}
                </button>
              </div>
              <p className={styles.small}>{t.plan_saved}</p>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* On paper and in the PDF, the nine methods are printed in full. */}
      <div className={styles.printOnly}>
        <AllMethods t={t} />
      </div>
    </div>
  );
}
