/**
 * Shared facts about the guide: audience, team, tags and the four sections.
 * Pages and components read from here, so a change is made in one place.
 */

import { translate } from '@docusaurus/Translate';

export const guide = {
  audience: 'onsite safety officers',
  context: 'Industrial construction safety (WHMIS)',
  challenge: 'Authentic assessment: how can construction safety officers assess whether workers can apply WHMIS on an active site?',
  course: 'LRNT 524, Royal Roads University',
  team: [
    { name: 'Ariel Castromayor', blog: 'https://malat-webspace.royalroads.ca/rru310/' },
    { name: 'Craig Watson', blog: 'https://malat-webspace.royalroads.ca/rru322/' },
    { name: 'Kelly Haylock', blog: 'https://malat-webspace.royalroads.ca/rru315/' },
    { name: 'Ron Goerzen', blog: 'https://malat-webspace.royalroads.ca/rru313/' },
  ],
};

/** Tags link everything together. Add, rename or remove freely. */
export const tags = {
  'new-learners': 'New workers',
  'mixed-levels': 'Mixed skill levels',
  language: 'Language and literacy',
  'hands-on': 'Hands-on practice',
  assessment: 'Assessment',
  safety: 'Safety',
  technology: 'Technology',
  time: 'Short on time',
} as const;

export type Tag = keyof typeof tags;

/** The main sections of the guide. `to` is the page each card links to. `icon` is the card image. */
export const sections: { title: string; summary: string; to: string; icon: string }[] = [
  {
    title: translate({ id: 'sections.learners.title', message: '1. Know your learners' }),
    summary: translate({
      id: 'sections.learners.summary',
      message: 'Mixed crews: subcontractors, new and veteran workers, many trades, and a range of language and literacy.',
    }),
    to: '/docs/guide/know-your-learners',
    icon: '/img/icons/learners.svg',
  },
  {
    title: translate({ id: 'sections.check.title', message: '2. Check the learning' }),
    summary: translate({
      id: 'sections.check.summary',
      message: 'Assess what workers can do on site, fairly, across mixed crews.',
    }),
    to: '/docs/guide/check-the-learning',
    icon: '/img/icons/check.svg',
  },
  {
    title: translate({ id: 'sections.plan.title', message: '3. Plan the learning' }),
    summary: translate({
      id: 'sections.plan.summary',
      message: 'Link each WHMIS task to a learning activity and an assessment.',
    }),
    to: '/docs/guide/plan-the-learning',
    icon: '/img/icons/plan.svg',
  },
  {
    title: translate({ id: 'sections.practise.title', message: '4. Teach and practise' }),
    summary: translate({
      id: 'sections.practise.summary',
      message: 'Hands-on practice with real products and labels, feedback on the spot, and re-checks.',
    }),
    to: '/docs/guide/teach-and-practise',
    icon: '/img/icons/practise.svg',
  },
];

