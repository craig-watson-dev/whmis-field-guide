/**
 * The parts of a WHMIS supplier label, shown on Resources > Labels.
 *
 * The names follow the CCOHS fact sheet "WHMIS - Labels" (French: CCHST,
 * "SIMDUT - Etiquettes"). The one-line descriptions were drafted with AI
 * from that fact sheet and must be checked by the team before submission.
 *
 * French: each id below has an entry in i18n/fr/code.json.
 */

import {translate} from '@docusaurus/Translate';

export type LabelPart = {
  id: string;
  name: string;
  about: string;
  /** false = not shown on the sample label, only in the list */
  onSample: boolean;
};

export const labelParts: LabelPart[] = [
  {
    id: 'product',
    name: translate({id: 'labels.part.product.name', message: 'Product identifier'}),
    about: translate({id: 'labels.part.product.about', message: 'The product name: a brand, chemical, common, generic or trade name. It matches the name on the safety data sheet.'}),
    onSample: true,
  },
  {
    id: 'pictogram',
    name: translate({id: 'labels.part.pictogram.name', message: 'Hazard pictogram(s)'}),
    about: translate({id: 'labels.part.pictogram.about', message: 'The hazard symbol, usually inside a red square set on one point.'}),
    onSample: true,
  },
  {
    id: 'signal',
    name: translate({id: 'labels.part.signal.name', message: 'Signal word'}),
    about: translate({id: 'labels.part.signal.about', message: 'One word that shows how severe the hazard is. "Danger" is used for more severe hazards and "Warning" for less severe ones.'}),
    onSample: true,
  },
  {
    id: 'hazard',
    name: translate({id: 'labels.part.hazard.name', message: 'Hazard statement(s)'}),
    about: translate({id: 'labels.part.hazard.about', message: 'A standard phrase that describes the nature of the hazard.'}),
    onSample: true,
  },
  {
    id: 'precaution',
    name: translate({id: 'labels.part.precaution.name', message: 'Precautionary statement(s)'}),
    about: translate({id: 'labels.part.precaution.about', message: 'Standard phrases on how to prevent harm: safe use, storage, what to do after exposure, and disposal.'}),
    onSample: true,
  },
  {
    id: 'supplier',
    name: translate({id: 'labels.part.supplier.name', message: 'Initial supplier identifier'}),
    about: translate({id: 'labels.part.supplier.about', message: 'The name, address and telephone number of the Canadian manufacturer or importer.'}),
    onSample: true,
  },
  {
    id: 'supplemental',
    name: translate({id: 'labels.part.supplemental.name', message: 'Supplemental label information'}),
    about: translate({id: 'labels.part.supplemental.about', message: 'Extra information that some products must carry, depending on how they are classified.'}),
    onSample: false,
  },
];

/** Wording on the sample label. It is an invented product, not a real one. */
export const sampleLabel = {
  notReal: translate({id: 'labels.sample.notReal', message: 'Example only. Not a real product.'}),
  product: translate({id: 'labels.sample.product', message: 'Product name (example)'}),
  pictogramAlt: translate({id: 'labels.sample.pictogramAlt', message: 'Flame pictogram'}),
  signal: translate({id: 'labels.sample.signal', message: 'Danger'}),
  hazard: translate({id: 'labels.sample.hazard', message: 'Highly flammable liquid and vapour.'}),
  precaution: translate({id: 'labels.sample.precaution', message: 'Keep away from heat, sparks, open flames and hot surfaces. No smoking. Wear protective gloves and eye protection.'}),
  supplier: translate({id: 'labels.sample.supplier', message: 'Supplier name, address and telephone number'}),
};
