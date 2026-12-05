import React, {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms} from '@site/src/data/pictograms';
import {
  firstGame,
  HAZARDS_PER_GAME,
  rightTitle,
  rightWhy,
  slots,
  type Game,
  type Spot,
} from '@site/src/data/seaCanSlots';
import styles from './styles.module.css';

/**
 * Spot the hazards in the sea can: a drawing of a storage container.
 * Each game has six problems. Everything else is done right. Tap anything to see
 * what is wrong, why it matters and how to use it with a crew.
 * "New game" picks a different six from 24.
 * Usage in a page: <SeaCanHazards />
 *
 * The places and mistakes are in src/data/seaCanSlots.ts.
 * The pictograms on the labels are the site's own images in static/img/pictograms.
 */

// Magnifier: radius on the 800-wide drawing, and how much it enlarges.
const LENS_R = 78;
const LENS_ZOOM = 2.4;
// How long the details take to slide open. Keep in step with --seacan-speed in the CSS.
const OPEN_MS = 700;
// The pictograms that can appear on labels in the drawing.
const KEY = ['flame', 'flame-over-circle', 'gas-cylinder', 'corrosion', 'health-hazard', 'exclamation-mark'];

function useStrings() {
  return {
    drawing: translate({id: 'seacan.drawing2', message: "Inside a storage sea can: two shelves of products on the left, a drum and cans on the floor, and safety equipment on the right wall."}),
    found: translate({id: 'seacan.found', message: "found"}),
    counter: translate({id: 'seacan.counter', message: "hazards found"}),
    hint: translate({id: 'seacan.hint', message: "Need a hint?"}),
    hintLabel: translate({id: 'seacan.hintLabel', message: "Hint:"}),
    lens: translate({id: 'seacan.lens', message: "Magnifier"}),
    showAll: translate({id: 'seacan.showAll', message: "Show all"}),
    restart: translate({id: 'seacan.restart', message: "Start over"}),
    newGame: translate({id: 'seacan.newGame', message: "New game"}),
    newGameStatus: translate({id: 'seacan.newGame.status', message: "New game. Six different problems to find."}),
    keyTitle: translate({id: 'seacan.key', message: "Pictogram key"}),
    close: translate({id: 'seacan.close', message: "Close"}),
    scoreNone: translate({id: 'seacan.score.none', message: "You found all six hazards and did not tap anything that was done right."}),
    scoreOne: translate({id: 'seacan.score.one', message: "You found all six hazards and tapped 1 thing that was done right."}),
    startText: translate({id: 'seacan.start.text', message: "Look the way a safety officer would on a walk: labels, containers, storage and what's near what. Tap a pictogram in the key to see what it means."}),
    wrong: translate({id: 'seacan.label.wrong', message: "What's wrong"}),
    right: translate({id: 'seacan.label.right', message: "What's right"}),
    why: translate({id: 'seacan.label.why', message: "Why it matters"}),
    use: translate({id: 'seacan.label.use', message: "Use it with your crew"}),
    foundList: translate({id: 'seacan.foundList', message: "Found so far"}),
    hazard: translate({id: 'seacan.kind.hazard', message: "Hazard"}),
    doneRight: translate({id: 'seacan.kind.right', message: "Done right"}),
    allFound: translate({id: 'seacan.allFound', message: "All six found. That's a full \"What's wrong here?\" walk."}),
    debriefTitle: translate({id: 'seacan.debrief.title', message: "Debrief, the way you would with a crew:"}),
    debrief1: translate({id: 'seacan.debrief.1', message: "What did you see?"}),
    debrief2: translate({id: 'seacan.debrief.2', message: "What's the risk?"}),
    debrief3: translate({id: 'seacan.debrief.3', message: "What would you do about it, and who would you tell?"}),
    debriefEnd: translate({id: 'seacan.debrief.end', message: "Keep it to a few minutes, right at the work area. Coach anything that was missed, then re-check on your next safety walk."}),
    // Name tags in the drawing
    tJug: translate({id: 'seacan.tag.jug', message: "Jug"}),
    tBottle: translate({id: 'seacan.tag.bottle', message: "Bottle"}),
    tSolvent: translate({id: 'seacan.tag.solvent', message: "Solvent"}),
    tCoffee: translate({id: 'seacan.tag.coffee', message: "Coffee"}),
    tLunch: translate({id: 'seacan.tag.lunch', message: "Lunch"}),
    tCleaner: translate({id: 'seacan.tag.cleaner', message: "Cleaner"}),
    tAcid: translate({id: 'seacan.tag.acid', message: "Acid cleaner"}),
    tBinder: translate({id: 'seacan.tag.binder', message: "SDS binder"}),
    tThinner: translate({id: 'seacan.tag.thinner', message: "Paint thinner"}),
    tGasoline: translate({id: 'seacan.tag.gasoline', message: "Gasoline"}),
    tOxidizer: translate({id: 'seacan.tag.oxidizer', message: "Oxidizer"}),
    tKit: translate({id: 'seacan.tag.kit', message: "Spill kit"}),
    tPail: translate({id: 'seacan.tag.pail', message: "Pail"}),
    tDrum: translate({id: 'seacan.tag.drum', message: "Drum"}),
    tHeater: translate({id: 'seacan.tag.heater', message: "Heater"}),
    tAerosols: translate({id: 'seacan.tag.aerosols', message: "Spray cans"}),
    tRags: translate({id: 'seacan.tag.rags', message: "Rags"}),
    tCylinder: translate({id: 'seacan.tag.cylinder', message: "Gas cylinder"}),
    tEyewash: translate({id: 'seacan.tag.eyewash', message: "Eyewash"}),
    tExtinguisher: translate({id: 'seacan.tag.extinguisher', message: "Extinguisher"}),
    tVent: translate({id: 'seacan.tag.vent', message: "Vent"}),
    // Words on signs and kits in the drawing
    dSds: translate({id: 'seacan.d.sds', message: "SDS"}),
    dKit: translate({id: 'seacan.d.kit', message: "SPILL KIT"}),
    dRags: translate({id: 'seacan.d.rags', message: "RAGS"}),
    dWaste: translate({id: 'seacan.d.waste', message: "WASTE SOLVENT"}),
    dEyewash: translate({id: 'seacan.d.eyewash', message: "EYEWASH"}),
    dFire: translate({id: 'seacan.d.fire', message: "FIRE"}),
    dDegreaser: translate({id: 'seacan.d.degreaser', message: "DEGREASER"}),
    dHandle: translate({id: 'seacan.d.handle', message: "Wear gloves. See SDS."}),
    dScribble: translate({id: 'seacan.d.scribble', message: "thinner"}),
  };
}

