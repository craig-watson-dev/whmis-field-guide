/**
 * The eight cards shown on Resources > Scenario deck.
 *
 * Written by Kelly Haylock with Claude. To change a card, edit its English
 * wording here and its French wording in i18n/fr/code.json (same id).
 *
 * pictos: any id from src/data/pictograms.ts (the images in static/img/pictograms),
 *         or 'unknown' for a product with no label
 * where:  orientation | safetyWalk | tbt | pti | flha
 */

import {translate} from '@docusaurus/Translate';
import {pictograms} from './pictograms';
import type {WhereKey} from './proofMethods';

// Any pictogram on the Pictograms page, or 'unknown' for no label.
export type PictoKey = string;

// Every pictogram the site has, in the same order as the Pictograms page, then 'unknown'.
// The "Make your own card" form offers all of them.
export const pictoKeys: PictoKey[] = [...pictograms.map((p) => p.id), 'unknown'];

export const whereKeys: WhereKey[] = ['orientation', 'pti', 'tbt', 'flha', 'safetyWalk'];

export type ScenarioCard = {
  id: string;
  pictos: PictoKey[];
  where: WhereKey[];
  title: string;
  scenario: string;
  steps: string[];
  debrief: string;
  custom?: boolean;
};

export const scenarioCards: ScenarioCard[] = [
  {
    id: 'eyeSplash',
    pictos: ['flame', 'exclamation-mark'],
    where: ['tbt', 'pti'],
    title: translate({id: 'deck.eyeSplash.title', message: "Eye splash"}),
    scenario: translate({id: 'deck.eyeSplash.scenario', message: "You're pouring paint thinner into a sprayer and it splashes into your eye. What do you do, right now?"}),
    steps: [
      translate({id: 'deck.eyeSplash.step1', message: "Go straight to the eyewash station and start flushing with water. Keep going for at least 15 minutes, or longer if the SDS says so. Corrosive products often need longer."}),
      translate({id: 'deck.eyeSplash.step2', message: "Hold your eyelids open. Take out contact lenses if it's easy to do."}),
      translate({id: 'deck.eyeSplash.step3', message: "If it also splashed on your face or body, use the safety shower."}),
      translate({id: 'deck.eyeSplash.step4', message: "Call for first aid and check SDS section 4 for the product."}),
      translate({id: 'deck.eyeSplash.step5', message: "Report it to your foreman and the safety officer."}),
    ],
    debrief: translate({id: 'deck.eyeSplash.debrief', message: "Where is the nearest eyewash station from where we're standing?"}),
  },
  {
    id: 'mysteryPail',
    pictos: ['unknown'],
    where: ['safetyWalk', 'tbt'],
    title: translate({id: 'deck.mysteryPail.title', message: "The mystery pail"}),
    scenario: translate({id: 'deck.mysteryPail.scenario', message: "You find a pail of clear liquid by the door of the sea can. No label. A crewmate says it's probably de-icer."}),
    steps: [
      translate({id: 'deck.mysteryPail.step1', message: "Don't use it, and don't guess. If anyone is unsure, treat it as hazardous until it's identified."}),
      translate({id: 'deck.mysteryPail.step2', message: "Find out what it is from the person who filled it, and confirm it against the product they took it from."}),
      translate({id: 'deck.mysteryPail.step3', message: "Once it's identified, it gets a workplace label: product name, safe handling information and a reference to the SDS."}),
      translate({id: 'deck.mysteryPail.step4', message: "If nobody knows, set it aside and tell your supervisor."}),
    ],
    debrief: translate({id: 'deck.mysteryPail.debrief', message: "What three things go on a workplace label?"}),
  },
  {
    id: 'heater',
    pictos: ['flame', 'gas-cylinder'],
    where: ['safetyWalk', 'pti'],
    title: translate({id: 'deck.heater.title', message: "Heater in the sea can"}),
    scenario: translate({id: 'deck.heater.scenario', message: "It's minus 25. Someone has a propane heater running inside the closed sea can, right beside the solvent cans."}),
    steps: [
      translate({id: 'deck.heater.step1', message: "This is two dangers: fire or explosion from the flammables, and carbon monoxide building up in an enclosed space."}),
      translate({id: 'deck.heater.step2', message: "Get everyone out into fresh air first. Do not stay inside to shut off the heater or air the space out."}),
      translate({id: 'deck.heater.step3', message: "If anyone has a headache, dizziness or nausea, call for first aid and follow your site's emergency procedure. Those can be signs of carbon monoxide. Do not go back in."}),
      translate({id: 'deck.heater.step4', message: "Tell your foreman right away. Heaters don't belong in enclosed storage, and the space has to be made safe before anyone goes back in."}),
    ],
    debrief: translate({id: 'deck.heater.debrief', message: "Besides fire, what's the other danger of running a heater in an enclosed space?"}),
  },
  {
    id: 'hardener',
    pictos: ['corrosion', 'exclamation-mark'],
    where: ['tbt'],
    title: translate({id: 'deck.hardener.title', message: "Hardener on the floor"}),
    scenario: translate({id: 'deck.hardener.scenario', message: "A jug of epoxy hardener tips over and spreads across the floor of the work area."}),
    steps: [
      translate({id: 'deck.hardener.step1', message: "Keep others back."}),
      translate({id: 'deck.hardener.step2', message: "Put on the PPE from SDS section 8 before you go near it."}),
      translate({id: 'deck.hardener.step3', message: "Clean it up with the spill kit, following SDS section 6."}),
      translate({id: 'deck.hardener.step4', message: "Report the spill and restock the kit."}),
    ],
    debrief: translate({id: 'deck.hardener.debrief', message: "Where's the spill kit for this area, and what's in it?"}),
  },
  {
    id: 'noSds',
    pictos: ['unknown'],
    where: ['orientation', 'tbt'],
    title: translate({id: 'deck.noSds.title', message: "No SDS on site"}),
    scenario: translate({id: 'deck.noSds.scenario', message: "A subcontractor brings in a new concrete sealer. You check the binder and the app. No SDS."}),
    steps: [
      translate({id: 'deck.noSds.step1', message: "Don't use the product until the SDS is on site."}),
      translate({id: 'deck.noSds.step2', message: "Ask the subcontractor or your supervisor to get it from the supplier."}),
      translate({id: 'deck.noSds.step3', message: "Add it to the binder or app and tell the crew where it is."}),
    ],
    debrief: translate({id: 'deck.noSds.debrief', message: "Why does the SDS need to be on site before anyone uses a product?"}),
  },
  {
    id: 'tornLabel',
    pictos: ['corrosion'],
    where: ['safetyWalk'],
    title: translate({id: 'deck.tornLabel.title', message: "Label you can't read"}),
    scenario: translate({id: 'deck.tornLabel.scenario', message: "The label on a drum is torn and faded. You can see part of a pictogram, but not the product name."}),
    steps: [
      translate({id: 'deck.tornLabel.step1', message: "Don't use it."}),
      translate({id: 'deck.tornLabel.step2', message: "Flag it to the safety officer."}),
      translate({id: 'deck.tornLabel.step3', message: "The drum gets a new supplier label or a workplace label before anyone uses it."}),
    ],
    debrief: translate({id: 'deck.tornLabel.debrief', message: "What would you do if this was the only drum and the crew was waiting on it?"}),
  },
  {
    id: 'acidSkin',
    pictos: ['corrosion'],
    where: ['pti', 'tbt'],
    title: translate({id: 'deck.acidSkin.title', message: "Acid on the skin"}),
    scenario: translate({id: 'deck.acidSkin.scenario', message: "A worker cleaning concrete gets acid cleaner on their forearm. It's starting to sting."}),
    steps: [
      translate({id: 'deck.acidSkin.step1', message: "Remove contaminated clothing or gloves."}),
      translate({id: 'deck.acidSkin.step2', message: "Rinse the skin right away with lots of running water. Use the safety shower if a large area is affected."}),
      translate({id: 'deck.acidSkin.step3', message: "Keep rinsing for as long as SDS section 4 directs. For corrosives this is often 15 minutes or more."}),
      translate({id: 'deck.acidSkin.step4', message: "Call for first aid."}),
      translate({id: 'deck.acidSkin.step5', message: "Report it, and check whether the PPE was right for the task."}),
    ],
    debrief: translate({id: 'deck.acidSkin.debrief', message: "What PPE does SDS section 8 call for with this cleaner?"}),
  },
  {
    id: 'dizzy',
    pictos: ['health-hazard', 'exclamation-mark'],
    where: ['tbt', 'flha'],
    title: translate({id: 'deck.dizzy.title', message: "Dizzy crewmate"}),
    scenario: translate({id: 'deck.dizzy.scenario', message: "Your crewmate has been using a solvent in a tight, poorly ventilated room. They say they feel dizzy and sick."}),
    steps: [
      translate({id: 'deck.dizzy.step1', message: "Stop the work."}),
      translate({id: 'deck.dizzy.step2', message: "If the room is a confined space, don't go in. Call for trained rescue under the site's confined space plan."}),
      translate({id: 'deck.dizzy.step3', message: "If it's not a confined space and it's safe for you, help them out to fresh air. Don't become a second patient."}),
      translate({id: 'deck.dizzy.step4', message: "Call for first aid and give them the product name or SDS."}),
      translate({id: 'deck.dizzy.step5', message: "Fix the ventilation before anyone goes back in."}),
    ],
    debrief: translate({id: 'deck.dizzy.debrief', message: "How would you know if this room counts as a confined space on our site?"}),
  },
];
