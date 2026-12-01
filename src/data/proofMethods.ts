/**
 * The nine methods shown on Resources > Pick your proof.
 *
 * Written by Kelly Haylock with Claude. To change a method, edit its English
 * wording here and its French wording in i18n/fr/code.json (same id).
 *
 * suits: lowLit | eal | shortTime | experienced
 * where: orientation | safetyWalk | tbt | pti | flha
 */

import {translate} from '@docusaurus/Translate';

export type SuitsKey = 'lowLit' | 'eal' | 'shortTime' | 'experienced';
export type WhereKey = 'orientation' | 'safetyWalk' | 'tbt' | 'pti' | 'flha';
export type IconKey =
  | 'magnifier' | 'binder' | 'gloves' | 'flashlight' | 'radio'
  | 'speech' | 'phone' | 'clipboard' | 'pencil';

export type ProofMethod = {
  id: string;
  icon: IconKey;
  suits: SuitsKey[];
  where: WhereKey[];
  name: string;
  what: string;
  steps: string[];
  meets: string;
  coach: string;
  retrain: string;
};

export const suitsLabels: Record<SuitsKey, string> = {
  lowLit: translate({id: 'proof.suits.lowLit', message: "Low literacy"}),
  eal: translate({id: 'proof.suits.eal', message: "English as an additional language"}),
  shortTime: translate({id: 'proof.suits.shortTime', message: "Short on time"}),
  experienced: translate({id: 'proof.suits.experienced', message: "Experienced crew"}),
};

export const whereLabels: Record<WhereKey, string> = {
  orientation: translate({id: 'proof.where.orientation', message: "Orientation"}),
  safetyWalk: translate({id: 'proof.where.safetyWalk', message: "Safety walk"}),
  tbt: translate({id: 'proof.where.tbtFull', message: "Toolbox talk (TBT)"}),
  pti: translate({id: 'proof.where.ptiFull', message: "Pre-task instruction (PTI)"}),
  flha: translate({id: 'proof.where.flhaFull', message: "Field level hazard assessment (FLHA)"}),
};

