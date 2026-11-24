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
  // The whole guide as one PDF. Made with "npm run pdf:en" and "npm run pdf:fr".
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
                  {siteConfig.title}
                </Heading>
                <p className={styles.tagline}>{siteConfig.tagline}</p>
                <a
                  className={styles.pdf}
                  href={pdf}
                  download
                  title={translate({id: 'home.pdf.label', message: 'Download the whole guide (PDF)'})}
                  aria-label={translate({id: 'home.pdf.label', message: 'Download the whole guide (PDF)'})}>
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
                  <p className="placeholder">
                    <Translate id="home.intro.placeholder">Introduction goes here. Two or three sentences that say who the guide is for, what design challenge it addresses, and what the reader will find in it.</Translate>
                  </p>
                  <p className={styles.lead}>
                    <Translate id="home.intro.exampleLabel">Example:</Translate> <br />
                    <i>
                      <Translate id="home.intro.example">This guide is for onsite safety officers in industrial construction. It shows how to check that workers can apply WHMIS on an active site, beyond passing a quiz.</Translate>
                    </i>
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