import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {sections} from '@site/src/data/guide';
import styles from './index.module.css';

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
  return (
    <Layout description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.title}>
            {siteConfig.title}
          </Heading>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
        </div>
      </header>

      <main>
        <section className={styles.band}>
          <div className="container">
            <p className="placeholder">
              Introduction goes here. Two or three sentences that say who the guide
              is for, what design challenge it addresses, and what the reader will
              find in it.
            </p>
            <p className={styles.lead}>
              Example: <br />
              <i>This guide is for electricians who teach apprentices. It gives short,
              practical advice on planning a session, teaching a hands-on skill, and
              checking that an apprentice can do the job.</i>
            </p>

            <Heading as="h2" className={styles.groupTitle}>
              Read the guide
            </Heading>
            <div className={styles.grid4}>
              {sections.map((s) => (
                <Link key={s.title} to={s.to} className={styles.card}>
                  <span className={styles.cardTitle}>{s.title}</span>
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
        </section>
      </main>
    </Layout>
  );
}