export const proofMethods: ProofMethod[] = [
  {
    id: 'labelHunt',
    icon: 'magnifier',
    suits: ['lowLit', 'eal', 'shortTime'],
    where: ['orientation', 'safetyWalk'],
    name: translate({id: 'proof.labelHunt.name', message: "Label hunt"}),
    what: translate({id: 'proof.labelHunt.what', message: "The worker finds three products in the sea can or work area and explains each pictogram out loud: what the hazard is and what PPE it calls for."}),
    steps: [
      translate({id: 'proof.labelHunt.step1', message: "Pick three real products from your site, including one with a workplace label."}),
      translate({id: 'proof.labelHunt.step2', message: "Ask the worker to point to each pictogram and say what it means in their own words."}),
      translate({id: 'proof.labelHunt.step3', message: "Let them answer by pointing to the PPE, or with help from a crewmate who shares their language."}),
    ],
    meets: translate({id: 'proof.labelHunt.meets', message: "Names hazard and PPE for all three."}),
    coach: translate({id: 'proof.labelHunt.coach', message: "Gets two of three: coach on the spot."}),
    retrain: translate({id: 'proof.labelHunt.retrain', message: "Can't read the labels: pair with a buddy and re-check tomorrow."}),
  },
  {
    id: 'sdsRace',
    icon: 'binder',
    suits: ['shortTime', 'experienced'],
    where: ['orientation', 'tbt'],
    name: translate({id: 'proof.sdsRace.name', message: "SDS race"}),
    what: translate({id: 'proof.sdsRace.what', message: "Name a product on site and time how long it takes the worker to find its SDS and point to the first aid and PPE sections."}),
    steps: [
      translate({id: 'proof.sdsRace.step1', message: "Name a product the crew uses this week."}),
      translate({id: 'proof.sdsRace.step2', message: "Worker finds the SDS (binder or app) and points to section 4 (first aid) and section 8 (PPE)."}),
      translate({id: 'proof.sdsRace.step3', message: "Make it a crew challenge at the TBT to keep it light."}),
    ],
    meets: translate({id: 'proof.sdsRace.meets', message: "Finds it and both sections in under two minutes."}),
    coach: translate({id: 'proof.sdsRace.coach', message: "Finds the SDS but not the sections: show where they are."}),
    retrain: translate({id: 'proof.sdsRace.retrain', message: "Can't find the SDS: walk them to it and re-check at the next TBT."}),
  },
  {
    id: 'showMe',
    icon: 'gloves',
    suits: ['lowLit', 'eal'],
    where: ['pti'],
    name: translate({id: 'proof.showMe.name', message: "Show me"}),
    what: translate({id: 'proof.showMe.what', message: "The worker shows and puts on the PPE they would wear for a named product, instead of describing it."}),
    steps: [
      translate({id: 'proof.showMe.step1', message: "Hold up a product used on today's task."}),
      translate({id: 'proof.showMe.step2', message: "Ask the worker to pick and put on the right PPE from the crib."}),
      translate({id: 'proof.showMe.step3', message: "Ask one follow-up: what if it splashed?"}),
    ],
    meets: translate({id: 'proof.showMe.meets', message: "Right PPE, worn correctly."}),
    coach: translate({id: 'proof.showMe.coach', message: "Right PPE, worn wrong: fix it together."}),
    retrain: translate({id: 'proof.showMe.retrain', message: "Wrong PPE: stop, coach, and check before the task starts."}),
  },
  {
    id: 'whatsWrong',
    icon: 'flashlight',
    suits: ['lowLit', 'eal', 'experienced'],
    where: ['safetyWalk', 'tbt'],
    name: translate({id: 'proof.whatsWrong.name', message: "What's wrong here?"}),
    what: translate({id: 'proof.whatsWrong.what', message: "The worker walks a staged area and calls out the problems: an unlabelled jug, a torn label, a heater near solvents."}),
    steps: [
      translate({id: 'proof.whatsWrong.step1', message: "Stage four to six problems in a storage area (about five minutes)."}),
      translate({id: 'proof.whatsWrong.step2', message: "Workers walk it in pairs and call out what they see."}),
      translate({id: 'proof.whatsWrong.step3', message: "Debrief: what did you spot, what's the risk, what would you do?"}),
    ],
    meets: translate({id: 'proof.whatsWrong.meets', message: "Finds most problems and says how to fix them."}),
    coach: translate({id: 'proof.whatsWrong.coach', message: "Finds some: walk the rest together."}),
    retrain: translate({id: 'proof.whatsWrong.retrain', message: "Finds few: re-walk with a buddy this week."}),
  },
  {
    id: 'talkItThrough',
    icon: 'radio',
    suits: ['lowLit', 'eal', 'shortTime'],
    where: ['tbt'],
    name: translate({id: 'proof.talkItThrough.name', message: "Talk it through"}),
    what: translate({id: 'proof.talkItThrough.what', message: "The worker answers a short scenario out loud: \"This splashed in your eye. What do you do?\""}),
    steps: [
      translate({id: 'proof.talkItThrough.step1', message: "Read one scenario card aloud."}),
      translate({id: 'proof.talkItThrough.step2', message: "Worker answers in their own words, with no writing."}),
      translate({id: 'proof.talkItThrough.step3', message: "Ask \"why?\" once to check understanding, not memory."}),
    ],
    meets: translate({id: 'proof.talkItThrough.meets', message: "Safe, correct steps in order."}),
    coach: translate({id: 'proof.talkItThrough.coach', message: "Mostly right, misses a step: talk it through."}),
    retrain: translate({id: 'proof.talkItThrough.retrain', message: "Unsafe answer: coach now and repeat the scenario next TBT."}),
  },
  {
    id: 'teachBack',
    icon: 'speech',
    suits: ['lowLit', 'eal', 'shortTime'],
    where: ['orientation', 'pti'],
    name: translate({id: 'proof.teachBack.name', message: "Teach-back"}),
    what: translate({id: 'proof.teachBack.what', message: "After you explain a product or show its label, the worker explains it back in their own words: the hazard, the PPE, and what to do if something goes wrong. You are checking how well you explained it, not testing the worker."}),
    steps: [
      translate({id: 'proof.teachBack.step1', message: "Explain or demonstrate one product in plain language."}),
      translate({id: 'proof.teachBack.step2', message: "Ask \"Tell me in your own words what you'll do with this,\" not \"Do you understand?\""}),
      translate({id: 'proof.teachBack.step3', message: "If something is missed, explain it a different way and ask again."}),
    ],
    meets: translate({id: 'proof.teachBack.meets', message: "Explains hazard, PPE and response correctly."}),
    coach: translate({id: 'proof.teachBack.coach', message: "Misses one point: re-explain differently and ask again."}),
    retrain: translate({id: 'proof.teachBack.retrain', message: "Can't explain it back: try pictures or a demonstration, then repeat."}),
  },
  {
    id: 'photoCheck',
    icon: 'phone',
    suits: ['lowLit', 'eal', 'experienced'],
    where: ['safetyWalk'],
    name: translate({id: 'proof.photoCheck.name', message: "Photo check"}),
    what: translate({id: 'proof.photoCheck.what', message: "The worker takes a phone photo of a workplace label they made for a decanted product."}),
    steps: [
      translate({id: 'proof.photoCheck.step1', message: "When a product is decanted, the worker labels it."}),
      translate({id: 'proof.photoCheck.step2', message: "They show the photo, or the container, at the next safety walk."}),
      translate({id: 'proof.photoCheck.step3', message: "Use good examples (with permission) at the next TBT."}),
    ],
    meets: translate({id: 'proof.photoCheck.meets', message: "Label has product name, safe handling information and an SDS reference."}),
    coach: translate({id: 'proof.photoCheck.coach', message: "Missing one item: fix it on the spot."}),
    retrain: translate({id: 'proof.photoCheck.retrain', message: "No label: stop use until it's labelled, then coach."}),
  },
  {
    id: 'buddyCheck',
    icon: 'clipboard',
    suits: ['shortTime', 'experienced'],
    where: ['orientation'],
    name: translate({id: 'proof.buddyCheck.name', message: "Buddy check"}),
    what: translate({id: 'proof.buddyCheck.what', message: "In the first week, an experienced worker watches a new worker do WHMIS tasks during real work and signs off on a simple checklist."}),
    steps: [
      translate({id: 'proof.buddyCheck.step1', message: "Give the buddy a short checklist of three to five tasks."}),
      translate({id: 'proof.buddyCheck.step2', message: "Buddy watches during real work in the first week."}),
      translate({id: 'proof.buddyCheck.step3', message: "Safety officer reviews sign-offs and spot-checks a few."}),
    ],
    meets: translate({id: 'proof.buddyCheck.meets', message: "All tasks signed off."}),
    coach: translate({id: 'proof.buddyCheck.coach', message: "One or two open: buddy coaches and re-checks."}),
    retrain: translate({id: 'proof.buddyCheck.retrain', message: "Several open: safety officer steps in."}),
  },
  {
    id: 'flhaEntry',
    icon: 'pencil',
    suits: ['shortTime', 'lowLit'],
    where: ['flha'],
    name: translate({id: 'proof.flhaEntry.name', message: "FLHA entry"}),
    what: translate({id: 'proof.flhaEntry.what', message: "On the FLHA the worker writes, or tells the foreman, which hazardous products are in their area today and where the SDS is."}),
    steps: [
      translate({id: 'proof.flhaEntry.step1', message: "Add one line to the FLHA card."}),
      translate({id: 'proof.flhaEntry.step2', message: "The worker can write it or say it to the foreman."}),
      translate({id: 'proof.flhaEntry.step3', message: "Spot-check a few FLHAs on your safety walk."}),
    ],
    meets: translate({id: 'proof.flhaEntry.meets', message: "Names the products and the SDS location."}),
    coach: translate({id: 'proof.flhaEntry.coach', message: "Names products but not the SDS location: show them."}),
    retrain: translate({id: 'proof.flhaEntry.retrain', message: "Blank or wrong: coach at the work area."}),
  },
];
