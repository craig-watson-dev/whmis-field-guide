import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// The site is built once per language. This is true during the French build.
const isFrench = process.env.DOCUSAURUS_CURRENT_LOCALE === 'fr';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)
const config: Config = {
  title: isFrench ? 'Guide de terrain SIMDUT' : 'WHMIS Field Guide',
  tagline: isFrench
    ? 'Évaluation authentique pour les agents de sécurité en construction'
    : 'Authentic assessment for construction safety officers',  favicon: 'img/logo.png?v=4',
  future: {
    v4: true,
  },

  url: 'https://lrnt524-field-guide.netlify.app',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en-CA',
    locales: ['en-CA', 'fr'],
    localeConfigs: {
      'en-CA': {label: 'English'},
      fr: {label: 'Français', htmlLang: 'fr-CA'},
    },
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
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'WHMIS Field Guide',
      logo: {
        alt: 'WHMIS Field Guide logo',
        src: 'img/logo.png',
      },      
      // Same order as the sidebar, so the two never disagree.
      items: [
        {to: '/docs/guide', label: 'The guide', position: 'left'},
      //  {to: '/docs/strategies', label: 'Teaching tips', position: 'left'},
      //  {to: '/docs/checklists', label: 'Checklists', position: 'left'},
        {to: '/docs/references', label: 'References', position: 'left'},
        {to: '/docs/ai-review', label: 'AI review', position: 'left'},
        {to: '/docs/ai-use', label: 'AI use', position: 'left'},
        {to: '/docs/about', label: 'About', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'The guide',
          items: [
            {label: 'The guide', to: '/docs/guide'},
        //    {label: 'Teaching tips', to: '/docs/strategies'},
        //    {label: 'Checklists', to: '/docs/checklists'},
            {label: 'References', to: '/docs/references'},
          ],
        },
        {
          title: 'About this project',
          items: [
            {label: 'AI review', to: '/docs/ai-review'},
            {label: 'AI use', to: '/docs/ai-use'},
            {label: 'About', to: '/docs/about'},
          ],
        },
      ],
      copyright: `By Ariel Castromayor, Craig Watson, Kelly Haylock, and Ron Goerzen.<br />LRNT 524 Assignment 2, Royal Roads University, ${new Date().getFullYear()}.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
