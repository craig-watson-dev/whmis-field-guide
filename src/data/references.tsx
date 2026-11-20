import type {ReactNode} from 'react';

/**
 * EVERY REFERENCE, ONCE.
 * Keep this list in alphabetical order. Guide pages pick from it by id,
 * and the References page shows all of it.
 *
 * MOCK-UP: these six are made up. Replace them with real, checked sources.
 */
export type Reference = {id: string; text: ReactNode};

export const references: Reference[] = [
  {
    id: 'dummy2020',
    text: (
      <>
        Dummy, H. (2020). <em>Made-up title on assessing practical skills</em>. Demo Press.
      </>
    ),
  },
  {
    id: 'example2001',
    text: (
      <>
        Example, A. B. (2001). <em>Made-up title on demonstration and practice</em>. Demo Press.
      </>
    ),
  },
  {
    id: 'mock2015',
    text: (
      <>
        Mock, F. (2015). Made-up article on plain language in trades training.{' '}
        <em>Journal of Made-Up Studies, 1</em>(1), 1–10.
      </>
    ),
  },
  {
    id: 'placeholder2010',
    text: (
      <>
        Placeholder, D., & Demo, E. (2010). Made-up article on learning in mixed groups.{' '}
        <em>Journal of Made-Up Studies, 2</em>(3), 20–30.
      </>
    ),
  },
  {
    id: 'sample2005',
    text: (
      <>
        Sample, C. (2005). <em>Made-up title on planning from the end task</em>. Demo Press.
      </>
    ),
  },
  {
    id: 'testcase2018',
    text: (
      <>
        Testcase, G. (2018). Made-up article on safety routines.{' '}
        <em>Journal of Made-Up Studies, 4</em>(2), 40–50.
      </>
    ),
  },
];