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
    id: 'archer2018',
    text: (
      <>
        Archer, K. K. (2018). Do multiple homework attempts increase student learning? A
        quantitative study. <em>The American Economist, 63</em>(2), 260–269.{' '}
        {link('https://doi.org/10.1177/0569434518774790')}
      </>
    ),
  },
  {
    id: 'biggs1996',
    text: (
      <>
        Biggs, J. (1996). Enhancing teaching through constructive alignment.{' '}
        <em>Higher Education, 32</em>(3), 347–364. {link('https://doi.org/10.1007/BF00138871')}
      </>
    ),
  },
  {
    id: 'breslin2019',
    text: (
      <>
        Breslin, F. C., Dollack, J., Mahood, Q., Maas, E. T., Laberge, M., & Smith, P. M. (2019). Are
        new workers at elevated risk for work injury? A systematic review.{' '}
        <em>Occupational and Environmental Medicine, 76</em>(9), 694–701.{' '}
        {link('https://doi.org/10.1136/oemed-2018-105639')}
      </>
    ),
  },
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
    id: 'dibiase2022',
    text: (
      <>
        DiBiase, M., & Hoff, D. (2022).{' '}
        <em>Using Universal Design for Learning for inclusive apprenticeships</em>. Jobs for the
        Future.{' '}
        {link(
          'https://www.jff.org/wp-content/uploads/2023/09/Using_Universal_Design_for_Learning_for_Inclusive_Apprenticeships_-_01-26-2023.pdf',
        )}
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
    id: 'gernsbacher2020',
    text: (
      <>
        Gernsbacher, M. A., Soicher, R. N., & Becker-Blease, K. A. (2020). Four empirically based
        reasons not to administer time-limited tests.{' '}
        <em>Translational Issues in Psychological Science, 6</em>(2), 175–190.{' '}
        {link('https://doi.org/10.1037/tps0000232')}
      </>
    ),
  },
  {
    id: 'hare2013',
    text: (
      <>
        Hare, B., Cameron, I., Real, K. J., & Maloney, W. F. (2013). Exploratory case study of
        pictorial aids for communicating health and safety for migrant construction workers.{' '}
        <em>Journal of Construction Engineering and Management, 139</em>(7), 818–825.{' '}
        {link('https://doi.org/10.1061/(ASCE)CO.1943-7862.0000658')}
      </>
    ),
  },
  {
    id: 'hillary2021',
    text: (
      <>
        Hillary, C. (2021). <em>Selkirk College TBL implementation guide</em>. BCcampus Pressbooks.{' '}
        {link('https://pressbooks.bccampus.ca/selkirktbl/chapter/backwards-design/')}
      </>
    ),
  },
  {
    id: 'ho2024',
    text: (
      <>
        Ho, K., & Tenkate, T. (2024). Safety data sheets as a hazard communication tool: An
        assessment of suitability and readability. <em>Safety and Health at Work, 15</em>(2),
        192–199. {link('https://doi.org/10.1016/j.shaw.2024.01.006')}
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
    id: 'stanfordctl',
    text: (
      <>
        Stanford Center for Teaching and Learning. (n.d.).{' '}
        <em>Strategies for improving working memory</em>. Stanford University.{' '}
        {link('https://ctl.stanford.edu/students/strategies-improving-working-memory')}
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
  {
    id: 'whmisorg',
    text: (
      <>
        WHMIS.org. (n.d.). <em>Worker</em>. {link('https://whmis.org/audiences/worker.html')}
      </>
    ),
  },
  {
    id: 'wogalter2015',
    text: (
      <>
        Wogalter, M. S., Mayhorn, C. B., & Zielinska, O. A. (2015). Use of color in warnings. In A.
        J. Elliot, M. D. Fairchild, & A. Franklin (Eds.), <em>Handbook of color psychology</em> (pp.
        377–400). Cambridge University Press.{' '}
        {link('https://doi.org/10.1017/CBO9781107337930.019')}
      </>
    ),
  },
  {
    id: 'yanar2022',
    text: (
      <>
        Yanar, B., Nasir, K., Massoud, A., Usmani, S., Premji, S., & Smith, P. (2022). Employers'
        experiences with safe work integration of recent immigrants and refugees.{' '}
        <em>Safety Science, 155</em>, Article 105856.{' '}
        {link('https://doi.org/10.1016/j.ssci.2022.105856')}
      </>
    ),
  },
];