type Strings = ReturnType<typeof useStrings>;

function reducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Six random places go wrong, each with one of its mistakes. One of the rest is the "done right" find.
function randomGame(previous: Game): Game {
  for (let attempt = 0; attempt < 20; attempt++) {
    const order = shuffled(slots);
    const wrongSlots = order.slice(0, HAZARDS_PER_GAME);
    const wrong: Record<string, string> = {};
    wrongSlots.forEach((s) => {
      wrong[s.id] = s.mistakes[Math.floor(Math.random() * s.mistakes.length)].id;
    });
    const rightChoices = order.slice(HAZARDS_PER_GAME).filter((s) => s.right);
    const right = rightChoices[0].id;
    const same = Object.keys(wrong).every((k) => previous.wrong[k] === wrong[k]);
    if (!same) return {wrong, right};
  }
  return previous;
}

/* ------------------------------------------------------------------ */
/* The drawing                                                          */
/* ------------------------------------------------------------------ */

// A supplier label: white panel, pictograms, the product name in English and French, and the signal word.
function Label({
  x, y, w, h, base, pictos, en, fr, signal = 'DANGER', size = 12,
}: {
  x: number; y: number; w: number; h: number; base: string;
  pictos: string[]; en: string; fr?: string; signal?: string; size?: number;
}): ReactNode {
  const gap = 2;
  const row = pictos.length * size + (pictos.length - 1) * gap;
  const start = x + (w - row) / 2;
  const line = y + size + 8.5;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill="#fff" stroke="#5a5d62" strokeWidth="0.8" />
      {pictos.map((p, i) => (
        <image key={p} href={`${base}${p}.png`} x={start + i * (size + gap)} y={y + 2.5} width={size} height={size} />
      ))}
      <text x={x + w / 2} y={line} className={styles.labelName} textAnchor="middle">
        {en}
      </text>
      {fr && (
        <text x={x + w / 2} y={line + 5.4} className={styles.labelName} textAnchor="middle">
          {fr}
        </text>
      )}
      {signal && (
        <text x={x + w / 2} y={line + (fr ? 11.6 : 6.2)} className={styles.labelSignal} textAnchor="middle">
          {signal}
        </text>
      )}
    </g>
  );
}

// A small name tag, so a first-time viewer can tell what each thing is.
function Tag({x, y, text}: {x: number; y: number; text: string}): ReactNode {
  const w = Math.max(30, text.length * 5.3 + 10);
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height="13" rx="3" fill="#fef6e0" stroke="#5a5d62" strokeWidth="0.8" />
      <text x={x} y={y + 9.6} className={styles.tagText} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

// A plain metal can with a cap. Labels are added by the caller.
function Can({x, y, w = 42, h = 62, fill = '#c3c8ce'}: {x: number; y: number; w?: number; h?: number; fill?: string}): ReactNode {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={fill} stroke="#5a5d62" />
      <rect x={x + w / 2 - 8} y={y - 6} width="16" height="7" rx="2" fill="#8a9099" />
    </g>
  );
}

