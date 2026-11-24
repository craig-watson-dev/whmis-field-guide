/**
 * ONE PLACE TO CHANGE THE GUIDE.
 *
 * MOCK-UP CONTENT. This sample text was generated with AI to show how the
 * site works. Every "source" below is MADE UP (Example, Sample, Mock and so
 * on are not real authors). Replace all of it with the team's own
 * evidence-informed draft and real, checked references.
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
    title: translate({ id: 'sections.plan.title', message: '2. Plan the learning' }),
    summary: translate({
      id: 'sections.plan.summary',
      message: 'Link each WHMIS task to a learning activity and an assessment.',
    }),
    to: '/docs/guide/plan-the-learning',
    icon: '/img/icons/plan.svg',
  },
  {
    title: translate({ id: 'sections.practise.title', message: '3. Teach and practise' }),
    summary: translate({
      id: 'sections.practise.summary',
      message: 'Hands-on practice with real products and labels, feedback on the spot, and re-checks.',
    }),
    to: '/docs/guide/teach-and-practise',
    icon: '/img/icons/practise.svg',
  },
  {
    title: translate({ id: 'sections.check.title', message: '4. Check the learning' }),
    summary: translate({
      id: 'sections.check.summary',
      message: 'Assess what workers can do on site, fairly, across mixed crews.',
    }),
    to: '/docs/guide/check-the-learning',
    icon: '/img/icons/check.svg',
  },
];

/** Strategy cards. Each needs at least one tag. */
export type Strategy = {
  id: string;
  title: string;
  what: string;
  why: string;
  source: string;
  tags: Tag[];
  to?: string;
};

export const strategies: Strategy[] = [
  {
    id: 's1',
    title: 'Show it, then they do it',
    what: 'Do the task once at normal speed, then again slowly while you explain each step. Then each apprentice does it.',
    why: 'People learn a hands-on skill faster when they see the whole task before they try it.',
    source: 'Example (2001), made up',
    tags: ['new-learners', 'hands-on'],
    to: '/docs/guide/teach-and-practise',
  },
  {
    id: 's2',
    title: 'Start with the finished job',
    what: 'Show a completed, working circuit or panel before you explain the parts.',
    why: 'Seeing the end result gives the steps a purpose.',
    source: 'Sample (2005), made up',
    tags: ['new-learners', 'time'],
    to: '/docs/guide/plan-the-learning',
  },
  {
    id: 's3',
    title: 'Pair up mixed levels',
    what: 'Put a more experienced apprentice with a newer one on a wiring task, then swap who leads.',
    why: 'The newer learner gets help, and the experienced one learns by explaining.',
    source: 'Placeholder and Demo (2010), made up',
    tags: ['mixed-levels', 'hands-on'],
    to: '/docs/guide/know-your-learners',
  },
  {
    id: 's4',
    title: 'Plain words first, trade terms second',
    what: 'Explain the idea in everyday words, then give the trade term and write it on the board.',
    why: 'Learners who are new to English or to the trade can follow the idea before they meet the jargon.',
    source: 'Mock (2015), made up',
    tags: ['language', 'new-learners'],
    to: '/docs/guide/know-your-learners',
  },
  {
    id: 's5',
    title: 'Safety check first, every time',
    what: 'Begin every practical with the same routine: isolate, lock out, and test before touching.',
    why: 'A routine repeated at the start of every task becomes a habit on the job.',
    source: 'Testcase (2018), made up',
    tags: ['safety', 'new-learners'],
    to: '/docs/guide/teach-and-practise',
  },
  {
    id: 's6',
    title: 'Assess on the tools',
    what: 'Watch each apprentice complete the task and mark it against a short checklist.',
    why: 'Doing the task shows what a written quiz cannot.',
    source: 'Dummy (2020), made up',
    tags: ['assessment', 'hands-on'],
    to: '/docs/guide/check-the-learning',
  },
  {
    id: 's7',
    title: 'Record the demo on a phone',
    what: 'Film your demonstration and share it, so apprentices can watch it again at their own pace.',
    why: 'Learners who need more time can replay a step without holding up the group.',
    source: 'Sample (2005), made up',
    tags: ['technology', 'mixed-levels'],
  },
  {
    id: 's8',
    title: 'One task in ten minutes',
    what: 'Pick one small task, such as terminating a single cable, and teach only that.',
    why: 'A short, complete task is better than a long session that covers too much.',
    source: 'Example (2001), made up',
    tags: ['time', 'hands-on'],
  },
];

