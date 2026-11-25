import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// The site is built once per language. This is true during the French build.
const isFrench = process.env.DOCUSAURUS_CURRENT_LOCALE === 'fr';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)
const config: Config = {
  title: isFrench ? 'Guide de terrain SIMDUT' : 'WHMIS Field Guide',
  tagline: isFrench
    ? 'Évaluation authentique pour les agents de sécurité en construction'
    : 'Authentic assessment for construction safety officers',
  favicon: 'img/logo.png?v=6',
  future: {
    v4: true,
  },

  // One saved colour mode for both languages. Without this, each language
  // remembers its own light or dark setting.
  storage: {
    type: 'localStorage',
    namespace: false,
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

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'fr'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        searchBarPosition: 'right',
        searchBarShortcutHint: false,
      },
    ],
  ],

  // Optional: reading progress ticks. Remove this line to switch the feature off.
  clientModules: ['./src/progress/index.ts'],

  themeConfig: {
        docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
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
        {
          type: 'dropdown',
          label: 'The guide',
          to: '/docs/guide',
          position: 'left',
          items: [
            {to: '/docs/guide/know-your-learners', label: 'Know your learners'},
            {to: '/docs/guide/plan-the-learning', label: 'Plan the learning'},
            {to: '/docs/guide/teach-and-practise', label: 'Teach and practise'},
            {to: '/docs/guide/check-the-learning', label: 'Check the learning'},
            {to: '/docs/references', label: 'References'},
          ],
        },
        {
          type: 'dropdown',
          label: 'Resources',
          to: '/docs/resources',
          position: 'left',
          items: [
            {to: '/docs/resources/pictograms', label: 'WHMIS pictograms'},
            {to: '/docs/resources/certificate', label: 'Certificate template'},
          ],
        },
        {
          type: 'dropdown',
          label: 'AI',
          to: '/docs/ai',
          position: 'left',
          items: [
            {to: '/docs/ai-review', label: 'AI review'},
            {to: '/docs/ai-use', label: 'AI use'},
          ],
        },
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
            {label: 'Resources', to: '/docs/resources'},            
          ],
        },
        {
          title: 'The project',
          items: [
            {label: 'AI review', to: '/docs/ai-review'},
            {label: 'AI use', to: '/docs/ai-use'},
            {label: 'About', to: '/docs/about'},
          ],
        },
      ],
      copyright: `By Ariel Castromayor, Craig Watson, Kelly Haylock, and Ron Goerzen.<br />LRNT 524 Assignment 2, Royal Roads University, ${new Date().getFullYear()}.`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
