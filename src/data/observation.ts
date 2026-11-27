/**
 * Steps shown on the Resources > Observation checklist page.
 *
 * PLACEHOLDERS. The team writes the real steps. For each step, replace:
 *   name  - a short name for the step, for example two or three words
 *   look  - what the safety officer should see or hear the worker do
 *
 * To add or remove a step, add or remove a block below. The page, the tally
 * and the printed record all follow this list.
 *
 * The letters spell PAUSE. The name is adapted from Inframark (Masella, n.d.);
 * the steps themselves are the team's own. To drop the acronym, delete the
 * "letter" lines and set memoryWord to ''.
 *
 * French: each id below has an entry in i18n/fr/code.json. Change it there too.
 */

import {translate} from '@docusaurus/Translate';

export type ObservationStep = {
  id: string;
  /** Optional. One letter of a memory word, shown large beside the step. Leave out for plain numbered steps. */
  letter?: string;
  name: string;
  look: string;
};

/** Optional. The memory word the letters spell. Set to '' if the team drops the acronym. */
export const memoryWord = 'PAUSE';

export const observationSteps: ObservationStep[] = [
  {
    id: 'step1',
    letter: 'P',
    name: translate({
      id: 'observation.step1.name',
      message: 'A word starting with P goes here',
    }),
    look: translate({
      id: 'observation.step1.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step2',
    letter: 'A',
    name: translate({
      id: 'observation.step2.name',
      message: 'A word starting with A goes here',
    }),
    look: translate({
      id: 'observation.step2.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step3',
    letter: 'U',
    name: translate({
      id: 'observation.step3.name',
      message: 'A word starting with U goes here',
    }),
    look: translate({
      id: 'observation.step3.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step4',
    letter: 'S',
    name: translate({
      id: 'observation.step4.name',
      message: 'A word starting with S goes here',
    }),
    look: translate({
      id: 'observation.step4.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step5',
    letter: 'E',
    name: translate({
      id: 'observation.step5.name',
      message: 'A word starting with E goes here',
    }),
    look: translate({
      id: 'observation.step5.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
];
