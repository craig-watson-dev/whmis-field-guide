/**
 * Spot the hazards in the sea can: 17 places in the drawing, 24 mistakes.
 *
 * Each place (slot) can be drawn right, or drawn with one of its mistakes.
 * A game picks six places to be wrong and one right place to find.
 * The first game is always Kelly Haylock's original six.
 *
 * The six mistakes marked "Kelly" were written by Kelly Haylock with Claude.
 * The other eighteen, and the "what's right" lines, were drafted by Claude
 * and must be checked by the team before the guide is submitted.
 *
 * To change wording, edit the English here and the French in
 * i18n/fr/code.json (same id).
 *
 * x, y, r: centre and radius of the ring on the 800 by 470 drawing.
 */

import {translate} from '@docusaurus/Translate';

export type Spot = {x: number; y: number; r: number};

export type Mistake = {
  id: string;
  title: string;
  wrong: string;
  why: string;
  use: string;
  hint: string;
  spot?: Spot; // only when the ring sits somewhere other than the slot's usual place
};

export type Slot = {
  id: string;
  place: string; // what a screen reader hears. It names the object, not the problem.
  spot: Spot;
  right?: string; // what is right about it. Left out where "right" is an empty space.
  rightUse?: string;
  rightSpot?: Spot;
  mistakes: Mistake[];
};

export const rightTitle = translate({id: 'seacan.gasoline.title', message: "This one's done right"});
export const rightWhy = translate({id: 'seacan.gasoline.why', message: "Noticing what's right matters too. Call it out on your walk."});