/** Printable checklists. */
export type ChecklistData = { id: string; title: string; intro: string; items: string[] };

export const checklists: ChecklistData[] = [
  {
    id: 'before',
    title: 'Before the session',
    intro: 'Five things to sort out before the apprentices arrive.',
    items: [
      'I know who is coming and roughly what each person can already do',
      'I have picked one task they will be able to do by the end',
      'Tools, materials and protective equipment are set out and checked',
      'My demonstration board is ready and I have run through the demo once',
      'I know how I will check that each person can do the task',
    ],
  },
  {
    id: 'during',
    title: 'During the session',
    intro: 'The order to follow in the workshop.',
    items: [
      'Tell them what they will be able to do by the end',
      'Run the safety routine together',
      'Demonstrate the whole task, then again step by step',
      'Let everyone practise while I walk around and give feedback',
      'Watch each person do the task once without help',
    ],
  },
  {
    id: 'after',
    title: 'After the session',
    intro: 'Three quick things while it is still fresh.',
    items: [
      'Note what worked and what I would change',
      'Follow up with anyone who did not get there',
      'Update my notes or demo board for next time',
    ],
  },
];

/** Annotated AI design process review (Assignment 2, deliverable 1). */
export type Decision = 'Adopted' | 'Adapted' | 'Rejected';

export type AiReviewRow = {
  id: string;
  recommendation: string;
  decision: Decision;
  reason: string;
  evidence: string;
};

export const aiPersonaPrompt = translate({
  id: 'aiReview.personaPrompt',
  message:
    'SAMPLE ONLY. Act as an onsite safety officer on an industrial construction project. You run orientations and toolbox talks for mixed crews of subcontractors, with new and veteran workers from many trades and a range of language and literacy levels. You have little time with each crew. Review our draft field guide from this point of view. Tell us what would be hard to use on site, what is unclear, and what is missing, and explain your reasoning.',
});

export const aiTool = translate({
  id: 'aiReview.tool',
  message: 'Sample only: the team has not chosen an AI tool yet',
});

export const aiReview: AiReviewRow[] = [
  {
    id: 'r1',
    recommendation: translate({
      id: 'aiReview.r1.recommendation',
      message: 'Add a one-page observation checklist a safety officer can print and carry on site.',
    }),
    decision: 'Adopted',
    reason: translate({
      id: 'aiReview.r1.reason',
      message: 'It fits how the guide will be used on an active site.',
    }),
    evidence: translate({ id: 'aiReview.r1.evidence', message: 'Sample (2005), made up' }),
  },
  {
    id: 'r2',
    recommendation: translate({
      id: 'aiReview.r2.recommendation',
      message: 'Provide a full assessment for every hazardous product on site.',
    }),
    decision: 'Adapted',
    reason: translate({
      id: 'aiReview.r2.reason',
      message: 'Too large for a field guide. We give one worked scenario per section that can be adapted to any product.',
    }),
    evidence: translate({ id: 'aiReview.r2.evidence', message: 'Example (2001), made up' }),
  },
  {
    id: 'r3',
    recommendation: translate({
      id: 'aiReview.r3.recommendation',
      message: 'Keep the multiple-choice quiz as the only check, because it is quick to mark.',
    }),
    decision: 'Rejected',
    reason: translate({
      id: 'aiReview.r3.reason',
      message: 'A quiz shows recognition. It does not show that a worker can read a label and act on it.',
    }),
    evidence: translate({ id: 'aiReview.r3.evidence', message: 'Dummy (2020), made up' }),
  },
  {
    id: 'r4',
    recommendation: translate({
      id: 'aiReview.r4.recommendation',
      message: 'Add a glossary of WHMIS terms in plain language.',
    }),
    decision: 'Adapted',
    reason: translate({
      id: 'aiReview.r4.reason',
      message: 'Useful for workers new to English. We explain terms inside each section, not in a separate list.',
    }),
    evidence: translate({ id: 'aiReview.r4.evidence', message: 'Mock (2015), made up' }),
  },
];