function Scene({base, t, game, clip}: {base: string; t: Strings; game: Game; clip: string}): ReactNode {
  const w = game.wrong; // slot id -> mistake id, when that place is wrong
  const ribs = Array.from({length: 20}, (_, i) => i * 40);
  const steam = (x: number, y: number) =>
    `M${x} ${y} q-5 -7 0 -13 q5 -6 0 -12`;

  return (
    <g aria-hidden="true">
      {/* walls and floor */}
      <rect x="0" y="0" width="800" height="390" fill="#2f5d7c" />
      {ribs.map((x) => (
        <g key={x}>
          <rect x={x} y="0" width="7" height="390" fill="#3b7093" />
          <rect x={x + 20} y="0" width="7" height="390" fill="#264e69" />
        </g>
      ))}
      <rect x="0" y="0" width="800" height="16" fill="#1f4359" />
      <rect x="0" y="390" width="800" height="80" fill="#c9a26b" />
      <rect x="0" y="390" width="800" height="5" fill="#8a6a3c" />
      {[150, 330, 520, 700].map((x) => (
        <line key={x} x1={x} y1="395" x2={x - 30} y2="470" stroke="#a8824c" strokeWidth="1.5" />
      ))}

      {/* shelving on the left: three posts, two boards */}
      {[30, 292, 554].map((x) => (
        <rect key={x} x={x} y="46" width="9" height="344" fill="#6f757c" />
      ))}
      <rect x="22" y="150" width="548" height="11" fill="#a9afb6" stroke="#5a5d62" strokeWidth="1" />
      <rect x="22" y="280" width="548" height="11" fill="#a9afb6" stroke="#5a5d62" strokeWidth="1" />

      {/* ================= top shelf ================= */}

      {/* jug: plain, labelled, or swapped for a drink bottle */}
      {w.jug === 'drinkBottle' ? (
        <g>
          <path d="M70 92 q0 -8 4 -12 v-8 h8 v8 q4 4 4 12 v52 q0 6 -6 6 h-4 q-6 0 -6 -6 z" fill="#d9f0ee" stroke="#5a5d62" opacity="0.95" />
          <rect x="70" y="118" width="16" height="30" fill="#bfe3df" />
          <rect x="73" y="66" width="10" height="7" rx="2" fill="#2b6cb0" />
          <rect x="70" y="100" width="16" height="14" fill="#e25822" />
          <Tag x={78} y={163} text={t.tBottle} />
        </g>
      ) : (
        <g>
          <rect x="70" y="80" width="16" height="12" rx="2" fill="#e9ecef" stroke="#5a5d62" />
          <rect x="67" y="76" width="22" height="6" rx="2" fill="#8a9099" />
          <path d="M56 100 q0 -9 9 -9 h26 q9 0 9 9 v44 q0 6 -6 6 h-32 q-6 0 -6 -6 z" fill="#f4f6f8" stroke="#5a5d62" />
          <path d="M92 100 q14 2 12 20 q-2 12 -10 12" fill="none" stroke="#5a5d62" strokeWidth="3" />
          {!w.jug && (
            <g>
              <rect x="60" y="104" width="34" height="30" rx="2" fill="#fff" stroke="#5a5d62" strokeWidth="0.8" strokeDasharray="2 1.5" />
              <text x="77" y="113" className={styles.labelName} textAnchor="middle">{t.dDegreaser}</text>
              <text x="77" y="121" className={styles.labelFine} textAnchor="middle">{t.dHandle}</text>
              <rect x="64" y="125" width="26" height="1.5" fill="#8a9099" />
              <rect x="64" y="129" width="18" height="1.5" fill="#8a9099" />
            </g>
          )}
          <Tag x={78} y={163} text={t.tJug} />
        </g>
      )}

      {/* two solvent cans, always there */}
      {[136, 184].map((x) => (
        <g key={x}>
          <Can x={x} y={88} />
          <Label x={x + 2} y={95} w={38} h={46} base={base} pictos={['flame', 'health-hazard']} en="SOLVENT" fr="SOLVANT" />
        </g>
      ))}
      <Tag x={181} y={163} text={t.tSolvent} />

      {/* beside the solvents: nothing, a coffee, or someone's lunch */}
      {w.cupSpot === 'coffee' && (
        <g>
          <path d="M245 112 h26 l-4 38 h-18 z" fill="#f4f6f8" stroke="#5a5d62" />
          <rect x="242" y="106" width="32" height="7" rx="3" fill="#6b4a2b" />
          <rect x="246" y="124" width="24" height="12" fill="#b98b5b" />
          <path d={`${steam(251, 100)} ${steam(263, 100)}`} fill="none" stroke="#e9ecef" strokeWidth="2" strokeLinecap="round" />
          <Tag x={258} y={163} text={t.tCoffee} />
        </g>
      )}
      {w.cupSpot === 'lunch' && (
        <g>
          <rect x="236" y="122" width="34" height="28" rx="4" fill="#2b6cb0" stroke="#1f4359" />
          <path d="M244 122 q9 -12 18 0" fill="none" stroke="#1f4359" strokeWidth="3" />
          <rect x="250" y="132" width="6" height="5" fill="#e9ecef" />
          <path d="M274 106 h8 v6 q3 3 3 8 v26 q0 4 -4 4 h-6 q-4 0 -4 -4 v-26 q0 -5 3 -8 z" fill="#d9f0ee" stroke="#5a5d62" />
          <rect x="274" y="102" width="8" height="5" rx="1.5" fill="#fff" stroke="#5a5d62" strokeWidth="0.8" />
          <Tag x={258} y={163} text={t.tLunch} />
        </g>
      )}

      {/* cleaner can: full two-language label, a scribble, one language, or painted over */}
      <Can x={314} y={88} />
      {w.cleaner === 'scribble' ? (
        <g transform="rotate(-4 335 118)">
          <rect x="316" y="108" width="38" height="14" fill="#e8dfc0" stroke="#8a6a3c" strokeWidth="0.6" />
          <text x="335" y="118" className={styles.scribble} textAnchor="middle">{t.dScribble}</text>
        </g>
      ) : w.cleaner === 'oneLanguage' ? (
        <Label x={316} y={95} w={38} h={46} base={base} pictos={['exclamation-mark']} en="CLEANER" signal="WARNING" size={14} />
      ) : (
        <Label x={316} y={95} w={38} h={46} base={base} pictos={['exclamation-mark']} en="CLEANER" fr="NETTOYANT" signal="WARNING" size={12} />
      )}
      {w.cleaner === 'paintedOver' && (
        <path d="M318 86 q4 6 2 20 q-2 16 5 22 q6 5 4 14 h20 q3 -10 -1 -18 q-4 -10 2 -22 q3 -8 0 -16 z" fill="#d98c2b" stroke="#a8641a" strokeWidth="0.8" />
      )}
      <Tag x={335} y={163} text={t.tCleaner} />

      {/* acid cleaner: on the top shelf when wrong, on the lower shelf when right */}
      {(() => {
        const high = !!w.acid;
        const x = high ? 389 : 151;
        const y = high ? 86 : 216;
        return (
          <g>
            <rect x={x + 13} y={y - 8} width="16" height="9" rx="2" fill="#8a9099" />
            <path d={`M${x} ${y + 10} q0 -10 10 -10 h22 q10 0 10 10 v48 q0 6 -6 6 h-30 q-6 0 -6 -6 z`} fill="#5b6f8f" stroke="#33415a" />
            <Label x={x + 2} y={y + 12} w={38} h={46} base={base} pictos={['corrosion']} en="ACID" fr="ACIDE" size={14} />
            <Tag x={x + 21} y={y + 77} text={t.tAcid} />
          </g>
        );
      })()}

      {/* SDS binder, with or without the new epoxy sitting on it */}
      <rect x="448" y="120" width="104" height="30" rx="3" fill="#c8201e" stroke="#5a5d62" />
      <rect x="454" y="126" width="34" height="18" rx="2" fill="#fff" />
      <text x="471" y="139" className={styles.binderText} textAnchor="middle">{t.dSds}</text>
      {w.binder && (
        <g transform="rotate(-9 514 92)">
          <Can x={493} y={58} w={44} h={62} fill="#d9dce0" />
          <Label x={496} y={66} w={38} h={46} base={base} pictos={['corrosion', 'health-hazard']} en="EPOXY B" fr="ÉPOXY B" />
        </g>
      )}
      <Tag x={500} y={163} text={t.tBinder} />

      {/* ================= lower shelf ================= */}

      {/* paint thinner: closed, open with vapour, or leaking */}
      <rect x="58" y="212" width="54" height="68" rx="3" fill="#c3c8ce" stroke="#5a5d62" />
      {w.thinner === 'openCan' ? (
        <g>
          <ellipse cx="85" cy="212" rx="27" ry="6" fill="#33373c" stroke="#5a5d62" />
          <path d={`${steam(72, 202)} ${steam(85, 202)} ${steam(98, 202)}`} fill="none" stroke="#e9ecef" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </g>
      ) : (
        <g>
          <ellipse cx="85" cy="212" rx="27" ry="6" fill="#a9afb6" stroke="#5a5d62" />
          <rect x="77" y="203" width="16" height="7" rx="2" fill="#8a9099" />
        </g>
      )}
      <Label x={61} y={222} w={48} h={46} base={base} pictos={['flame', 'exclamation-mark']} en="PAINT THINNER" fr="DILUANT" />
      {w.thinner === 'leak' && (
        <g fill="#d9c27a" stroke="#a8914a" strokeWidth="0.8">
          <path d="M112 240 q5 12 2 26 q-1 8 3 14 h-8 z" />
          <ellipse cx="124" cy="281" rx="22" ry="4" />
          <path d="M130 291 q-3 8 0 12 q3 -4 0 -12 z" />
          <path d="M131 310 q-2 5 0 8 q2 -3 0 -8 z" />
        </g>
      )}
      <Tag x={85} y={293} text={t.tThinner} />

      {/* gasoline can, alone or with an oxidizer beside it */}
      <path d="M232 216 h50 l14 12 v52 h-64 z" fill="#d0312d" stroke="#5a5d62" />
      <path d="M282 216 l20 -17 l6 6 l-12 23" fill="#d0312d" stroke="#5a5d62" />
      <rect x="240" y="206" width="26" height="10" rx="3" fill="#33373c" />
      <Label x={235} y={226} w={58} h={48} base={base} pictos={['flame', 'health-hazard', 'exclamation-mark']} en="GASOLINE" fr="ESSENCE" size={13} />
      <Tag x={264} y={293} text={t.tGasoline} />
      {w.gasoline === 'oxidizer' && (
        <g>
          <Can x={306} y={218} fill="#e7e2c9" />
          <Label x={308} y={225} w={38} h={46} base={base} pictos={['flame-over-circle']} en="OXIDIZER" fr="COMBURANT" size={14} />
          <Tag x={330} y={293} text={t.tOxidizer} />
        </g>
      )}

      {/* spill kit: closed and stocked, or open and empty */}
      {w.spillKit ? (
        <g>
          <rect x="380" y="226" width="70" height="54" rx="4" fill="#f2c200" stroke="#5a5d62" />
          <rect x="386" y="230" width="58" height="22" fill="#33373c" />
          <path d="M376 226 l8 -22 h62 l8 22" fill="none" stroke="#5a5d62" strokeWidth="1" />
          <path d="M384 204 h62 l-4 -6 h-54 z" fill="#d9a900" stroke="#5a5d62" />
          <text x="415" y="270" className={styles.kitText} textAnchor="middle">{t.dKit}</text>
        </g>
      ) : (
        <g>
          <rect x="380" y="226" width="70" height="54" rx="4" fill="#f2c200" stroke="#5a5d62" />
          <rect x="376" y="218" width="78" height="10" rx="3" fill="#d9a900" stroke="#5a5d62" />
          <rect x="408" y="212" width="14" height="7" rx="2" fill="#33373c" />
          <text x="415" y="258" className={styles.kitText} textAnchor="middle">{t.dKit}</text>
        </g>
      )}
      <Tag x={415} y={293} text={t.tKit} />

      {/* waste pail: lidded and labelled, or open with no label */}
      <path d="M482 230 h46 l-4 50 h-38 z" fill="#e9ecef" stroke="#5a5d62" />
      <path d="M484 232 q21 -22 42 0" fill="none" stroke="#5a5d62" strokeWidth="1.5" />
      {w.pail ? (
        <ellipse cx="505" cy="231" rx="23" ry="5" fill="#6b5a3c" stroke="#5a5d62" />
      ) : (
        <g>
          <rect x="479" y="225" width="52" height="7" rx="3" fill="#8a9099" stroke="#5a5d62" />
          <rect x="488" y="240" width="34" height="30" rx="2" fill="#fff" stroke="#5a5d62" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <image href={`${base}flame.png`} x="499" y="242" width="12" height="12" />
          <text x="505" y="261" className={styles.labelFine} textAnchor="middle">{t.dWaste}</text>
          <rect x="492" y="264" width="26" height="1.5" fill="#8a9099" />
        </g>
      )}
      <Tag x={505} y={293} text={t.tPail} />

      {/* ================= floor ================= */}

      {/* green drum: whole label, torn label, or a funnel left in it */}
      <rect x="42" y="326" width="96" height="118" rx="8" fill="#2e7d4f" stroke="#1d5133" strokeWidth="1.5" />
      <rect x="42" y="352" width="96" height="5" fill="#1d5133" />
      <rect x="42" y="414" width="96" height="5" fill="#1d5133" />
      <ellipse cx="90" cy="327" rx="48" ry="7" fill="#3c9a63" stroke="#1d5133" />
      {w.drum === 'torn' ? (
        <g>
          <path d="M54 364 h46 l-7 9 l8 8 l-9 9 l7 9 l-6 9 h-39 z" fill="#f1ede2" stroke="#5a5d62" strokeWidth="0.8" />
          <clipPath id={clip}>
            <path d="M54 364 h46 l-7 9 l8 8 l-9 9 l7 9 l-6 9 h-39 z" />
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <image href={`${base}corrosion.png`} x="70" y="367" width="26" height="26" opacity="0.8" />
            <text x="58" y="403" className={styles.tornText}>DAN</text>
          </g>
        </g>
      ) : (
        <Label x={56} y={362} w={68} h={48} base={base} pictos={['corrosion', 'exclamation-mark']} en="CONCRETE CLEANER" fr="NETTOYANT À BÉTON" size={14} />
      )}
      {w.drum === 'funnel' && (
        <g>
          <ellipse cx="112" cy="326" rx="9" ry="3" fill="#0f2d1c" />
          <path d="M96 300 h32 l-12 22 v8 h-8 v-8 z" fill="#e25822" stroke="#8a3410" />
        </g>
      )}
      <Tag x={90} y={449} text={t.tDrum} />

      {/* heater zone: two solvent cans; a running heater beside them; or a heater beside spray cans */}
      {w.heater && (
        <g>
          <circle cx="262" cy="368" r="44" fill="#ff9d2e" opacity="0.28" />
          <rect x="186" y="356" width="46" height="88" rx="12" fill="#eef0f2" stroke="#5a5d62" />
          <rect x="197" y="346" width="24" height="12" rx="3" fill="#8a9099" />
          <Label x={188} y={378} w={42} h={36} base={base} pictos={['gas-cylinder', 'flame']} en="PROPANE" signal="" />
          <path d="M232 372 q14 -6 22 -2" fill="none" stroke="#33373c" strokeWidth="3" />
          <circle cx="268" cy="368" r="24" fill="#33373c" />
          <circle cx="268" cy="368" r="18" fill="#ff7a1a" />
          <circle cx="268" cy="368" r="10" fill="#ffd166" />
          <rect x="264" y="392" width="8" height="52" fill="#33373c" />
          <rect x="250" y="440" width="36" height="5" fill="#33373c" />
          <Tag x={236} y={449} text={t.tHeater} />
        </g>
      )}
      {w.heater === 'aerosols' ? (
        <g>
          {[304, 326, 348].map((x, i) => (
            <g key={x}>
              <rect x={x} y="398" width="18" height="46" rx="3" fill={['#2b6cb0', '#d0312d', '#3c9a63'][i]} stroke="#5a5d62" />
              <rect x={x + 5} y="390" width="8" height="9" rx="2" fill="#e9ecef" stroke="#5a5d62" strokeWidth="0.8" />
              <rect x={x + 2} y="408" width="14" height="24" fill="#fff" />
              <image href={`${base}flame.png`} x={x + 3} y="409" width="12" height="12" />
              <image href={`${base}gas-cylinder.png`} x={x + 3} y="420" width="12" height="12" />
            </g>
          ))}
          <Tag x={336} y={449} text={t.tAerosols} />
        </g>
      ) : (
        <g>
          {[308, 356].map((x) => (
            <g key={x}>
              <Can x={x} y={380} h={64} />
              <Label x={x + 2} y={388} w={38} h={46} base={base} pictos={['flame']} en="SOLVENT" fr="SOLVANT" size={14} />
            </g>
          ))}
          <Tag x={353} y={449} text={t.tSolvent} />
        </g>
      )}

      {/* rags: in a closed metal can, or piled on the floor */}
      {w.rags ? (
        <g>
          <path d="M432 444 q-4 -14 8 -18 q4 -12 16 -8 q10 -8 18 2 q14 0 12 14 q6 6 2 10 z" fill="#d9d2c0" stroke="#8a6a3c" />
          <path d="M444 430 q8 -6 14 2 M462 426 q8 -2 10 8" fill="none" stroke="#8a6a3c" strokeWidth="1" />
          <ellipse cx="452" cy="436" rx="6" ry="3" fill="#8a6a3c" opacity="0.6" />
          <ellipse cx="474" cy="438" rx="5" ry="2.5" fill="#8a6a3c" opacity="0.6" />
        </g>
      ) : (
        <g>
          <path d="M440 396 h44 l-4 48 h-36 z" fill="#c8201e" stroke="#5a5d62" />
          <rect x="436" y="388" width="52" height="9" rx="3" fill="#a31a18" stroke="#5a5d62" />
          <rect x="446" y="412" width="32" height="12" rx="2" fill="#fff" />
          <text x="462" y="421" className={styles.kitText} textAnchor="middle">{t.dRags}</text>
        </g>
      )}
      <Tag x={462} y={449} text={t.tRags} />

      {/* a spill on the floor with a boot print in it */}
      {w.floor && (
        <g>
          <path d="M534 438 q-2 -12 18 -12 q14 -6 26 2 q22 -2 20 10 q4 10 -18 10 q-20 6 -34 -2 q-14 0 -12 -8 z" fill="#8fa3ad" stroke="#5f7480" opacity="0.9" />
          <path d="M556 430 q6 -3 8 2 v8 q-2 4 -8 2 z M568 432 h4 v4 h-4 z" fill="#3d4f58" />
        </g>
      )}

      {/* ================= right wall ================= */}

      {/* vent: open louvres, or cardboard taped over it */}
      <rect x="706" y="58" width="68" height="46" rx="2" fill="#1f4359" stroke="#c3c8ce" strokeWidth="2" />
      {[66, 75, 84, 93].map((y) => (
        <rect key={y} x="710" y={y} width="60" height="4" fill="#c3c8ce" />
      ))}
      {w.vent && (
        <g>
          <rect x="702" y="54" width="76" height="54" fill="#c9a26b" stroke="#8a6a3c" />
          <path d="M702 54 l14 10 M778 54 l-14 10 M702 108 l14 -10 M778 108 l-14 -10" stroke="#a8a8a8" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      <Tag x={740} y={112} text={t.tVent} />

      {/* fire extinguisher: on its bracket under the sign, or the bracket is empty */}
      <rect x="628" y="140" width="40" height="18" rx="2" fill="#c8201e" stroke="#fff" strokeWidth="1" />
      <text x="648" y="153" className={styles.signText} textAnchor="middle">{t.dFire}</text>
      <rect x="634" y="176" width="28" height="5" fill="#33373c" />
      <rect x="634" y="226" width="28" height="5" fill="#33373c" />
      {!w.extinguisher && (
        <g>
          <rect x="638" y="174" width="20" height="58" rx="6" fill="#d0312d" stroke="#8a1512" />
          <rect x="643" y="164" width="10" height="11" fill="#33373c" />
          <path d="M653 168 h10 v10" fill="none" stroke="#33373c" strokeWidth="2.5" />
          <rect x="641" y="192" width="14" height="16" fill="#fff" />
        </g>
      )}
      <Tag x={648} y={238} text={t.tExtinguisher} />

      {/* gas cylinder: chained and capped, or standing free with no cap */}
      {w.cylinder ? (
        <g transform="rotate(5 648 444)">
          <rect x="632" y="318" width="32" height="126" rx="12" fill="#7d8a96" stroke="#3d4650" />
          <rect x="642" y="306" width="12" height="13" fill="#b08d2f" stroke="#3d4650" />
          <rect x="638" y="302" width="20" height="5" rx="2" fill="#b08d2f" stroke="#3d4650" />
          <rect x="635" y="350" width="26" height="30" fill="#fff" />
          <image href={`${base}gas-cylinder.png`} x="640" y="352" width="16" height="16" />
        </g>
      ) : (
        <g>
          <rect x="632" y="318" width="32" height="126" rx="12" fill="#7d8a96" stroke="#3d4650" />
          <rect x="638" y="298" width="20" height="24" rx="8" fill="#5c6670" stroke="#3d4650" />
          <rect x="635" y="350" width="26" height="30" fill="#fff" />
          <image href={`${base}gas-cylinder.png`} x="640" y="352" width="16" height="16" />
          <rect x="620" y="336" width="8" height="8" fill="#33373c" />
          <rect x="668" y="336" width="8" height="8" fill="#33373c" />
          <path d="M624 340 h48" stroke="#d9dce0" strokeWidth="3" strokeDasharray="4 2" />
        </g>
      )}
      <Tag x={648} y={449} text={t.tCylinder} />

      {/* eyewash station: clear, or boxes stacked in front of it */}
      <rect x="716" y="216" width="52" height="18" rx="2" fill="#1a7f37" stroke="#fff" strokeWidth="1" />
      <text x="742" y="229" className={styles.signText} textAnchor="middle">{t.dEyewash}</text>
      <rect x="738" y="240" width="8" height="46" fill="#8a9099" />
      <path d="M716 262 h52 q0 16 -26 16 q-26 0 -26 -16 z" fill="#f2c200" stroke="#5a5d62" />
      <circle cx="730" cy="258" r="4" fill="#33373c" />
      <circle cx="754" cy="258" r="4" fill="#33373c" />
      {w.eyewash ? (
        <g fill="#c9a26b" stroke="#8a6a3c">
          <rect x="704" y="388" width="78" height="56" />
          <rect x="710" y="330" width="66" height="58" />
          <rect x="716" y="268" width="56" height="62" />
          <path d="M704 414 h78 M710 358 h66 M716 298 h56" fill="none" />
        </g>
      ) : (
        <Tag x={742} y={292} text={t.tEyewash} />
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* The tool                                                             */
/* ------------------------------------------------------------------ */

type Item = {
  id: string; // slot id
  kind: 'hazard' | 'right';
  spot: Spot;
  place: string;
  title: string;
  wrong: string;
  why: string;
  use?: string;
  hint?: string;
};

function itemsFor(game: Game): Item[] {
  const out: Item[] = [];
  slots.forEach((s) => {
    const mistakeId = game.wrong[s.id];
    if (mistakeId) {
      const m = s.mistakes.find((x) => x.id === mistakeId) ?? s.mistakes[0];
      out.push({id: s.id, kind: 'hazard', spot: m.spot ?? s.spot, place: s.place, title: m.title, wrong: m.wrong, why: m.why, use: m.use, hint: m.hint});
    } else if (s.right) {
      // Every place that is done right can be tapped too.
      out.push({id: s.id, kind: 'right', spot: s.rightSpot ?? s.spot, place: s.place, title: rightTitle, wrong: s.right, why: rightWhy, use: s.rightUse});
    }
  });
  return out;
}

// What the details box is showing: a find in the drawing, or a pictogram from the key.
type Shown = {type: 'item'; item: Item} | {type: 'key'; id: string};

const itemKey = (i: Item) => `${i.id}:${i.title}`;

function Details({item, t}: {item: Item; t: Strings}): ReactNode {
  return (
    <dl className={styles.details}>
      <div>
        <dt>{item.kind === 'right' ? t.right : t.wrong}</dt>
        <dd>{item.wrong}</dd>
      </div>
      <div>
        <dt>{t.why}</dt>
        <dd>{item.why}</dd>
      </div>
      {item.use && (
        <div>
          <dt>{t.use}</dt>
          <dd>{item.use}</dd>
        </div>
      )}
    </dl>
  );
}

function Debrief({t}: {t: Strings}): ReactNode {
  return (
    <div className={styles.debrief}>
      <p>
        <strong>{t.debriefTitle}</strong>
      </p>
      <ol>
        <li>{t.debrief1}</li>
        <li>{t.debrief2}</li>
        <li>{t.debrief3}</li>
      </ol>
      <p>{t.debriefEnd}</p>
    </div>
  );
}

export default function SeaCanHazards(): ReactNode {
  const t = useStrings();
  const base = useBaseUrl('/img/pictograms/');

  const [game, setGame] = useState<Game>(firstGame);
  const [found, setFound] = useState<string[]>([]);
  // The details box: open or shut, and what it shows. The last thing shown stays while it slides shut.
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<Shown | null>(null);
  const [flash, setFlash] = useState('');
  // Set when the sixth hazard is found: how many done-right things were tapped on the way.
  const [wrongTaps, setWrongTaps] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  const [lensOn, setLensOn] = useState(true);
  const [lens, setLens] = useState<{x: number; y: number} | null>(null);

  const panel = useRef<HTMLDivElement>(null);
  const flashTimer = useRef(0);
  const openTimer = useRef(0);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      window.clearTimeout(flashTimer.current);
      window.clearTimeout(openTimer.current);
      if (statusTimer.current) clearTimeout(statusTimer.current);
    },
    [],
  );

  // Each visit starts with a different game. The page is first drawn with the
  // original game, so the site PDF (made by an automated browser) keeps that one.
  useEffect(() => {
    if (navigator.webdriver) return;
    setGame((g) => randomGame(g));
  }, []);

  const items = useMemo(() => itemsFor(game), [game]);
  const hazards = items.filter((i) => i.kind === 'hazard');

  // The scene is drawn once per game and reused, so moving the magnifier stays smooth.
  const scene = useMemo(() => <Scene base={base} t={t} game={game} clip="seacan-torn" />, [base, game]); // eslint-disable-line react-hooks/exhaustive-deps
  const sceneBig = useMemo(() => <Scene base={base} t={t} game={game} clip="seacan-torn-lens" />, [base, game]); // eslint-disable-line react-hooks/exhaustive-deps

  // Mouse only. On a touch screen, pinch to zoom.
  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!lensOn || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    setLens({
      x: ((e.clientX - box.left) / box.width) * 800,
      y: ((e.clientY - box.top) / box.height) * 470,
    });
  }

  const hazardsFound = hazards.filter((h) => found.includes(h.id)).length;
  const allFound = hazardsFound === hazards.length;
  const selected = open && shown?.type === 'item' ? shown.item.id : '';
  const keyId = open && shown?.type === 'key' ? shown.id : '';
  // If the game changed while the box slides shut, the old details stay until it is closed.
  const stale = shown?.type === 'item' && !items.some((i) => itemKey(i) === itemKey(shown.item)) ? shown.item : null;

  function say(message: string) {
    setStatus(message);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(''), 9000);
  }

  function pick(item: Item) {
    const isNew = !found.includes(item.id);
    const next = isNew ? [...found, item.id] : found;
    setFound(next);
    show({type: 'item', item});
    setFlash('');
    const count = hazards.filter((h) => next.includes(h.id)).length;
    if (isNew && item.kind === 'hazard' && count === hazards.length) {
      setWrongTaps(items.filter((i) => i.kind === 'right' && next.includes(i.id)).length);
      say(t.allFound);
    } else {
      setStatus('');
    }
  }

  function hint() {
    const next = hazards.find((h) => !found.includes(h.id));
    if (!next || !next.hint) return;
    say(`${t.hintLabel} ${next.hint}`);
    setFlash(next.id);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(''), reducedMotion() ? 6000 : 3200);
  }

  function showAll() {
    // Answers shown before finishing: no score.
    if (!allFound) setWrongTaps(null);
    setFound(items.map((i) => i.id));
    setOpen(false);
    setFlash('');
    say(t.allFound);
  }

  // Opens the details box, or swaps what is in it.
  function show(next: Shown) {
    const wasClosed = !open;
    setShown(next);
    setOpen(true);
    if (!wasClosed) return;
    // If the box opened below the visible area, bring it into view.
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => {
      const r = panel.current?.getBoundingClientRect();
      if (r && r.bottom > window.innerHeight) {
        panel.current?.scrollIntoView({behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest'});
      }
    }, reducedMotion() ? 0 : OPEN_MS);
  }

  function reset() {
    setFound([]);
    setOpen(false);
    setFlash('');
  }

  function restart() {
    reset();
    setStatus('');
  }

  function newGame() {
    reset();
    setGame((g) => randomGame(g));
    say(t.newGameStatus);
  }

  function onKey(e: React.KeyboardEvent, item: Item) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(item);
    }
  }

  const foundItems = items.filter((i) => found.includes(i.id));

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={styles.frame}>
        <svg
          className={styles.svg}
          viewBox="0 0 800 470"
          role="group"
          aria-label={t.drawing}
          onPointerMove={onMove}
          onPointerLeave={() => setLens(null)}>
          {scene}
          {items.map((item) => {
            const isFound = found.includes(item.id);
            const {x, y, r} = item.spot;
            return (
              <g
                key={item.id}
                className={`${styles.spot} ${isFound ? styles.spotFound : ''} ${
                  item.kind === 'right' ? styles.spotRight : ''
                } ${flash === item.id ? styles.spotFlash : ''} ${selected === item.id ? styles.spotOn : ''}`}
                role="button"
                tabIndex={0}
                aria-label={isFound ? `${item.place}. ${t.found}: ${item.title}` : item.place}
                onClick={() => pick(item)}
                onKeyDown={(e) => onKey(e, item)}>
                <circle className={styles.hit} cx={x} cy={y} r={r} />
                <circle className={styles.ring} cx={x} cy={y} r={r} />
                {isFound && (
                  <g className={styles.badge} aria-hidden="true">
                    <circle cx={x + r * 0.7} cy={y - r * 0.7} r="11" />
                    <text x={x + r * 0.7} y={y - r * 0.7 + 4.5} textAnchor="middle">
                      {item.kind === 'right' ? '✓' : '!'}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {lens && lensOn && (
            <g className={styles.lens} aria-hidden="true">
              <clipPath id="seacan-lens">
                <circle cx={lens.x} cy={lens.y} r={LENS_R} />
              </clipPath>
              <g clipPath="url(#seacan-lens)">
                <g
                  transform={`translate(${lens.x} ${lens.y}) scale(${LENS_ZOOM}) translate(${-lens.x} ${-lens.y})`}>
                  {sceneBig}
                </g>
              </g>
              <circle className={styles.lensRim} cx={lens.x} cy={lens.y} r={LENS_R} />
            </g>
          )}
        </svg>
      </div>

      <div className={styles.interactive}>
        <div className={styles.bar}>
          <div className={styles.progress}>
            <p className={styles.counter}>
              <span className={styles.number}>
                {hazardsFound} / {hazards.length}
              </span>{' '}
              {t.counter}
            </p>
            <div
              className={styles.track}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={hazards.length}
              aria-valuenow={hazardsFound}
              aria-label={t.counter}>
              <span style={{width: `${(hazardsFound / hazards.length) * 100}%`}} />
            </div>
          </div>
          <div className={styles.buttons}>
            <button type="button" className={`${styles.btn} ${styles.btnMain}`} disabled={allFound} onClick={hint}>
              {t.hint}
            </button>
            <button
              type="button"
              className={`${styles.btn} ${styles.lensBtn}`}
              aria-pressed={lensOn}
              onClick={() => {
                setLensOn(!lensOn);
                setLens(null);
              }}>
              {t.lens}
            </button>
            <button type="button" className={styles.btn} onClick={showAll}>
              {t.showAll}
            </button>
            <button type="button" className={styles.btn} onClick={restart}>
              {t.restart}
            </button>
            <button type="button" className={`${styles.btn} ${allFound ? styles.btnMain : ''}`} onClick={newGame}>
              {t.newGame}
            </button>
          </div>
        </div>

        {/* When the game is over, the score and the debrief slide open here.
            The last score stays in place while the box slides shut. */}
        <div className={`${styles.reveal} ${allFound ? styles.revealOpen : ''}`}>
          <div className={styles.revealInner}>
            {wrongTaps !== null && (
              <div className={styles.score}>
                <p className={styles.scoreLine}>
                  {translate(
                    {id: 'seacan.score.line', message: "Score: {score} out of {total}"},
                    {score: Math.max(0, hazards.length - wrongTaps), total: hazards.length},
                  )}
                </p>
                <p className={styles.scoreText}>
                  {wrongTaps === 0
                    ? t.scoreNone
                    : wrongTaps === 1
                      ? t.scoreOne
                      : translate(
                          {id: 'seacan.score.many', message: "You found all six hazards and tapped {n} things that were done right."},
                          {n: wrongTaps},
                        )}
                </p>
              </div>
            )}
            <Debrief t={t} />
          </div>
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          {status}
        </p>

        <p className={styles.startText}>{t.startText}</p>

        <div className={styles.key}>
          <span className={styles.keyTitle}>{t.keyTitle}</span>
          {KEY.map((id) => {
            const p = pictograms.find((x) => x.id === id);
            if (!p) return null;
            return (
              <button
                key={id}
                type="button"
                className={styles.keyBtn}
                aria-label={p.name}
                title={p.name}
                aria-expanded={keyId === id}
                aria-controls="seacan-details"
                onClick={() => (keyId === id ? setOpen(false) : show({type: 'key', id}))}>
                <img src={`${base}${id}.png`} alt="" width="34" height="34" />
              </button>
            );
          })}
        </div>

        {/* One box for every set of details. They share one space, so the box
            keeps its height while the contents change. */}
        <div
          id="seacan-details"
          ref={panel}
          className={`${styles.reveal} ${open ? styles.revealOpen : ''}`}
          aria-live="polite">
          <div className={styles.revealInner}>
            <div className={styles.panel}>
              <div className={styles.stack}>
                {[...items, ...(stale ? [stale] : [])].map((item) => {
                  const on = shown?.type === 'item' && itemKey(shown.item) === itemKey(item);
                  return (
                    <div
                      key={itemKey(item)}
                      className={`${styles.detail} ${on ? styles.detailOn : ''} ${styles.found} ${
                        item.kind === 'right' ? styles.foundRight : ''
                      }`}
                      aria-hidden={!on}>
                      <p className={styles.eyebrow}>{item.kind === 'right' ? t.doneRight : t.hazard}</p>
                      <h3 className={styles.panelTitle}>{item.title}</h3>
                      <Details item={item} t={t} />
                    </div>
                  );
                })}
                {KEY.map((id) => {
                  const p = pictograms.find((x) => x.id === id);
                  if (!p) return null;
                  const on = shown?.type === 'key' && shown.id === id;
                  return (
                    <div key={`key-${id}`} className={`${styles.detail} ${on ? styles.detailOn : ''}`} aria-hidden={!on}>
                      <p className={styles.eyebrow}>{t.keyTitle}</p>
                      <div className={styles.keyDetail}>
                        <img src={`${base}${id}.png`} alt="" width="72" height="72" />
                        <div>
                          <h3 className={styles.panelTitle}>{p.name}</h3>
                          <p className={styles.keyMeaning}>{p.meaning}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                className={styles.close}
                aria-label={t.close}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}>
                ×
              </button>
            </div>
          </div>
        </div>

        {foundItems.length > 0 && (
          <div className={styles.results}>
            {foundItems.length > 0 && (
              <div className={styles.foundList}>
                <p className={styles.foundTitle}>{t.foundList}</p>
                <ul>
                  {foundItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.link}
                        aria-current={selected === item.id ? 'true' : undefined}
                        onClick={() => pick(item)}>
                        <span aria-hidden="true" className={item.kind === 'right' ? styles.markRight : styles.markHazard}>
                          {item.kind === 'right' ? '✓' : '!'}
                        </span>
                        {item.kind === 'right' ? `${item.title} (${item.place})` : item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* On paper: the drawing with nothing marked, to hand out or hold up.
          Then, on a page of its own, the answers for the six problems in this game. */}
      <p className={`${styles.printTask} print-only`}>
        {translate({
          id: 'seacan.print.task',
          message: 'Six things are wrong in this sea can. Find them and circle them.',
        })}
      </p>
      <div className={styles.printOnly}>
        <h2 className={styles.printKeyTitle}>
          {translate({id: 'seacan.print.key', message: 'Answer key'})}
        </h2>
        {items
          .filter((item) => item.kind === 'hazard')
          .map((item, i) => (
            <section key={item.id} className={styles.printItem}>
              <h3>
                {i + 1}. {item.title}
              </h3>
              <p className={styles.printSpot}>{item.place}</p>
              <Details item={item} t={t} />
            </section>
          ))}
        <Debrief t={t} />
      </div>
    </div>
  );
}
