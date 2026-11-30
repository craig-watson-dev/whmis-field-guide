import type {ReactNode} from 'react';

/**
 * EVERY REFERENCE, ONCE.
 * Keep this list in alphabetical order. Guide pages pick from it by id,
 * and the References page shows all of it.
 *
 * Only add a source that a team member has opened and checked.
 */
export type Reference = {id: string; text: ReactNode};

const link = (url: string): ReactNode => <a href={url}>{url}</a>;

export const references: Reference[] = [
  {
    id: 'burke2006',
    text: (
      <>
        Burke, M. J., Sarpy, S. A., Smith-Crowe, K., Chan-Serafin, S., Salvador, R. O., & Islam, G.
        (2006). Relative effectiveness of worker safety and health training methods.{' '}
        <em>American Journal of Public Health, 96</em>(2), 315–324.{' '}
        {link('https://doi.org/10.2105/AJPH.2004.059840')}
      </>
    ),
  },
  {
    id: 'cast2024',
    text: (
      <>
        CAST. (2024). <em>Universal Design for Learning guidelines version 3.0</em>.{' '}
        {link('https://udlguidelines.cast.org/')}
      </>
    ),
  },
  {
    id: 'dousay2017',
    text: (
      <>
        Dousay, T. A. (2017). Instructional design models. In R. West (Ed.),{' '}
        <em>Foundations of learning and instructional design technology</em> (1st ed.). EdTech
        Books. {link('https://edtechbooks.org/lidtfoundations/instructional_design_models')}
      </>
    ),
  },
  {
    id: 'eggerth2018',
    text: (
      <>
        Eggerth, D. E., Keller, B. M., Cunningham, T. R., & Flynn, M. A. (2018). Evaluation of
        toolbox safety training in construction: The impact of narratives.{' '}
        <em>American Journal of Industrial Medicine, 61</em>(12), 997–1004.{' '}
        {link('https://doi.org/10.1002/ajim.22919')}
      </>
    ),
  },
  {
    id: 'nielsen2023',
    text: (
      <>
        Nielsen, K., Ng, K., Vignoli, M., Lorente, L., & Peiró, J. M. (2023). A mixed methods study
        of the training transfer and outcomes of safety training for low-skilled workers in
        construction. <em>Work & Stress, 37</em>(2), 127–147.{' '}
        {link('https://doi.org/10.1080/02678373.2022.2086646')}
      </>
    ),
  },
  {
    id: 'stefaniak2021',
    text: (
      <>
        Stefaniak, J. E. (2021). Documenting instructional design decisions. In J. K. McDonald & R.
        E. West (Eds.), <em>Design for learning: Principles, processes, and praxis</em> (pp.
        109–119). EdTech Books. {link('https://edtechbooks.org/id/documenting_decisions')}
      </>
    ),
  },
];
