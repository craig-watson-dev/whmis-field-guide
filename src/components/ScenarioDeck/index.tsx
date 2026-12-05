import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms} from '@site/src/data/pictograms';
import {whereLabels, type WhereKey} from '@site/src/data/proofMethods';
import {
  pictoKeys,
  scenarioCards,
  whereKeys,
  type PictoKey,
  type ScenarioCard,
} from '@site/src/data/scenarioCards';
import styles from './styles.module.css';

/**
 * Scenario deck: cards to read aloud at a toolbox talk. Each card flips to
 * the safe response. The safety officer can add cards about their own site.
 * Usage in a page: <ScenarioDeck />
 *
 * The cards are in src/data/scenarioCards.ts.
 * Cards the visitor writes are kept in this browser only (localStorage).
 */

const STORE_KEY = 'fg-scenario-cards';
const SLOW = 700;

function useStrings() {
  return {
    region: translate({id: 'deck.region', message: "Scenario cards. Use the left and right arrow keys to move between cards."}),
    prev: translate({id: 'deck.prev', message: "Previous card"}),
    next: translate({id: 'deck.next', message: "Next card"}),
    random: translate({id: 'deck.random', message: "Pull a random card"}),
    readIt: translate({id: 'deck.readIt', message: "Read it aloud to the crew."}),
    flip: translate({id: 'deck.flip', message: "Flip for the safe response"}),
    back: translate({id: 'deck.back', message: "Back to the scenario"}),
    scenario: translate({id: 'deck.scenario', message: "Scenario"}),
    safe: translate({id: 'deck.safe', message: "Safe response"}),
    debrief: translate({id: 'deck.debrief', message: "Debrief:"}),
    where: translate({id: 'deck.where', message: "Use it at:"}),
    read: translate({id: 'deck.read', message: "Read aloud"}),
    stop: translate({id: 'deck.stop', message: "Stop reading"}),
    yours: translate({id: 'deck.yours', message: "Your card"}),
    del: translate({id: 'deck.delete', message: "Delete card"}),
    delAsk: translate({id: 'deck.deleteAsk', message: "Delete this card?"}),
    delYes: translate({id: 'deck.deleteYes', message: "Yes, delete it"}),
    delNo: translate({id: 'deck.deleteNo', message: "Keep it"}),
    deleted: translate({id: 'deck.deleted', message: "Card deleted."}),
    added: translate({id: 'deck.added', message: "Card added to the deck:"}),
    unknown: translate({id: 'deck.unknown', message: "No label or unknown product"}),
    make: translate({id: 'deck.make', message: "Make your own card"}),
    makeHide: translate({id: 'deck.makeHide', message: "Hide the form"}),
    formIntro: translate({id: 'deck.form.intro', message: "Write a scenario about a product or an area on your own site. Your cards are kept in this browser only. Nothing is sent anywhere."}),
    fTitle: translate({id: 'deck.form.title', message: "Card title"}),
    fScenario: translate({id: 'deck.form.scenario', message: "Scenario"}),
    fSteps: translate({id: 'deck.form.steps', message: "Safe response (one step per line)"}),
    fDebrief: translate({id: 'deck.form.debrief', message: "Debrief question (optional)"}),
    fPictos: translate({id: 'deck.form.pictos', message: "Pictograms"}),
    fWhere: translate({id: 'deck.form.where', message: "Where to use it"}),
    submit: translate({id: 'deck.form.submit', message: "Add card to the deck"}),
    errTitle: translate({id: 'deck.form.errTitle', message: "Add a card title."}),
    errScenario: translate({id: 'deck.form.errScenario', message: "Write the scenario."}),
    errSteps: translate({id: 'deck.form.errSteps', message: "Add at least one step to the safe response."}),
  };
}

type Strings = ReturnType<typeof useStrings>;

function countLabel(n: number, total: number): string {
  return translate({id: 'deck.count', message: "Card {n} of {total}"}, {n, total});
}

function pictoName(key: PictoKey, t: Strings): string {
  if (key === 'unknown') return t.unknown;
  return pictograms.find((p) => p.id === key)?.name ?? key;
}

function whereText(card: ScenarioCard): string {
  return card.where.map((w) => whereLabels[w]).join(', ');
}