export const slots: Slot[] = [
  {
    id: 'jug',
    place: translate({id: 'seacan.place.jug', message: "Container, top shelf, far left"}),
    spot: {x: 78, y: 112, r: 40},
    right: translate({id: 'seacan.right.jug', message: "The jug has a workplace label: product name, safe handling information and a reference to the SDS."}),
    mistakes: [
      {
        id: 'jugNoLabel', // Kelly
        title: translate({id: 'seacan.jug.title', message: "Unlabelled jug"}),
        wrong: translate({id: 'seacan.jug.wrong', message: "Someone decanted a product into a plain jug with no workplace label."}),
        why: translate({id: 'seacan.jug.why', message: "Nobody can tell what's inside, how to handle it or which SDS applies."}),
        use: translate({id: 'seacan.jug.use', message: "Use it for a \"Photo check\": the worker makes a workplace label for the jug and shows you."}),
        hint: translate({id: 'seacan.jug.hint', message: "Look for a container with nothing on it at all."}),
      },
      {
        id: 'drinkBottle',
        title: translate({id: 'seacan.drinkBottle.title', message: "Product in a drink bottle"}),
        wrong: translate({id: 'seacan.drinkBottle.wrong', message: "Someone poured a product into a pop bottle. There is no workplace label."}),
        why: translate({id: 'seacan.drinkBottle.why', message: "A drink bottle tells people it is safe to drink. Nobody can tell what's inside or which SDS applies."}),
        use: translate({id: 'seacan.drinkBottle.use', message: "Use it for a \"Talk it through\": what would you do if you found this on your site?"}),
        hint: translate({id: 'seacan.drinkBottle.hint', message: "Something on the top shelf looks like a drink, but it isn't one."}),
      },
    ],
  },
  {
    id: 'cupSpot',
    place: translate({id: 'seacan.place.cupSpot', message: "Top shelf, beside the solvent cans"}),
    spot: {x: 258, y: 118, r: 36},
    mistakes: [
      {
        id: 'coffee', // Kelly
        title: translate({id: 'seacan.coffee.title', message: "Coffee cup next to solvents"}),
        wrong: translate({id: 'seacan.coffee.wrong', message: "A drink is sitting on the shelf beside cans marked with flame and health hazard pictograms."}),
        why: translate({id: 'seacan.coffee.why', message: "Eating and drinking around chemicals risks swallowing residue."}),
        use: translate({id: 'seacan.coffee.use', message: "A good \"Talk it through\" prompt: where should food and drinks go on site?"}),
        hint: translate({id: 'seacan.coffee.hint', message: "Something on the top shelf doesn't belong in a chemical storage area."}),
      },
      {
        id: 'lunch',
        title: translate({id: 'seacan.lunch.title', message: "Lunch in the storage area"}),
        wrong: translate({id: 'seacan.lunch.wrong', message: "A lunch box and a water bottle are sitting on the shelf beside the solvent cans."}),
        why: translate({id: 'seacan.lunch.why', message: "Food and drinks kept with chemicals can pick up residue from hands, shelves and spills."}),
        use: translate({id: 'seacan.lunch.use', message: "A good \"Talk it through\" prompt: where is the clean place to eat on this site?"}),
        hint: translate({id: 'seacan.lunch.hint', message: "Something on the top shelf belongs in the lunch room."}),
      },
    ],
  },
  {
    id: 'cleaner',
    place: translate({id: 'seacan.place.cleaner', message: "Cleaner can, top shelf, middle"}),
    spot: {x: 335, y: 112, r: 38},
    right: translate({id: 'seacan.right.cleaner', message: "The can has a complete supplier label, in English and French."}),
    mistakes: [
      {
        id: 'scribble',
        title: translate({id: 'seacan.scribble.title', message: "Workplace label with only a name"}),
        wrong: translate({id: 'seacan.scribble.wrong', message: "A piece of tape on the can has one handwritten word and nothing else."}),
        why: translate({id: 'seacan.scribble.why', message: "A workplace label needs the product name, safe handling information and a reference to the SDS. A name alone doesn't tell anyone how to handle it."}),
        use: translate({id: 'seacan.scribble.use', message: "Use it for a \"Photo check\": the worker fixes the label and shows you."}),
        hint: translate({id: 'seacan.scribble.hint', message: "One label on the top shelf is handwritten. Is it complete?"}),
      },
      {
        id: 'oneLanguage',
        title: translate({id: 'seacan.oneLanguage.title', message: "Supplier label in one language only"}),
        wrong: translate({id: 'seacan.oneLanguage.wrong', message: "The label on this can is in English only. Every other supplier label here is in English and French."}),
        why: translate({id: 'seacan.oneLanguage.why', message: "In Canada a supplier label must be in both English and French. A worker who reads one language better than the other loses the hazard information."}),
        use: translate({id: 'seacan.oneLanguage.use', message: "Add it to a \"Label hunt\": can the crew spot what is missing?"}),
        hint: translate({id: 'seacan.oneLanguage.hint', message: "Compare the labels on the top shelf. One has fewer words than the others."}),
      },
      {
        id: 'paintedOver',
        title: translate({id: 'seacan.paintedOver.title', message: "Label covered in paint"}),
        wrong: translate({id: 'seacan.paintedOver.wrong', message: "Paint has run down the can and covered most of the label."}),
        why: translate({id: 'seacan.paintedOver.why', message: "A label that can't be read is the same as no label. It must be cleaned or replaced before anyone uses the product."}),
        use: translate({id: 'seacan.paintedOver.use', message: "Ask the crew: \"What do you do when you can't read a label?\""}),
        hint: translate({id: 'seacan.paintedOver.hint', message: "One can on the top shelf has something spilled over its label."}),
      },
    ],
  },
  {
    id: 'acid',
    place: translate({id: 'seacan.place.acid', message: "Acid cleaner jug"}),
    spot: {x: 410, y: 112, r: 38},
    right: translate({id: 'seacan.right.acid', message: "The corrosive jug is on the lower shelf, below eye level."}),
    rightSpot: {x: 172, y: 240, r: 38},
    mistakes: [
      {
        id: 'acidHigh',
        title: translate({id: 'seacan.acidHigh.title', message: "Corrosive stored up high"}),
        wrong: translate({id: 'seacan.acidHigh.wrong', message: "A jug with the corrosion pictogram is on the top shelf, above eye level."}),
        why: translate({id: 'seacan.acidHigh.why', message: "If it tips or leaks when someone reaches for it, the product can fall onto their face and eyes. Corrosive liquids are safer on a low shelf."}),
        use: translate({id: 'seacan.acidHigh.use', message: "Pair it with a \"Show me\": where would you put this jug, and what PPE would you wear to move it?"}),
        hint: translate({id: 'seacan.acidHigh.hint', message: "Look at what is stored highest. Should it be there?"}),
      },
    ],
  },
  {
    id: 'binder',
    place: translate({id: 'seacan.place.binder', message: "Red SDS binder, top shelf, right"}),
    spot: {x: 500, y: 104, r: 58},
    right: translate({id: 'seacan.right.binder', message: "The SDS binder is where the crew can reach it, with nothing piled on it."}),
    rightSpot: {x: 500, y: 128, r: 54},
    mistakes: [
      {
        id: 'epoxy', // Kelly
        title: translate({id: 'seacan.binder.title', message: "SDS binder missing the new epoxy"}),
        wrong: translate({id: 'seacan.binder.wrong', message: "The subcontractor's new epoxy is sitting on top of the binder, not in it."}),
        why: translate({id: 'seacan.binder.why', message: "If someone is exposed, the first aid and PPE information isn't where crews will look."}),
        use: translate({id: 'seacan.binder.use', message: "Run an \"SDS hunt\" for the new product at the next TBT."}),
        hint: translate({id: 'seacan.binder.hint', message: "Check whether every product has its paperwork where it should be."}),
      },
    ],
  },
  {
    id: 'thinner',
    place: translate({id: 'seacan.place.thinner', message: "Paint thinner can, lower shelf, left"}),
    spot: {x: 85, y: 230, r: 48},
    right: translate({id: 'seacan.right.thinner', message: "The paint thinner can is closed and has its full label."}),
    mistakes: [
      {
        id: 'openCan', // Kelly
        title: translate({id: 'seacan.openCan.title', message: "Open can, no lid"}),
        wrong: translate({id: 'seacan.openCan.wrong', message: "Paint thinner is left open on the shelf."}),
        why: translate({id: 'seacan.openCan.why', message: "Flammable vapours build up in a closed sea can, and an open can spills easily."}),
        use: translate({id: 'seacan.openCan.use', message: "During the walk debrief, ask: \"What's the risk in an enclosed space like this?\""}),
        hint: translate({id: 'seacan.openCan.hint', message: "Look for vapour rising from the lower shelf."}),
      },
      {
        id: 'leak',
        title: translate({id: 'seacan.leak.title', message: "Leaking can"}),
        wrong: translate({id: 'seacan.leak.wrong', message: "Paint thinner is dripping from the can and has pooled on the shelf."}),
        why: translate({id: 'seacan.leak.why', message: "A leak spreads flammable liquid and vapour, and someone will put a hand in it. The can needs to be dealt with and the spill cleaned up."}),
        use: translate({id: 'seacan.leak.use', message: "Use it for an \"SDS hunt\": find section 6 and say how to clean this up."}),
        hint: translate({id: 'seacan.leak.hint', message: "Look for something dripping on the lower shelf."}),
        spot: {x: 85, y: 240, r: 54},
      },
    ],
  },
  {
    id: 'gasoline',
    place: translate({id: 'seacan.place.gasoline', message: "Red gasoline can, lower shelf"}),
    spot: {x: 300, y: 236, r: 64},
    right: translate({id: 'seacan.gasoline.wrong', message: "The gasoline can has a complete supplier label: product name, pictograms and the signal word DANGER."}), // Kelly
    rightUse: translate({id: 'seacan.gasoline.use', message: "Use it as the good example in a \"Label hunt.\""}), // Kelly
    rightSpot: {x: 264, y: 236, r: 48},
    mistakes: [
      {
        id: 'oxidizer',
        title: translate({id: 'seacan.oxidizer.title', message: "Oxidizer beside the gasoline"}),
        wrong: translate({id: 'seacan.oxidizer.wrong', message: "A can with the flame over circle pictogram is stored right beside the gasoline."}),
        why: translate({id: 'seacan.oxidizer.why', message: "Oxidizers can make a fire start more easily and burn harder. They should be kept away from flammable products."}),
        use: translate({id: 'seacan.oxidizer.use', message: "Pair it with a \"Label hunt\": which two pictograms should not be neighbours?"}),
        hint: translate({id: 'seacan.oxidizer.hint', message: "Two cans on the lower shelf have different fire pictograms. Should they be together?"}),
      },
    ],
  },
  {
    id: 'spillKit',
    place: translate({id: 'seacan.place.spillKit', message: "Spill kit, lower shelf"}),
    spot: {x: 415, y: 238, r: 46},
    right: translate({id: 'seacan.right.spillKit', message: "The spill kit is closed, labelled and stocked."}),
    mistakes: [
      {
        id: 'emptyKit',
        title: translate({id: 'seacan.emptyKit.title', message: "Empty spill kit"}),
        wrong: translate({id: 'seacan.emptyKit.wrong', message: "The spill kit bin is open and there is nothing in it."}),
        why: translate({id: 'seacan.emptyKit.why', message: "When something spills, the crew will reach for this first. An empty kit turns a small spill into a bigger one."}),
        use: translate({id: 'seacan.emptyKit.use', message: "A good \"Talk it through\" prompt: who restocks the kit after it is used?"}),
        hint: translate({id: 'seacan.emptyKit.hint', message: "Check the emergency supplies on the lower shelf."}),
      },
    ],
  },
  {
    id: 'pail',
    place: translate({id: 'seacan.place.pail', message: "Pail, lower shelf, right"}),
    spot: {x: 505, y: 242, r: 40},
    right: translate({id: 'seacan.right.pail', message: "The waste pail has a lid and a workplace label."}),
    mistakes: [
      {
        id: 'wastePail',
        title: translate({id: 'seacan.wastePail.title', message: "Waste pail with no label"}),
        wrong: translate({id: 'seacan.wastePail.wrong', message: "An open pail of mixed liquid waste has no label and no lid."}),
        why: translate({id: 'seacan.wastePail.why', message: "Waste is still a hazardous product. Nobody can tell what was poured in, how to handle it or how to get rid of it."}),
        use: translate({id: 'seacan.wastePail.use', message: "Use it for a \"Photo check\": the worker labels the pail and shows you."}),
        hint: translate({id: 'seacan.wastePail.hint', message: "Something on the lower shelf is open and holds a liquid nobody has named."}),
      },
    ],
  },
  {
    id: 'drum',
    place: translate({id: 'seacan.place.drum', message: "Green drum, floor, left"}),
    spot: {x: 90, y: 384, r: 62},
    right: translate({id: 'seacan.right.drum', message: "The drum is closed and its label is whole."}),
    mistakes: [
      {
        id: 'torn', // Kelly
        title: translate({id: 'seacan.drum.title', message: "Torn, unreadable supplier label"}),
        wrong: translate({id: 'seacan.drum.wrong', message: "The drum's label is ripped: part of the pictogram and the signal word are gone."}),
        why: translate({id: 'seacan.drum.why', message: "Workers can't confirm what it is or how to handle it. A label that can't be read must be replaced with a supplier label or a workplace label before anyone uses the product."}),
        use: translate({id: 'seacan.drum.use', message: "Ask the crew: \"What do you do when you can't read a label?\" (Don't use it; flag it to the safety officer.) Then do a \"Label hunt.\""}),
        hint: translate({id: 'seacan.drum.hint', message: "Check the floor. Is every label complete?"}),
      },
      {
        id: 'funnel',
        title: translate({id: 'seacan.funnel.title', message: "Funnel left in the drum"}),
        wrong: translate({id: 'seacan.funnel.wrong', message: "The drum has been left open with a funnel sitting in it."}),
        why: translate({id: 'seacan.funnel.why', message: "An open drum lets vapour out and dirt in, and it spills if it is knocked. Containers should be closed when nobody is using them."}),
        use: translate({id: 'seacan.funnel.use', message: "During the walk debrief, ask: \"Who used this last, and what should they have done?\""}),
        hint: translate({id: 'seacan.funnel.hint', message: "Check the floor. Is every container closed?"}),
        spot: {x: 90, y: 370, r: 66},
      },
    ],
  },
  {
    id: 'heater',
    place: translate({id: 'seacan.place.heater', message: "Floor, beside the cans"}),
    spot: {x: 248, y: 386, r: 68},
    mistakes: [
      {
        id: 'heaterOn', // Kelly
        title: translate({id: 'seacan.heater.title', message: "Propane heater near solvents"}),
        wrong: translate({id: 'seacan.heater.wrong', message: "A running heater sits beside cans with flame pictograms."}),
        why: translate({id: 'seacan.heater.why', message: "An ignition source this close to flammables is a fire and explosion risk. In an enclosed space, it's also a carbon monoxide risk."}),
        use: translate({id: 'seacan.heater.use', message: "Pair it with a \"Show me\": which pictogram warns about this, and where should the heater go?"}),
        hint: translate({id: 'seacan.heater.hint', message: "Look for heat near anything with a flame pictogram."}),
      },
      {
        id: 'aerosols',
        title: translate({id: 'seacan.aerosols.title', message: "Aerosol cans beside the heater"}),
        wrong: translate({id: 'seacan.aerosols.wrong', message: "Spray cans are sitting on the floor next to a running heater."}),
        why: translate({id: 'seacan.aerosols.why', message: "Aerosol cans are under pressure and most are flammable. Heat can make them burst."}),
        use: translate({id: 'seacan.aerosols.use', message: "Pair it with a \"Show me\": which pictograms on these cans warn about heat?"}),
        hint: translate({id: 'seacan.aerosols.hint', message: "Look for heat near anything under pressure."}),
        spot: {x: 270, y: 386, r: 78},
      },
    ],
  },
  {
    id: 'rags',
    place: translate({id: 'seacan.place.rags', message: "Rags, floor, middle"}),
    spot: {x: 462, y: 412, r: 40},
    right: translate({id: 'seacan.right.rags', message: "Used rags are in a closed metal container."}),
    mistakes: [
      {
        id: 'ragPile',
        title: translate({id: 'seacan.ragPile.title', message: "Solvent rags in an open pile"}),
        wrong: translate({id: 'seacan.ragPile.wrong', message: "Used rags soaked with solvent are piled on the floor."}),
        why: translate({id: 'seacan.ragPile.why', message: "Soaked rags give off flammable vapour, and some products can make a pile of rags heat up and catch fire on its own. They belong in a closed metal container."}),
        use: translate({id: 'seacan.ragPile.use', message: "A good \"Talk it through\" prompt: where do used rags go at the end of the task?"}),
        hint: translate({id: 'seacan.ragPile.hint', message: "Check the floor for something that should be in a closed bin."}),
      },
    ],
  },
  {
    id: 'floor',
    place: translate({id: 'seacan.place.floor', message: "Floor, right of the shelves"}),
    spot: {x: 566, y: 432, r: 34},
    mistakes: [
      {
        id: 'puddle',
        title: translate({id: 'seacan.puddle.title', message: "Spill left on the floor"}),
        wrong: translate({id: 'seacan.puddle.wrong', message: "There is a puddle on the floor, and someone has already walked through it."}),
        why: translate({id: 'seacan.puddle.why', message: "Nobody knows what it is, it is being tracked around on boots, and it is a slip hazard."}),
        use: translate({id: 'seacan.puddle.use', message: "Use it for a \"Talk it through\": you find this at the start of your shift. What do you do first?"}),
        hint: translate({id: 'seacan.puddle.hint', message: "Look at the floor on the right side."}),
      },
    ],
  },
  {
    id: 'cylinder',
    place: translate({id: 'seacan.place.cylinder', message: "Gas cylinder, right wall"}),
    spot: {x: 648, y: 366, r: 62},
    right: translate({id: 'seacan.right.cylinder', message: "The gas cylinder is upright, chained and capped."}),
    mistakes: [
      {
        id: 'loose',
        title: translate({id: 'seacan.loose.title', message: "Gas cylinder not secured"}),
        wrong: translate({id: 'seacan.loose.wrong', message: "A gas cylinder is standing free, with no chain and no cap over the valve."}),
        why: translate({id: 'seacan.loose.why', message: "If it falls and the valve breaks off, the cylinder can take off like a rocket. Cylinders are stored upright, secured, with the cap on."}),
        use: translate({id: 'seacan.loose.use', message: "Pair it with a \"Show me\": how should this cylinder be stored?"}),
        hint: translate({id: 'seacan.loose.hint', message: "Something tall by the right wall could fall over."}),
      },
    ],
  },
  {
    id: 'eyewash',
    place: translate({id: 'seacan.place.eyewash', message: "Eyewash station, right wall"}),
    spot: {x: 742, y: 330, r: 56},
    right: translate({id: 'seacan.right.eyewash', message: "The eyewash station is clear and easy to reach."}),
    rightSpot: {x: 742, y: 262, r: 44},
    mistakes: [
      {
        id: 'blocked',
        title: translate({id: 'seacan.blocked.title', message: "Eyewash station blocked"}),
        wrong: translate({id: 'seacan.blocked.wrong', message: "Boxes are stacked in front of the eyewash station."}),
        why: translate({id: 'seacan.blocked.why', message: "Someone with a chemical in their eyes can't see well and has seconds to start rinsing. They need a clear path to the eyewash."}),
        use: translate({id: 'seacan.blocked.use', message: "Ask the crew: \"Where is the nearest eyewash station from here, and is the way to it clear?\""}),
        hint: translate({id: 'seacan.blocked.hint', message: "Find the emergency equipment on the right wall. Can you reach it?"}),
      },
    ],
  },
  {
    id: 'extinguisher',
    place: translate({id: 'seacan.place.extinguisher', message: "Fire extinguisher bracket, right wall"}),
    spot: {x: 648, y: 196, r: 46},
    right: translate({id: 'seacan.right.extinguisher', message: "The fire extinguisher is on its bracket, under its sign."}),
    mistakes: [
      {
        id: 'noExtinguisher',
        title: translate({id: 'seacan.noExtinguisher.title', message: "Fire extinguisher missing"}),
        wrong: translate({id: 'seacan.noExtinguisher.wrong', message: "The bracket under the fire extinguisher sign is empty."}),
        why: translate({id: 'seacan.noExtinguisher.why', message: "This sea can holds flammable products. If a fire starts, the extinguisher has to be where the sign says it is."}),
        use: translate({id: 'seacan.noExtinguisher.use', message: "On your next safety walk, check every bracket, and add a missing one to your re-check list."}),
        hint: translate({id: 'seacan.noExtinguisher.hint', message: "A sign on the right wall points at something that isn't there."}),
      },
    ],
  },
  {
    id: 'vent',
    place: translate({id: 'seacan.place.vent', message: "Vent, right wall, top"}),
    spot: {x: 740, y: 82, r: 44},
    right: translate({id: 'seacan.right.vent', message: "The vent is open and clear."}),
    mistakes: [
      {
        id: 'covered',
        title: translate({id: 'seacan.covered.title', message: "Vent covered over"}),
        wrong: translate({id: 'seacan.covered.wrong', message: "Cardboard has been taped over the vent."}),
        why: translate({id: 'seacan.covered.why', message: "Vapour from the products builds up in a closed sea can. The vent is there to let it out."}),
        use: translate({id: 'seacan.covered.use', message: "During the walk debrief, ask: \"Why would someone cover a vent in winter, and what is the risk?\""}),
        hint: translate({id: 'seacan.covered.hint', message: "Look high on the right wall."}),
      },
    ],
  },
];

// A game: which mistake each wrong place shows, and which right place can be found.
export type Game = {wrong: Record<string, string>; right: string};

// Kelly Haylock's original six, and her gasoline can as the one done right.
export const firstGame: Game = {
  wrong: {jug: 'jugNoLabel', cupSpot: 'coffee', binder: 'epoxy', thinner: 'openCan', drum: 'torn', heater: 'heaterOn'},
  right: 'gasoline',
};

export const HAZARDS_PER_GAME = 6;
