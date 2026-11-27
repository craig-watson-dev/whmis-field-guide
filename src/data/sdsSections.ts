/**
 * The 16 sections of a WHMIS safety data sheet, shown on Resources > Safety data sheets.
 *
 * The section numbers and headings are fixed by Schedule 1 of the Hazardous
 * Products Regulations. The French headings follow the CCHST fact sheet
 * "SIMDUT - Fiches de donnees de securite (FDS)".
 * The one-line descriptions were drafted with AI and must be checked by the
 * team before submission.
 *
 * emergency: true marks the sections a worker turns to when something goes wrong.
 *
 * French: each id below has an entry in i18n/fr/code.json.
 */

import {translate} from '@docusaurus/Translate';

export type SdsSection = {
  number: number;
  heading: string;
  about: string;
  emergency: boolean;
};

export const sdsSections: SdsSection[] = [
  {
    number: 1,
    heading: translate({id: 'sds.section1.heading', message: 'Identification'}),
    about: translate({id: 'sds.section1.about', message: 'Product name, supplier, recommended use and an emergency telephone number.'}),
    emergency: false,
  },
  {
    number: 2,
    heading: translate({id: 'sds.section2.heading', message: 'Hazard identification'}),
    about: translate({id: 'sds.section2.about', message: 'How the product is classified, with its pictograms, signal word, hazard statements and precautionary statements.'}),
    emergency: false,
  },
  {
    number: 3,
    heading: translate({id: 'sds.section3.heading', message: 'Composition/Information on ingredients'}),
    about: translate({id: 'sds.section3.about', message: 'The hazardous ingredients and how much of each the product contains.'}),
    emergency: false,
  },
  {
    number: 4,
    heading: translate({id: 'sds.section4.heading', message: 'First-aid measures'}),
    about: translate({id: 'sds.section4.about', message: 'What to do after breathing it in, swallowing it, or getting it on skin or in eyes, and the main symptoms.'}),
    emergency: true,
  },
  {
    number: 5,
    heading: translate({id: 'sds.section5.heading', message: 'Fire-fighting measures'}),
    about: translate({id: 'sds.section5.about', message: 'What can and cannot be used to put out a fire, and the hazards the product creates in a fire.'}),
    emergency: true,
  },
  {
    number: 6,
    heading: translate({id: 'sds.section6.heading', message: 'Accidental release measures'}),
    about: translate({id: 'sds.section6.about', message: 'Precautions, protective equipment and emergency steps after a spill, and how to contain it and clean it up.'}),
    emergency: true,
  },
  {
    number: 7,
    heading: translate({id: 'sds.section7.heading', message: 'Handling and storage'}),
    about: translate({id: 'sds.section7.about', message: 'How to handle and store the product safely, including what to keep it away from.'}),
    emergency: false,
  },
  {
    number: 8,
    heading: translate({id: 'sds.section8.heading', message: 'Exposure controls/Personal protection'}),
    about: translate({id: 'sds.section8.about', message: 'Exposure limits, ventilation and other controls, and the personal protective equipment to wear.'}),
    emergency: false,
  },
  {
    number: 9,
    heading: translate({id: 'sds.section9.heading', message: 'Physical and chemical properties'}),
    about: translate({id: 'sds.section9.about', message: 'What the product looks and smells like, and properties such as its flash point.'}),
    emergency: false,
  },
  {
    number: 10,
    heading: translate({id: 'sds.section10.heading', message: 'Stability and reactivity'}),
    about: translate({id: 'sds.section10.about', message: 'What the product can react with and the conditions to avoid.'}),
    emergency: false,
  },
  {
    number: 11,
    heading: translate({id: 'sds.section11.heading', message: 'Toxicological information'}),
    about: translate({id: 'sds.section11.about', message: 'How the product can enter the body and its effects on health.'}),
    emergency: false,
  },
  {
    number: 12,
    heading: translate({id: 'sds.section12.heading', message: 'Ecological information'}),
    about: translate({id: 'sds.section12.about', message: 'Effects on the environment.'}),
    emergency: false,
  },
  {
    number: 13,
    heading: translate({id: 'sds.section13.heading', message: 'Disposal considerations'}),
    about: translate({id: 'sds.section13.about', message: 'How to dispose of the product and any contaminated packaging safely.'}),
    emergency: false,
  },
  {
    number: 14,
    heading: translate({id: 'sds.section14.heading', message: 'Transport information'}),
    about: translate({id: 'sds.section14.about', message: 'Information for shipping the product.'}),
    emergency: false,
  },
  {
    number: 15,
    heading: translate({id: 'sds.section15.heading', message: 'Regulatory information'}),
    about: translate({id: 'sds.section15.about', message: 'Safety, health and environmental regulations that apply to the product.'}),
    emergency: false,
  },
  {
    number: 16,
    heading: translate({id: 'sds.section16.heading', message: 'Other information'}),
    about: translate({id: 'sds.section16.about', message: 'The date the sheet was last revised.'}),
    emergency: false,
  },
];
