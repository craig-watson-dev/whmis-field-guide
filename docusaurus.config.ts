import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  // WORKING TITLE: change these two lines once the team agrees on a name.
  title: 'Electrical Trades Field Guide',
  tagline: 'Practical teaching guidance for electrical instructors',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Change this to the real address once the site is hosted.
  url: 'https://example.com',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en-CA',
    locales: ['en-CA'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // Remove this block when the real content is in.
    announcementBar: {
      id: 'demo',
      content:
        'Mock-up only. Sample text was generated with AI to show the layout. The citations are made up. None of this is the team\'s draft.',
      backgroundColor: '#f2a900',
      textColor: '#1b1b1b',
      isCloseable: false,
    },
    navbar: {
      title: 'Electrical Field Guide',
      logo: {
        alt: 'Electrical Trades Field Guide logo',
        src: 'img/logo.png',
      },      
      // Same order as the sidebar, so the two never disagree.
      items: [
        {to: '/docs/intro', label: 'Start here', position: 'left'},
        {to: '/docs/guide', label: 'The guide', position: 'left'},
        {to: '/docs/strategies', label: 'Strategies', position: 'left'},
        {to: '/docs/checklists', label: 'Checklists', position: 'left'},
        {to: '/docs/ai-review', label: 'AI review', position: 'left'},
        {to: '/docs/about', label: 'About', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'The guide',
          items: [
            {label: 'Start here', to: '/docs/intro'},
            {label: 'Strategies', to: '/docs/strategies'},
            {label: 'Checklists', to: '/docs/checklists'},
          ],
        },
        {
          title: 'About this project',
          items: [
            {label: 'AI review', to: '/docs/ai-review'},
            {label: 'References', to: '/docs/references'},
            {label: 'Team and AI use', to: '/docs/about'},
          ],
        },
      ],
      copyright: `LRNT 524 Assignment 2, Royal Roads University, ${new Date().getFullYear()}. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
