import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms} from '@site/src/data/pictograms';
import styles from './styles.module.css';

/**
 * One-page summary of a safety data sheet. The safety officer fills in a
 * short form and gets a plain-language page to print for the crew.
 * Usage in a page: <SdsSummary />
 *
 * Idea by Craig Watson. One summary at a time. The draft is kept in this
 * browser only (localStorage).
 */

const STORE_KEY = 'fg-sds-summary';
const SLOW = 700;

type Form = {
  product: string;
  task: string;
  pictos: string[];
  hazards: string;
  controls: string;
  firstAid: string;
  spills: string;
  where: string;
};

const EMPTY: Form = {
  product: '',
  task: '',
  pictos: [],
  hazards: '',
  controls: '',
  firstAid: '',
  spills: '',
  where: '',
};

function useStrings() {
  return {
    make: translate({id: 'sdsSummary.make', message: "Make a one-page summary"}),
    hide: translate({id: 'sdsSummary.hide', message: "Hide the form"}),
    intro: translate({id: 'sdsSummary.intro', message: "Fill this in with the product's safety data sheet beside you. Each field shows the section to look in. Your summary is kept in this browser only. Nothing is sent anywhere."}),
    product: translate({id: 'sdsSummary.product', message: "Product name"}),
    task: translate({id: 'sdsSummary.task', message: "Job or task it is used for"}),
    pictos: translate({id: 'sdsSummary.pictos', message: "Pictograms on the label"}),
    hazards: translate({id: 'sdsSummary.hazards', message: "Main hazards"}),
    controls: translate({id: 'sdsSummary.controls', message: "Controls, such as PPE"}),
    firstAid: translate({id: 'sdsSummary.firstAid', message: "First-aid steps"}),
    spills: translate({id: 'sdsSummary.spills', message: "If it spills"}),
    where: translate({id: 'sdsSummary.where', message: "Where the SDS is kept on site"}),
    perLine: translate({id: 'sdsSummary.perLine', message: "One per line, in plain words"}),
    optional: translate({id: 'sdsSummary.optional', message: "optional"}),
    build: translate({id: 'sdsSummary.build', message: "Build my summary"}),
    errProduct: translate({id: 'sdsSummary.errProduct', message: "Add the product name."}),
    errHazards: translate({id: 'sdsSummary.errHazards', message: "Add at least one hazard."}),
    errControls: translate({id: 'sdsSummary.errControls', message: "Add at least one control, such as the PPE."}),
    errFirstAid: translate({id: 'sdsSummary.errFirstAid', message: "Add at least one first-aid step."}),
    title: translate({id: 'sdsSummary.title', message: "Safety data sheet summary"}),
    usedFor: translate({id: 'sdsSummary.usedFor', message: "Used for:"}),
    notice: translate({id: 'sdsSummary.notice', message: "This summary does not replace the safety data sheet."}),
    print: translate({id: 'sdsSummary.print', message: "Print my summary"}),
    edit: translate({id: 'sdsSummary.edit', message: "Edit"}),
    clear: translate({id: 'sdsSummary.clear', message: "Clear and start again"}),
    built: translate({id: 'sdsSummary.status.built', message: "Summary ready:"}),
    cleared: translate({id: 'sdsSummary.status.cleared', message: "Summary cleared."}),
  };
}

function section(n: number): string {
  return translate({id: 'sdsSummary.section', message: "Section {n}"}, {n});
}

function lines(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function reducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Only keep a saved draft that has the shape we expect.
function cleanSaved(value: unknown): {form: Form; built: boolean} | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as {form?: Record<string, unknown>; built?: unknown};
  if (!v.form || typeof v.form !== 'object') return null;
  const text = (key: string) => (typeof v.form![key] === 'string' ? (v.form![key] as string) : '');
  const ids = pictograms.map((p) => p.id);
  return {
    form: {
      product: text('product'),
      task: text('task'),
      pictos: Array.isArray(v.form.pictos) ? ids.filter((id) => (v.form!.pictos as unknown[]).includes(id)) : [],
      hazards: text('hazards'),
      controls: text('controls'),
      firstAid: text('firstAid'),
      spills: text('spills'),
      where: text('where'),
    },
    built: v.built === true,
  };
}

