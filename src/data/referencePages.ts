/**
 * Which training page uses each reference.
 *
 * The References page reads this to put a small book beside each reference.
 * The book opens that page with "The research" already open.
 *
 * Keep it in step with the pages: an id listed in a page's
 * <Research sources={[...]}> belongs to that page here.
 * The path is the web address of the page after /docs/.
 */
export const referencePages: Record<string, string> = {
  // Know your learners
  breslin2019: 'guide/know-your-learners',
  hare2013: 'guide/know-your-learners',
  ho2024: 'guide/know-your-learners',
  wogalter2015: 'guide/know-your-learners',
  yanar2022: 'guide/know-your-learners',

  // Check the learning
  dibiase2022: 'guide/check-the-learning',
  gernsbacher2020: 'guide/check-the-learning',  
  hillary2021: 'guide/check-the-learning',
  stanfordctl: 'guide/check-the-learning',
  whmisorg: 'guide/check-the-learning',

  // Plan the learning
  biggs1996: 'guide/plan-the-learning',
  dousay2017: 'guide/plan-the-learning',
  eggerth2018: 'guide/plan-the-learning',
  stefaniak2021: 'guide/plan-the-learning',

  // Teach and practise
  archer2018: 'guide/teach-and-practise',
  burke2006: 'guide/teach-and-practise',
  cast2024: 'guide/teach-and-practise',
  nielsen2023: 'guide/teach-and-practise',
};
