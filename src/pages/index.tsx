import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {guide, sections} from '@site/src/data/guide';

import styles from './index.module.css';

// Each page is linked ONCE on the home page. The top menu is the only repeat.
const tools = [
  {
    title: 'Strategies',
    text: 'Short cards you can filter by topic: what to do, why it works, and the source.',
    to: '/docs/strategies',
  },
  {
    title: 'Checklists',
    text: 'One-page lists for before, during and after a session.',
    to: '/docs/checklists',
  },
];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>A field guide for {guide.audience}</p>
          <Heading as="h1" className={styles.title}>
            {siteConfig.title}
          </Heading>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <Link className={`button button--lg ${styles.primaryCta}`} to="/docs/intro">
            Start here
          </Link>
        </div>
      </header>

      <main>
        <section className={styles.band}>
          <div className="container">
            <Heading as="h2">Read the guide</Heading>
            <p>Four short sections. Read them in order, or go to the one you need.</p>
            <div className={styles.grid4}>
              {sections.map((s) => (
                <Link key={s.title} to={s.to} className={styles.card}>
                  <span className={styles.cardTitle}>{s.title}</span>
                  <span>{s.summary}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.band} ${styles.alt}`}>
          <div className="container">
            <Heading as="h2">Or use a tool</Heading>
            <p>Two quick ways to get what you need without reading the whole guide.</p>
            <div className={styles.grid3}>
              {tools.map((t) => (
                <Link key={t.title} to={t.to} className={`${styles.card} ${styles.tool}`}>
                  <span className={styles.cardTitle}>{t.title}</span>
                  <span>{t.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}