export default function SdsSummary(): ReactNode {
  const t = useStrings();
  const base = useBaseUrl('/img/pictograms/');

  const [form, setForm] = useState<Form>(EMPTY);
  const [built, setBuilt] = useState(false);
  const [formState, setFormState] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [sheetAnim, setSheetAnim] = useState<'' | 'in' | 'out'>('');
  const [errors, setErrors] = useState<Partial<Record<'product' | 'hazards' | 'controls' | 'firstAid', boolean>>>({});
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState('');
  const [focusSheet, setFocusSheet] = useState(false);

  const sheet = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      const saved = raw ? cleanSaved(JSON.parse(raw)) : null;
      if (saved) {
        setForm(saved.form);
        setBuilt(saved.built && !!saved.form.product.trim());
      }
    } catch {
      // Nothing saved, or storage is blocked. The form still works.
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
      window.localStorage.setItem(STORE_KEY, JSON.stringify({form, built}));
    } catch {
      // Storage is blocked. The draft stays until the page is closed.
    }
  }, [form, built, loaded]);

  // Move to the finished summary once the form has closed.
  useEffect(() => {
    if (focusSheet && built && formState === 'closed') {
      sheet.current?.focus();
      setFocusSheet(false);
    }
  }, [focusSheet, built, formState]);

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

  function openForm() {
    setFormState('opening');
    later(() => setFormState('open'));
  }

  function closeForm() {
    setFormState('closing');
    later(() => setFormState('closed'));
  }

  function toggleForm() {
    if (formState === 'closed') openForm();
    else if (formState === 'open') closeForm();
  }

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({...f, [key]: value}));
    if (key in errors) setErrors((e) => ({...e, [key]: false}));
  }

  function togglePicto(id: string) {
    setForm((f) => ({
      ...f,
      pictos: f.pictos.includes(id) ? f.pictos.filter((p) => p !== id) : [...f.pictos, id],
    }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = {
      product: !form.product.trim(),
      hazards: lines(form.hazards).length === 0,
      controls: lines(form.controls).length === 0,
      firstAid: lines(form.firstAid).length === 0,
    };
    setErrors(found);
    const first = (['product', 'hazards', 'controls', 'firstAid'] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(`sum-${first}`)?.focus();
      return;
    }
    if (!built) {
      setSheetAnim('in');
      later(() => setSheetAnim(''));
    }
    setBuilt(true);
    closeForm();
    say(`${t.built} ${form.product.trim()}`);
    setFocusSheet(true);
  }

  function clearAll() {
    setSheetAnim('out');
    later(() => {
      setBuilt(false);
      setForm(EMPTY);
      setErrors({});
      setSheetAnim('');
    });
    say(t.cleared);
  }

  const chosen = pictograms.filter((p) => form.pictos.includes(p.id));
  const blocks: {label: string; n: number; items: string[]}[] = [
    {label: t.hazards, n: 2, items: lines(form.hazards)},
    {label: t.controls, n: 8, items: lines(form.controls)},
    {label: t.firstAid, n: 4, items: lines(form.firstAid)},
    {label: t.spills, n: 6, items: lines(form.spills)},
  ].filter((b) => b.items.length > 0);

  // Prints only the summary. The browser's print window also offers "Save as PDF".
  function printSummary() {
    const esc = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const lang = document.documentElement.lang || 'en';
    const date = new Date().toLocaleDateString(lang, {year: 'numeric', month: 'long', day: 'numeric'});
    const imgs = chosen
      .map((p) => `<img src="${esc(new URL(`${base}${p.id}.png`, window.location.href).href)}" alt="${esc(p.name)}">`)
      .join('');
    const body = blocks
      .map(
        (b) =>
          `<section><h2>${esc(b.label)} <span>${esc(section(b.n))}</span></h2><ul>${b.items
            .map((i) => `<li>${esc(i)}</li>`)
            .join('')}</ul></section>`,
      )
      .join('');
    const html = `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><title>${esc(
      `${t.title}: ${form.product.trim()}`,
    )}</title><style>
      @page { margin: 15mm; }
      body { font-family: Arial, Helvetica, sans-serif; color: #000; font-size: 13pt; line-height: 1.4; margin: 0; }
      .kicker { margin: 0; font-size: 10pt; letter-spacing: 0.06em; text-transform: uppercase; color: #333; }
      h1 { font-size: 24pt; margin: 2pt 0 4pt; padding-bottom: 6pt; border-bottom: 4pt solid #f2a900; }
      .task { margin: 6pt 0; }
      .pictos { margin: 8pt 0; }
      .pictos img { width: 22mm; height: 22mm; margin-right: 4mm; }
      section { margin: 10pt 0; padding: 6pt 10pt; border: 1.5pt solid #000; border-left-width: 6pt; break-inside: avoid; }
      h2 { font-size: 14pt; margin: 0 0 4pt; }
      h2 span { font-size: 9pt; font-weight: normal; color: #333; margin-left: 6pt; }
      ul { margin: 0; padding-left: 16pt; }
      li { margin-bottom: 3pt; }
      .where { margin: 10pt 0; font-weight: bold; }
      .foot { margin-top: 14pt; padding-top: 6pt; border-top: 1pt solid #555; font-size: 9pt; color: #333; }
    </style></head><body>
      <p class="kicker">${esc(t.title)}</p>
      <h1>${esc(form.product.trim())}</h1>
      ${form.task.trim() ? `<p class="task"><strong>${esc(t.usedFor)}</strong> ${esc(form.task.trim())}</p>` : ''}
      ${imgs ? `<p class="pictos">${imgs}</p>` : ''}
      ${body}
      ${form.where.trim() ? `<p class="where">${esc(t.where)}: ${esc(form.where.trim())}</p>` : ''}
      <p class="foot">${esc(t.notice)} ${esc(date)}</p>
    </body></html>`;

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

  const formOpen = formState === 'opening' || formState === 'open';

  function area(key: 'hazards' | 'controls' | 'firstAid' | 'spills', label: string, n: number, error?: string) {
    const bad = key !== 'spills' && !!errors[key];
    return (
      <label className={styles.field} htmlFor={`sum-${key}`}>
        <span className={styles.labelRow}>
          {label}
          {key === 'spills' && <span className={styles.opt}> ({t.optional})</span>}
          <span className={styles.tag}>{section(n)}</span>
        </span>
        <span className={styles.hint} id={`sum-${key}-hint`}>
          {t.perLine}
        </span>
        <textarea
          id={`sum-${key}`}
          rows={3}
          maxLength={800}
          value={form[key]}
          aria-invalid={bad}
          aria-describedby={bad ? `sum-${key}-hint sum-${key}-err` : `sum-${key}-hint`}
          onChange={(e) => set(key, e.target.value)}
        />
        {bad && (
          <span id={`sum-${key}-err`} className={styles.error}>
            {error}
          </span>
        )}
      </label>
    );
  }

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={styles.interactive}>
        <button
          type="button"
          className={`${styles.btn} ${formOpen || built ? '' : styles.btnMain}`}
          aria-expanded={formOpen}
          aria-controls="sum-form"
          onClick={toggleForm}>
          {formOpen ? t.hide : built ? t.edit : t.make}
        </button>

        <div
          id="sum-form"
          className={`${styles.reveal} ${
            formState === 'opening' ? styles.revealIn : formState === 'closing' ? styles.revealOut : ''
          }`}
          hidden={formState === 'closed'}>
          <div>
            <form className={styles.form} onSubmit={submit} noValidate>
              <p className={styles.small}>{t.intro}</p>

              <label className={styles.field} htmlFor="sum-product">
                <span className={styles.labelRow}>
                  {t.product}
                  <span className={styles.tag}>{section(1)}</span>
                </span>
                <input
                  id="sum-product"
                  type="text"
                  maxLength={100}
                  value={form.product}
                  aria-invalid={!!errors.product}
                  aria-describedby={errors.product ? 'sum-product-err' : undefined}
                  onChange={(e) => set('product', e.target.value)}
                />
                {errors.product && (
                  <span id="sum-product-err" className={styles.error}>
                    {t.errProduct}
                  </span>
                )}
              </label>

              <label className={styles.field} htmlFor="sum-task">
                <span className={styles.labelRow}>
                  {t.task}
                  <span className={styles.opt}> ({t.optional})</span>
                </span>
                <input
                  id="sum-task"
                  type="text"
                  maxLength={120}
                  value={form.task}
                  onChange={(e) => set('task', e.target.value)}
                />
              </label>

              <fieldset className={styles.set}>
                <legend>
                  {t.pictos}
                  <span className={styles.tag}>{section(2)}</span>
                </legend>
                {pictograms.map((p) => (
                  <label key={p.id} className={styles.check}>
                    <input type="checkbox" checked={form.pictos.includes(p.id)} onChange={() => togglePicto(p.id)} />
                    <img src={`${base}${p.id}.png`} alt="" width="28" height="28" />
                    {p.name}
                  </label>
                ))}
              </fieldset>

              {area('hazards', t.hazards, 2, t.errHazards)}
              {area('controls', t.controls, 8, t.errControls)}
              {area('firstAid', t.firstAid, 4, t.errFirstAid)}
              {area('spills', t.spills, 6)}

              <label className={styles.field} htmlFor="sum-where">
                <span className={styles.labelRow}>
                  {t.where}
                  <span className={styles.opt}> ({t.optional})</span>
                </span>
                <input
                  id="sum-where"
                  type="text"
                  maxLength={120}
                  value={form.where}
                  onChange={(e) => set('where', e.target.value)}
                />
              </label>

              <button type="submit" className={`${styles.btn} ${styles.btnMain}`}>
                {t.build}
              </button>
            </form>
          </div>
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>

        {built && (
          <div
            className={`${styles.reveal} ${
              sheetAnim === 'in' ? styles.revealIn : sheetAnim === 'out' ? styles.revealOut : ''
            }`}>
            <div>
              <article className={styles.sheet} ref={sheet} tabIndex={-1} aria-labelledby="sum-sheet-title">
                <p className={styles.kicker}>{t.title}</p>
                <h3 id="sum-sheet-title" className={styles.sheetTitle}>
                  {form.product.trim()}
                </h3>
                {form.task.trim() && (
                  <p className={styles.task}>
                    <strong>{t.usedFor}</strong> {form.task.trim()}
                  </p>
                )}
                {chosen.length > 0 && (
                  <p className={styles.pictos}>
                    {chosen.map((p) => (
                      <img key={p.id} src={`${base}${p.id}.png`} alt={p.name} width="64" height="64" />
                    ))}
                  </p>
                )}
                {blocks.map((b) => (
                  <section key={b.n} className={styles.block}>
                    <h4>
                      {b.label} <span className={styles.tag}>{section(b.n)}</span>
                    </h4>
                    <ul>
                      {b.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
                {form.where.trim() && (
                  <p className={styles.whereLine}>
                    <strong>{t.where}:</strong> {form.where.trim()}
                  </p>
                )}
                <p className={styles.notice}>{t.notice}</p>

                <div className={styles.actions}>
                  <button type="button" className={`${styles.btn} ${styles.btnMain}`} onClick={printSummary}>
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
                  <button type="button" className={styles.btn} onClick={clearAll}>
                    {t.clear}
                  </button>
                </div>
              </article>
            </div>
          </div>
        )}
      </div>

      {/* Printed pages and the site PDF get a blank copy to fill in by hand. */}
      <div className={styles.printOnly}>
        <p className={styles.kicker}>{t.title}</p>
        <p className={styles.blankLine}>
          <strong>{t.product}</strong> ({section(1)}):
        </p>
        <p className={styles.blankLine}>
          <strong>{t.task}</strong>:
        </p>
        <p className={styles.blankLine}>
          <strong>{t.pictos}</strong> ({section(2)}):
        </p>
        {[
          {label: t.hazards, n: 2},
          {label: t.controls, n: 8},
          {label: t.firstAid, n: 4},
          {label: t.spills, n: 6},
        ].map((b) => (
          <div key={b.n} className={styles.blankBox}>
            <strong>{b.label}</strong> ({section(b.n)})
          </div>
        ))}
        <p className={styles.blankLine}>
          <strong>{t.where}</strong>:
        </p>
        <p className={styles.notice}>{t.notice}</p>
      </div>
    </div>
  );
}
