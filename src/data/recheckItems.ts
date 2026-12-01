/**
 * The eight site changes shown on Resources > What changed on site?
 *
 * Written by Kelly Haylock with Claude. To change one, edit its English
 * wording here and its French wording in i18n/fr/code.json (same id).
 *
 * how:   {tool: id}  a tool from the Pick your proof toolbox (see proofMethods.ts)
 *        {deck: text} a pointer to the scenario deck
 * where: orientation | safetyWalk | tbt | pti | flha
 */

import {translate} from '@docusaurus/Translate';
import type {WhereKey} from './proofMethods';

export type HowRef = {tool: string; note?: string} | {deck: string};

export type RecheckItem = {
  id: string;
  name: string;
  desc: string;
  recheck: string;
  how: HowRef[];
  where: WhereKey[];
  by: string;
};

export const recheckItems: RecheckItem[] = [
  {
    id: 'newProduct',
    name: translate({id: 'recheck.newProduct.name', message: "New product on site"}),
    desc: translate({id: 'recheck.newProduct.desc', message: "A product the site hasn't used before"}),
    recheck: translate({id: 'recheck.newProduct.recheck', message: "Workers can read its label, find its SDS and pick the right PPE."}),
    how: [{tool: 'sdsRace'}, {tool: 'showMe'}],
    where: ['tbt', 'pti'],
    by: translate({id: 'recheck.newProduct.by', message: "Before anyone uses it"}),
  },
  {
    id: 'newCrew',
    name: translate({id: 'recheck.newCrew.name', message: "New subcontractor or crew"}),
    desc: translate({id: 'recheck.newCrew.desc', message: "They bring their own products and habits"}),
    recheck: translate({id: 'recheck.newCrew.recheck', message: "Their products have SDSs on site, and their workers can show the basic WHMIS tasks."}),
    how: [{tool: 'labelHunt'}, {tool: 'buddyCheck'}],
    where: ['orientation'],
    by: translate({id: 'recheck.newCrew.by', message: "Their first week"}),
  },
  {
    id: 'newWorker',
    name: translate({id: 'recheck.newWorker.name', message: "New worker"}),
    desc: translate({id: 'recheck.newWorker.desc', message: "Even with a WHMIS ticket"}),
    recheck: translate({id: 'recheck.newWorker.recheck', message: "They can apply WHMIS on this site, not just pass a course."}),
    how: [{tool: 'teachBack'}, {tool: 'labelHunt'}, {tool: 'buddyCheck'}],
    where: ['orientation'],
    by: translate({id: 'recheck.newWorker.by', message: "Their first week"}),
  },
  {
    id: 'nearMiss',
    name: translate({id: 'recheck.nearMiss.name', message: "Near miss or incident"}),
    desc: translate({id: 'recheck.nearMiss.desc', message: "Involving a hazardous product"}),
    recheck: translate({id: 'recheck.nearMiss.recheck', message: "The crew understands what went wrong and what to do differently."}),
    how: [
      {tool: 'talkItThrough', note: translate({id: 'recheck.nearMiss.note', message: "use the event as the scenario"})},
      {tool: 'whatsWrong'},
    ],
    where: ['tbt'],
    by: translate({id: 'recheck.nearMiss.by', message: "Within a day or two"}),
  },
  {
    id: 'season',
    name: translate({id: 'recheck.season.name', message: "Season change"}),
    desc: translate({id: 'recheck.season.desc', message: "Heaters, de-icers, winter or summer products"}),
    recheck: translate({id: 'recheck.season.recheck', message: "Workers know the seasonal hazards, like heat near flammables or new products being decanted."}),
    how: [
      {deck: translate({id: 'recheck.season.deck', message: "Scenario card (\"Heater in the sea can\")"})},
      {tool: 'whatsWrong'},
    ],
    where: ['tbt', 'safetyWalk'],
    by: translate({id: 'recheck.season.by', message: "At the start of the season"}),
  },
  {
    id: 'storage',
    name: translate({id: 'recheck.storage.name', message: "Storage moved or changed"}),
    desc: translate({id: 'recheck.storage.desc', message: "New sea can, new location, new layout"}),
    recheck: translate({id: 'recheck.storage.recheck', message: "Workers can find products, SDSs, the eyewash station and the spill kit in the new setup."}),
    how: [{tool: 'sdsRace'}, {tool: 'whatsWrong'}],
    where: ['safetyWalk'],
    by: translate({id: 'recheck.storage.by', message: "Within the week"}),
  },
  {
    id: 'gap',
    name: translate({id: 'recheck.gap.name', message: "Label or SDS gap found on a walk"}),
    desc: translate({id: 'recheck.gap.desc', message: "Unlabelled container, missing SDS, torn label"}),
    recheck: translate({id: 'recheck.gap.recheck', message: "The gap is fixed, and the crew knows how to prevent it."}),
    how: [{tool: 'photoCheck'}, {tool: 'talkItThrough'}],
    where: ['safetyWalk', 'flha'],
    by: translate({id: 'recheck.gap.by', message: "The same day"}),
  },
  {
    id: 'regular',
    name: translate({id: 'recheck.regular.name', message: "Regular check-in"}),
    desc: translate({id: 'recheck.regular.desc', message: "Nothing has changed, but time has passed"}),
    recheck: translate({id: 'recheck.regular.recheck', message: "Skills haven't faded since the last check."}),
    how: [
      {deck: translate({id: 'recheck.regular.deck', message: "Pull a random scenario card"})},
      {tool: 'flhaEntry'},
    ],
    where: ['tbt', 'flha'],
    by: translate({id: 'recheck.regular.by', message: "On a set schedule (for example, monthly)"}),
  },
];
