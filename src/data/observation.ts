/**
 * Steps shown on the Resources > Observation checklist page.
 *
 * For each step:
 *   name  - the SMART step
 *   look  - what the safety officer should see or hear the worker do
 *
 * To add or remove a step, add or remove a block below. The page, the tally
 * and the printed record all follow this list.
 *
 * The letters spell SMART, from Ron Goerzen and Ariel Castromayor's
 * "Check the learning" draft. The step names are theirs, and the "look" lines
 * are Ron's. To drop the acronym, delete the "letter" lines and set
 * memoryWord to ''.
 *
 * French: each id below has an entry in i18n/fr/code.json. Change it there too.
 */

import { translate } from "@docusaurus/Translate";

export type ObservationStep = {
  id: string;
  /** Optional. One letter of a memory word, shown large beside the step. Leave out for plain numbered steps. */
  letter?: string;
  /** Optional. A drawing for the step, shown at the right of its box. A path under static/. */
  image?: string;
  name: string;
  look: string;
};

/** Optional. The memory word the letters spell. Set to '' if the team drops the acronym. */
export const memoryWord = "SMART";

export const observationSteps: ObservationStep[] = [
  {
    id: "step1",
    letter: "S",
    image: "/img/smart/smart-source.png",
    name: translate({
      id: "observation.smart1.name",
      message: "Source the information",
    }),
    look: translate({
      id: "observation.smart1.look",
      message:
        "The worker finds the product label and the matching safety data sheet.",
    }),
  },
  {
    id: "step2",
    letter: "M",
    image: "/img/smart/smart-match.png",
    name: translate({
      id: "observation.smart2.name",
      message: "Match the product information",
    }),
    look: translate({
      id: "observation.smart2.look",
      message:
        "The worker checks that the label and the safety data sheet match the container in hand.",
    }),
  },
  {
    id: "step3",
    letter: "A",
    image: "/img/smart/smart-assess.png",
    name: translate({
      id: "observation.smart3.name",
      message: "Assess the hazards",
    }),
    look: translate({
      id: "observation.smart3.look",
      message:
        "The worker points out what could harm them or others during the task, and why it matters.",
    }),
  },
  {
    id: "step4",
    letter: "R",
    image: "/img/smart/smart-reduce.png",
    name: translate({
      id: "observation.smart4.name",
      message: "Reduce the hazards",
    }),
    look: translate({
      id: "observation.smart4.look",
      message:
        "The worker sets up or checks the required controls, such as PPE, ventilation or safe storage, before starting.",
    }),
  },
  {
    id: "step5",
    letter: "T",
    image: "/img/smart/smart-take-action.png",
    name: translate({
      id: "observation.smart5.name",
      message: "Take action",
    }),
    look: translate({
      id: "observation.smart5.look",
      message:
        "The worker proceeds safely, or stops and reports when something is missing, unclear or unsafe. They know the right response if something goes wrong, such as a spill, splash or exposure (SDS sections 4 and 6).",
    }),
  },
];
