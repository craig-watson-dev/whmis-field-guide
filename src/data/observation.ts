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
 * French: each id below has an entry in i18n/fr/code.json. Change it there too.
 */

import {translate} from '@docusaurus/Translate';

export type ObservationStep = {
  id: string;
  name: string;
  look: string;
};

export const observationSteps: ObservationStep[] = [
  {
    id: 'step1',
    name: translate({id: 'observation.step1.name', message: 'Step name goes here'}),
    look: translate({
      id: 'observation.step1.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step2',
    name: translate({id: 'observation.step2.name', message: 'Step name goes here'}),
    look: translate({
      id: 'observation.step2.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step3',
    name: translate({id: 'observation.step3.name', message: 'Step name goes here'}),
    look: translate({
      id: 'observation.step3.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step4',
    name: translate({id: 'observation.step4.name', message: 'Step name goes here'}),
    look: translate({
      id: 'observation.step4.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
  {
    id: 'step5',
    name: translate({id: 'observation.step5.name', message: 'Step name goes here'}),
    look: translate({
      id: 'observation.step5.look',
      message: 'What the safety officer should see or hear the worker do goes here.',
    }),
  },
];
