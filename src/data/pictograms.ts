/**
 * WHMIS pictograms shown on the Resources > Pictograms page.
 *
 * SAMPLE WORDING. The names and hazard classes follow the CCOHS fact sheet
 * "WHMIS - Pictograms". The plain-language lines were drafted with AI and
 * must be checked by the team against CCOHS before the guide is submitted.
 *
 * Images: static/img/pictograms/<id>.png
 */

import {translate} from '@docusaurus/Translate';

export type Pictogram = {
  id: string;
  name: string;
  meaning: string;
  classes: string;
};

export const pictograms: Pictogram[] = [
  {
    id: 'flame',
    name: translate({id: 'pictograms.flame.name', message: 'Flame'}),
    meaning: translate({id: 'pictograms.flame.meaning', message: 'Fire hazard. The product can catch fire or burn easily.'}),
    classes: translate({
      id: 'pictograms.flame.classes',
      message:
        'Flammable gases, aerosols, liquids and solids; pyrophoric gases, liquids and solids; self-heating substances; substances that emit flammable gases in contact with water; some self-reactive substances and organic peroxides; chemicals under pressure.',
    }),
  },
  {
    id: 'flame-over-circle',
    name: translate({id: 'pictograms.flameOverCircle.name', message: 'Flame over circle'}),
    meaning: translate({id: 'pictograms.flameOverCircle.meaning', message: 'Oxidizing hazard. The product can cause a fire or make one burn harder.'}),
    classes: translate({id: 'pictograms.flameOverCircle.classes', message: 'Oxidizing gases, liquids and solids.'}),
  },
  {
    id: 'gas-cylinder',
    name: translate({id: 'pictograms.gasCylinder.name', message: 'Gas cylinder'}),
    meaning: translate({id: 'pictograms.gasCylinder.meaning', message: 'Contents under pressure. The container can burst if it is heated or damaged.'}),
    classes: translate({
      id: 'pictograms.gasCylinder.classes',
      message: 'Gases under pressure (compressed, liquefied, refrigerated liquefied and dissolved gas); chemicals under pressure.',
    }),
  },
  {
    id: 'corrosion',
    name: translate({id: 'pictograms.corrosion.name', message: 'Corrosion'}),
    meaning: translate({id: 'pictograms.corrosion.meaning', message: 'Corrosive. The product can burn skin and eyes, or eat into metal.'}),
    classes: translate({id: 'pictograms.corrosion.classes', message: 'Corrosive to metals; skin corrosion; serious eye damage.'}),
  },
  {
    id: 'exploding-bomb',
    name: translate({id: 'pictograms.explodingBomb.name', message: 'Exploding bomb'}),
    meaning: translate({id: 'pictograms.explodingBomb.meaning', message: 'Explosion or reactivity hazard.'}),
    classes: translate({
      id: 'pictograms.explodingBomb.classes',
      message: 'The most reactive self-reactive substances and mixtures, and organic peroxides (Types A and B).',
    }),
  },
  {
    id: 'skull-and-crossbones',
    name: translate({id: 'pictograms.skull.name', message: 'Skull and crossbones'}),
    meaning: translate({id: 'pictograms.skull.meaning', message: 'Can cause death or serious harm after a short exposure to a small amount.'}),
    classes: translate({id: 'pictograms.skull.classes', message: 'Acute toxicity by mouth, skin or breathing (Categories 1, 2 and 3).'}),
  },
  {
    id: 'health-hazard',
    name: translate({id: 'pictograms.healthHazard.name', message: 'Health hazard'}),
    meaning: translate({id: 'pictograms.healthHazard.meaning', message: 'May cause, or is suspected of causing, serious health effects.'}),
    classes: translate({
      id: 'pictograms.healthHazard.classes',
      message:
        'Respiratory sensitization; germ cell mutagenicity; carcinogenicity; reproductive toxicity; specific target organ toxicity from single or repeated exposure (Categories 1 and 2); aspiration hazard.',
    }),
  },
  {
    id: 'exclamation-mark',
    name: translate({id: 'pictograms.exclamation.name', message: 'Exclamation mark'}),
    meaning: translate({id: 'pictograms.exclamation.meaning', message: 'May cause less serious health effects, such as irritation.'}),
    classes: translate({
      id: 'pictograms.exclamation.classes',
      message:
        'Acute toxicity (Category 4); skin irritation; eye irritation; skin sensitization; specific target organ toxicity from a single exposure (Category 3).',
    }),
  },
  {
    id: 'biohazardous',
    name: translate({id: 'pictograms.biohazardous.name', message: 'Biohazardous infectious materials'}),
    meaning: translate({
      id: 'pictograms.biohazardous.meaning',
      message: 'Organisms or toxins that can cause disease in people or animals. This is the only pictogram with a round border.',
    }),
    classes: translate({id: 'pictograms.biohazardous.classes', message: 'Biohazardous infectious materials.'}),
  },
  {
    id: 'environment',
    name: translate({id: 'pictograms.environment.name', message: 'Environment'}),
    meaning: translate({
      id: 'pictograms.environment.meaning',
      message: 'May harm aquatic life. WHMIS does not require this pictogram, but you may see it on labels and safety data sheets.',
    }),
    classes: translate({id: 'pictograms.environment.classes', message: 'Aquatic toxicity. Not a WHMIS hazard class.'}),
  },
];
