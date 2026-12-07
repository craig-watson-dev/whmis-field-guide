import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import {sections} from '@site/src/data/guide';
import styles from './index.module.css';
import IconHome from '@theme/Icon/Home';
import Acronym from '@site/src/components/Acronym';

// Each page is linked ONCE on the home page. The top menu is the only repeat.
// The fuller "how the guide is organized" table is on the About page.
const tools = [
  {
    title: 'Teaching tips',
    what: 'Short tips you can filter by topic.',
    when: 'You are looking for one idea to try.',
    to: '/docs/strategies',
  },
  {
    title: 'Checklists',
    what: 'One-page lists to tick off or print.',
    when: 'You are about to run a session.',
    to: '/docs/checklists',
  },
];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  // The resource as one PDF: the training pages and the Toolkit handouts. Made with "npm run pdf".
  const pdf = useBaseUrl(translate({id: 'home.pdf.file', message: '/guide-en.pdf'}));
  return (
    <Layout description={siteConfig.tagline}>
      <div className={styles.shell}>
        <main className="container padding-top--md padding-bottom--lg">
          <div className="row">
            <div className="col col--9">
              <nav aria-label={translate({id: 'home.breadcrumbs', message: 'Breadcrumbs'})} className={styles.crumbs}>
                <ul className="breadcrumbs">
                  <li className="breadcrumbs__item breadcrumbs__item--active">
                    <span className="breadcrumbs__link" aria-current="page">
                      <IconHome className={styles.crumbIcon} />
                      <span className={styles.srOnly}><Translate id="home.crumb">Home</Translate></span>
                    </span>
                  </li>
                </ul>
              </nav>
              <header className={styles.hero}>
                <Heading as="h1" className={styles.title}>
                  {siteConfig.title.split(/(WHMIS|SIMDUT)/).map((part, i) =>
                    part === 'WHMIS' || part === 'SIMDUT' ? (
                      <span key={i} className={styles.acronym}>
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </Heading>
                <p className={styles.tagline}>{siteConfig.tagline}</p>
                <a
                  className={styles.pdf}
                  href={pdf}
                  download
                  title={translate({id: 'home.pdf.label', message: 'Download the training pages and handouts (PDF)'})}
                  aria-label={translate({id: 'home.pdf.label', message: 'Download the training pages and handouts (PDF)'})}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <path fill="currentColor" d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" />
                  </svg>
                  PDF
                </a>
              </header>
              <div className={styles.stripe} aria-hidden="true" />

              <div className={styles.intro}>
                <Acronym />
                <div>
                  <p className="canada-line">
                    <img src="/img/icons/maple-leaf.svg" alt="" width="24" height="24" />
                    <Translate id="home.canada">Written for Canadian worksites. Available in English and French.</Translate>
                  </p>
                  <p>
                    <strong>
                      <Translate id="home.intro.lead">A WHMIS ticket shows that a worker passed a course. It doesn't show that they can read a damaged label, find the right safety data sheet, or choose the right protective equipment on a busy site.</Translate>
                    </strong>
                  </p>
                  <p>
                    <Translate id="home.intro.who">This guide is for construction safety officers who train and check mixed crews: new and experienced workers, subcontractors, and people with different languages and reading levels. It answers one question:</Translate>{' '}
                    <em>
                      <Translate id="home.intro.question">How can you check that workers can actually apply WHMIS on site, using the routines you already run?</Translate>
                    </em>
                  </p>
                  <p>
                    <Translate id="home.intro.how">The sections follow backward design: know your crew, decide what proof of competence looks like, then plan and teach towards it. Work through the four sections in order, or go straight to the tools you need. The guidance draws on research and comes with practical tools you can adapt to your own site.</Translate>
                  </p>
                </div>
              </div>

              <Heading as="h2" className={styles.groupTitle}>
                <Translate id="home.readTheGuide">Read the guide</Translate>
              </Heading>
              <div className={styles.grid4}>
                {sections.map((s) => (
                  <Link key={s.to} to={s.to} className={styles.card}>
                    <span className={styles.cardHead}>
                      <img src={s.icon} alt="" width="36" height="36" className={styles.cardIcon} />
                      <span className={styles.cardTitle}>{s.title}</span>
                    </span>
                    <span>{s.summary}</span>
                  </Link>
                ))}
              </div>

              {/* Hidden until the team agrees to the tools
              <Heading as="h2" className={styles.groupTitle}>
                Or use one of our tools
              </Heading>
              <div className={styles.grid3}>
                {tools.map((t) => (
                  <Link key={t.title} to={t.to} className={`${styles.card} ${styles.tool}`}>
                    <span className={styles.cardTitle}>{t.title}</span>
                    <span>{t.what}</span>
                    <span>
                      <strong>Use it when:</strong> {t.when}
                    </span>
                  </Link>
                ))}
              </div>
              */}
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}