/**
 * ONE PLACE TO CHANGE THE GUIDE.
 *
 * MOCK-UP CONTENT. This sample text was generated with AI to show how the
 * site works. Every "source" below is MADE UP (Example, Sample, Mock and so
 * on are not real authors). Replace all of it with the team's own
 * evidence-informed draft and real, checked references.
 */

export const guide = {
  audience: 'electrical trades instructors',
  context: 'Trades (electrical)',
  challenge: 'Design challenge to be confirmed by the team',
  course: 'LRNT 524, Royal Roads University',
  team: [
    {name: 'Ariel Castromayor', blog: ''},
    {name: 'Craig Watson', blog: 'https://malat-webspace.royalroads.ca/rru322/'},
    {name: 'Kelly Haylock', blog: ''},
    {name: 'Ron Goerzen', blog: ''},
  ],
};

/** Tags link everything together. Add, rename or remove freely. */
export const tags = {
  'new-learners': 'New apprentices',
  'mixed-levels': 'Mixed skill levels',
  language: 'Language and literacy',
  'hands-on': 'Hands-on practice',
  assessment: 'Assessment',
  safety: 'Safety',
  technology: 'Technology',
  time: 'Short on time',
} as const;

export type Tag = keyof typeof tags;

/** The main sections of the guide. `to` is the page each card links to. */
export const sections: {title: string; summary: string; to: string}[] = [
  {
    title: '1. Know your learners',
    summary: 'Find out what each apprentice already knows before you plan.',
    to: '/docs/guide/know-your-learners',
  },
  {
    title: '2. Plan the learning',
    summary: 'Start from the task they must be able to do on site.',
    to: '/docs/guide/plan-the-learning',
  },
  {
    title: '3. Teach and practise',
    summary: 'Show it, let them do it, and give feedback while they work.',
    to: '/docs/guide/teach-and-practise',
  },
  {
    title: '4. Check the learning',
    summary: 'Watch them do the task. A written quiz is not enough.',
    to: '/docs/guide/check-the-learning',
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
export type ChecklistData = {id: string; title: string; intro: string; items: string[]};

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

export const aiPersonaPrompt =
  'SAMPLE ONLY. Act as a journeyperson electrician who began teaching first-year apprentices at a college two years ago. You have no formal training in teaching, little preparation time, and classes with mixed experience and language levels. Review our draft field guide from this point of view. Tell us what would be hard to use, what is unclear, and what is missing, and explain your reasoning.';

export const aiTool = 'Sample only: the team has not chosen an AI tool yet';

export const aiReview: AiReviewRow[] = [
  {
    id: 'r1',
    recommendation: 'Add a one-page summary of each section for instructors who will not read the whole guide.',
    decision: 'Adopted',
    reason: 'It fits how busy instructors will use the guide. We added the checklists.',
    evidence: 'Sample (2005), made up',
  },
  {
    id: 'r2',
    recommendation: 'Include a full lesson plan for every topic in the first-year curriculum.',
    decision: 'Adapted',
    reason: 'Too large for a field guide. We added one worked example per section.',
    evidence: 'Example (2001), made up',
  },
  {
    id: 'r3',
    recommendation: 'Replace hands-on assessment with online quizzes to save workshop time.',
    decision: 'Rejected',
    reason: 'A quiz cannot show that an apprentice can do the task safely.',
    evidence: 'Dummy (2020), made up',
  },
  {
    id: 'r4',
    recommendation: 'Add a glossary of trade terms in plain language.',
    decision: 'Adapted',
    reason: 'Useful for learners new to English. We put terms inside each section, not in a separate list.',
    evidence: 'Mock (2015), made up',
  },
];