function Picto({name, base, t, small}: {name: PictoKey; base: string; t: Strings; small?: boolean}): ReactNode {
  const size = small ? 28 : 56;
  if (name === 'unknown') {
    return (
      <span className={`${styles.unknown} ${small ? styles.unknownSmall : ''}`} role="img" aria-label={t.unknown}>
        <span aria-hidden="true">?</span>
      </span>
    );
  }
  return (
    <img
      src={`${base}${name}.png`}
      alt={pictoName(name, t)}
      width={size}
      height={size}
      className={styles.picto}
    />
  );
}

// Only keep saved cards that have the shape we expect.
function cleanSaved(value: unknown): ScenarioCard[] {
  if (!Array.isArray(value)) return [];
  const out: ScenarioCard[] = [];
  value.forEach((c) => {
    if (!c || typeof c !== 'object') return;
    const {id, title, scenario, steps, debrief, pictos, where} = c as Record<string, unknown>;
    if (typeof id !== 'string' || typeof title !== 'string' || typeof scenario !== 'string') return;
    if (!Array.isArray(steps) || steps.length === 0) return;
    out.push({
      id,
      title,
      scenario,
      steps: steps.filter((s): s is string => typeof s === 'string'),
      debrief: typeof debrief === 'string' ? debrief : '',
      pictos: Array.isArray(pictos) ? pictoKeys.filter((k) => pictos.includes(k)) : [],
      where: Array.isArray(where) ? whereKeys.filter((k) => where.includes(k)) : [],
      custom: true,
    });
  });
  return out;
}

function reducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function ScenarioDeck(): ReactNode {
  const t = useStrings();
  const base = useBaseUrl('/img/pictograms/');

  const [custom, setCustom] = useState<ScenarioCard[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState('');
  const [status, setStatus] = useState('');
  const [confirmDelete, setConfirmDelete] = useState('');
  const [formState, setFormState] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [errors, setErrors] = useState<{title?: boolean; scenario?: boolean; steps?: boolean}>({});
  const [form, setForm] = useState({
    title: '',
    scenario: '',
    steps: '',
    debrief: '',
    pictos: [] as PictoKey[],
    where: [] as WhereKey[],
  });
  const [goToId, setGoToId] = useState('');

  const scroller = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timers = useRef<number[]>([]);
  const frame = useRef(0);
  // True while the deck is moving because a button was pressed, not because someone swiped.
  const moving = useRef(false);
  const movingTimer = useRef(0);

  const cards = [...scenarioCards, ...custom];
  const total = cards.length;

  // Load saved cards and check for read-aloud support, in the browser only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (raw) setCustom(cleanSaved(JSON.parse(raw)));
    } catch {
      // Nothing saved, or storage is blocked. The built-in cards still work.
    }
    setCanSpeak('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
    setLoaded(true);
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      if (statusTimer.current) clearTimeout(statusTimer.current);
      cancelAnimationFrame(frame.current);
      window.clearTimeout(movingTimer.current);
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // Nothing to stop.
      }
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        STORE_KEY,
        JSON.stringify(custom.map(({custom: _c, ...rest}) => rest)),
      );
    } catch {
      // Storage is blocked. The card stays until the page is closed.
    }
  }, [custom, loaded]);

  // After a card is added, bring it into view.
  useEffect(() => {
    if (!goToId) return;
    const i = cards.findIndex((c) => c.id === goToId);
    if (i >= 0) goTo(i);
    setGoToId('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goToId]);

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
    statusTimer.current = setTimeout(() => setStatus(''), 8000);
  }

  function stopSpeaking() {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Nothing to stop.
    }
    setSpeaking('');
  }

  function goTo(i: number) {
    const box = scroller.current;
    const card = cards[i] && cardRefs.current[cards[i].id];
    if (!box || !card) return;
    // Put the card in the middle where there is room. The browser stops at either end.
    const left = card.offsetLeft - (box.clientWidth - card.offsetWidth) / 2;
    holdIndex();
    box.scrollTo({left, behavior: reducedMotion() ? 'auto' : 'smooth'});
    setIndex(i);
  }

  // Keep the chosen card as "current" until the deck has stopped moving.
  function holdIndex() {
    moving.current = true;
    window.clearTimeout(movingTimer.current);
    movingTimer.current = window.setTimeout(() => {
      moving.current = false;
    }, 200);
  }

  // After a scroll or swipe: if the current card has left the view, move "current" to a card that is in view.
  function onScroll() {
    if (moving.current) {
      holdIndex();
      return;
    }
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = scroller.current;
      if (!box) return;
      const viewLeft = box.scrollLeft - 2;
      const viewRight = box.scrollLeft + box.clientWidth + 2;
      const middle = box.scrollLeft + box.clientWidth / 2;
      let best = -1;
      let bestGap = Infinity;
      let currentInView = false;
      cards.forEach((c, i) => {
        const el = cardRefs.current[c.id];
        if (!el) return;
        const inView = el.offsetLeft >= viewLeft && el.offsetLeft + el.offsetWidth <= viewRight;
        if (!inView) return;
        if (i === index) currentInView = true;
        const gap = Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      });
      if (!currentInView && best >= 0) setIndex(best);
    });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.target !== scroller.current) return;
    if (e.key === 'ArrowRight' && index < total - 1) {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      goTo(index - 1);
    }
  }

  function pullRandom() {
    if (total < 2) return;
    let i = index;
    while (i === index) i = Math.floor(Math.random() * total);
    stopSpeaking();
    goTo(i);
    say(`${countLabel(i + 1, total)}, ${cards[i].title}. ${t.readIt}`);
  }

  function flip(card: ScenarioCard) {
    stopSpeaking();
    setConfirmDelete('');
    setFlipped((f) => ({...f, [card.id]: !f[card.id]}));
    // Keep keyboard users on the card after its content changes.
    requestAnimationFrame(() => cardRefs.current[card.id]?.focus({preventScroll: true}));
  }

  function readAloud(card: ScenarioCard) {
    if (speaking === card.id) {
      stopSpeaking();
      return;
    }
    const text = flipped[card.id]
      ? [
          `${card.title}. ${t.safe}.`,
          ...card.steps.map((s, i) => `${i + 1}. ${s}`),
          card.debrief ? `${t.debrief} ${card.debrief}` : '',
        ].join(' ')
      : `${card.title}. ${card.scenario}`;
    try {
      window.speechSynthesis.cancel();
      const speech = new window.SpeechSynthesisUtterance(text);
      speech.lang = (document.documentElement.lang || 'en').startsWith('fr') ? 'fr-CA' : 'en-CA';
      speech.rate = 0.95;
      speech.onend = () => setSpeaking('');
      speech.onerror = () => setSpeaking('');
      setSpeaking(card.id);
      window.speechSynthesis.speak(speech);
    } catch {
      setSpeaking('');
    }
  }

  function deleteCard(card: ScenarioCard) {
    stopSpeaking();
    const i = cards.findIndex((c) => c.id === card.id);
    setCustom((list) => list.filter((c) => c.id !== card.id));
    setConfirmDelete('');
    setIndex(Math.max(0, Math.min(i, total - 2)));
    say(t.deleted);
  }

  function toggleForm() {
    if (formState === 'closed') {
      setFormState('opening');
      later(() => setFormState('open'));
    } else if (formState === 'open') {
      setFormState('closing');
      later(() => setFormState('closed'));
    }
  }

  function toggleIn<T>(list: T[], item: T): T[] {
    return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const title = form.title.trim();
    const scenario = form.scenario.trim();
    const steps = form.steps
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const found = {title: !title, scenario: !scenario, steps: steps.length === 0};
    setErrors(found);
    if (found.title || found.scenario || found.steps) {
      const first = found.title ? 'deck-title' : found.scenario ? 'deck-scenario' : 'deck-steps';
      document.getElementById(first)?.focus();
      return;
    }
    const card: ScenarioCard = {
      id: `mine-${Date.now()}`,
      title,
      scenario,
      steps,
      debrief: form.debrief.trim(),
      pictos: pictoKeys.filter((k) => form.pictos.includes(k)),
      where: whereKeys.filter((k) => form.where.includes(k)),
      custom: true,
    };
    setCustom((list) => [...list, card]);
    setForm({title: '', scenario: '', steps: '', debrief: '', pictos: [], where: []});
    setErrors({});
    setGoToId(card.id);
    say(`${t.added} ${card.title}`);
    // Close the form so the new card, which sits under it, comes into view.
    setFormState('closing');
    later(() => setFormState('closed'));
  }

  const formOpen = formState === 'opening' || formState === 'open';

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={styles.interactive}>
        <div className={styles.bar}>
          <div className={styles.barLeft}>
            <button type="button" className={`${styles.btn} ${styles.btnMain}`} onClick={pullRandom}>
              {t.random}
            </button>
            <button
              type="button"
              className={styles.btn}
              aria-expanded={formOpen}
              aria-controls="deck-form"
              onClick={toggleForm}>
              {formOpen ? t.makeHide : t.make}
            </button>
          </div>
          <div className={styles.pager}>
            <button
              type="button"
              className={`${styles.btn} ${styles.arrow}`}
              aria-label={t.prev}
              title={t.prev}
              disabled={index === 0}
              onClick={() => goTo(index - 1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <span className={styles.srOnly}>{countLabel(index + 1, total)}</span>
            <div className={styles.dots}>
              {cards.map((card, i) => (
                <button
                  key={card.id}
                  type="button"
                  className={`${styles.dot} ${i === index ? styles.dotOn : ''}`}
                  aria-label={`${countLabel(i + 1, total)}: ${card.title}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className={`${styles.btn} ${styles.arrow}`}
              aria-label={t.next}
              title={t.next}
              disabled={index === total - 1}
              onClick={() => goTo(index + 1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>

        <div
          id="deck-form"
          className={`${styles.reveal} ${
            formState === 'opening' ? styles.revealIn : formState === 'closing' ? styles.revealOut : ''
          }`}
          hidden={formState === 'closed'}>
          <div>
            <form className={styles.form} onSubmit={submit} noValidate>
              <p className={styles.small}>{t.formIntro}</p>

              <label className={styles.field} htmlFor="deck-title">
                {t.fTitle}
                <input
                  id="deck-title"
                  type="text"
                  maxLength={80}
                  value={form.title}
                  aria-invalid={!!errors.title}
                  aria-describedby={errors.title ? 'deck-title-err' : undefined}
                  onChange={(e) => {
                    setForm({...form, title: e.target.value});
                    if (errors.title) setErrors({...errors, title: false});
                  }}
                />
                {errors.title && (
                  <span id="deck-title-err" className={styles.error}>
                    {t.errTitle}
                  </span>
                )}
              </label>

              <label className={styles.field} htmlFor="deck-scenario">
                {t.fScenario}
                <textarea
                  id="deck-scenario"
                  rows={3}
                  maxLength={400}
                  value={form.scenario}
                  aria-invalid={!!errors.scenario}
                  aria-describedby={errors.scenario ? 'deck-scenario-err' : undefined}
                  onChange={(e) => {
                    setForm({...form, scenario: e.target.value});
                    if (errors.scenario) setErrors({...errors, scenario: false});
                  }}
                />
                {errors.scenario && (
                  <span id="deck-scenario-err" className={styles.error}>
                    {t.errScenario}
                  </span>
                )}
              </label>

              <label className={styles.field} htmlFor="deck-steps">
                {t.fSteps}
                <textarea
                  id="deck-steps"
                  rows={4}
                  maxLength={1200}
                  value={form.steps}
                  aria-invalid={!!errors.steps}
                  aria-describedby={errors.steps ? 'deck-steps-err' : undefined}
                  onChange={(e) => {
                    setForm({...form, steps: e.target.value});
                    if (errors.steps) setErrors({...errors, steps: false});
                  }}
                />
                {errors.steps && (
                  <span id="deck-steps-err" className={styles.error}>
                    {t.errSteps}
                  </span>
                )}
              </label>

              <label className={styles.field} htmlFor="deck-debrief">
                {t.fDebrief}
                <input
                  id="deck-debrief"
                  type="text"
                  maxLength={200}
                  value={form.debrief}
                  onChange={(e) => setForm({...form, debrief: e.target.value})}
                />
              </label>

              <fieldset className={styles.set}>
                <legend>{t.fPictos}</legend>
                {pictoKeys.map((k) => (
                  <label key={k} className={styles.check}>
                    <input
                      type="checkbox"
                      checked={form.pictos.includes(k)}
                      onChange={() => setForm({...form, pictos: toggleIn(form.pictos, k)})}
                    />
                    <span aria-hidden="true" className={styles.mini}>
                      {k === 'unknown' ? (
                        <span className={`${styles.unknown} ${styles.unknownSmall}`}>
                          <span>?</span>
                        </span>
                      ) : (
                        <img src={`${base}${k}.png`} alt="" width="28" height="28" />
                      )}
                    </span>
                    {pictoName(k, t)}
                  </label>
                ))}
              </fieldset>

              <fieldset className={styles.set}>
                <legend>{t.fWhere}</legend>
                {whereKeys.map((k) => (
                  <label key={k} className={styles.check}>
                    <input
                      type="checkbox"
                      checked={form.where.includes(k)}
                      onChange={() => setForm({...form, where: toggleIn(form.where, k)})}
                    />
                    {whereLabels[k]}
                  </label>
                ))}
              </fieldset>

              <button type="submit" className={`${styles.btn} ${styles.btnMain}`}>
                {t.submit}
              </button>
            </form>
          </div>
        </div>

        <div
          className={styles.scroller}
          ref={scroller}
          tabIndex={0}
          role="region"
          aria-label={t.region}
          onScroll={onScroll}
          onKeyDown={onKeyDown}>
          {cards.map((card, i) => {
            const isBack = !!flipped[card.id];
            return (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[card.id] = el;
                }}
                className={`${styles.card} ${i === index ? styles.current : ''}`}
                tabIndex={-1}
                aria-label={`${countLabel(i + 1, total)}: ${card.title}`}>
                <p className={styles.eyebrow}>
                  <span>{countLabel(i + 1, total)}</span>
                  {card.custom && <span className={styles.yours}>{t.yours}</span>}
                </p>

                {card.pictos.length > 0 && (
                  <p className={styles.pictos}>
                    {card.pictos.map((p) => (
                      <Picto key={p} name={p} base={base} t={t} />
                    ))}
                  </p>
                )}

                <h3 className={styles.title}>{card.title}</h3>

                {!isBack ? (
                  <div key="front" className={styles.face}>
                    <p className={styles.scenario}>{card.scenario}</p>
                    {card.where.length > 0 && (
                      <p className={styles.where}>
                        {t.where} {whereText(card)}
                      </p>
                    )}
                    <div className={styles.actions}>
                      <button type="button" className={`${styles.btn} ${styles.btnMain}`} onClick={() => flip(card)}>
                        {t.flip}
                      </button>
                      {canSpeak && (
                        <button
                          type="button"
                          className={styles.btn}
                          aria-pressed={speaking === card.id}
                          onClick={() => readAloud(card)}>
                          {speaking === card.id ? t.stop : t.read}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div key="back" className={styles.face}>
                    <p className={styles.sideLabel}>{t.safe}</p>
                    <ol className={styles.steps}>
                      {card.steps.map((s, n) => (
                        <li key={n}>{s}</li>
                      ))}
                    </ol>
                    {card.debrief && (
                      <p className={styles.debrief}>
                        <strong>{t.debrief}</strong> {card.debrief}
                      </p>
                    )}
                    <div className={styles.actions}>
                      <button type="button" className={styles.btn} onClick={() => flip(card)}>
                        {t.back}
                      </button>
                      {canSpeak && (
                        <button
                          type="button"
                          className={styles.btn}
                          aria-pressed={speaking === card.id}
                          onClick={() => readAloud(card)}>
                          {speaking === card.id ? t.stop : t.read}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {card.custom && (
                  <div className={styles.deleteRow}>
                    {confirmDelete === card.id ? (
                      <>
                        <span className={styles.ask}>{t.delAsk}</span>
                        <button type="button" className={styles.btn} onClick={() => deleteCard(card)}>
                          {t.delYes}
                        </button>
                        <button type="button" className={styles.btn} onClick={() => setConfirmDelete('')}>
                          {t.delNo}
                        </button>
                      </>
                    ) : (
                      <button type="button" className={styles.link} onClick={() => setConfirmDelete(card.id)}>
                        {t.del}
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>
      </div>

      {/* On paper each card is a fold card: cut it out, fold on the dotted line.
          The scenario is on the front and the safe response is on the back. */}
      <div className={styles.printOnly}>
        <p className={styles.printHow}>
          {translate({
            id: 'scenario.print.how',
            message:
              'Cut out each card and fold it on the dotted line. The scenario is on the front. The safe response is on the back.',
          })}
        </p>
        {cards.map((card, i) => (
          <section key={card.id} className={styles.printCard}>
            <div className={styles.printFront}>
              <h3>
                {i + 1}. {card.title}
              </h3>
              {card.pictos.length > 0 && (
                <p className={styles.pictos}>
                  {card.pictos.map((p) => (
                    <Picto key={p} name={p} base={base} t={t} small />
                  ))}
                </p>
              )}
              <p>{card.scenario}</p>
              {card.where.length > 0 && (
                <p className={styles.printWhere}>
                  <strong>{t.where}</strong> {whereText(card)}
                </p>
              )}
            </div>
            <div className={styles.printBack}>
              <p>
                <strong>{t.safe}</strong>
              </p>
              <ol>
                {card.steps.map((s, n) => (
                  <li key={n}>{s}</li>
                ))}
              </ol>
              {card.debrief && (
                <p>
                  <strong>{t.debrief}</strong> {card.debrief}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
