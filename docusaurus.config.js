// @ts-check
import {readFileSync} from 'node:fs';
import ratspeakPrism from './src/prism/ratspeak.js';
import tutorialSteps from './src/rehype/tutorial-steps.js';
import wrapTables from './src/rehype/wrap-tables.js';
import {socialLinksHtml} from './src/components/socialLinks.js';

const siteUrl = 'https://docs.ratspeak.org';
const siteDescription =
  'Guides for using Ratspeak, Ratspeak Core, Reticulum, LoRa, hardware devices, deployment, and private mesh networking.';
const docsImage = 'https://ratspeak.org/assets/seo/og-docs.png?v=ab7b1795';
const site = 'https://ratspeak.org';
const ext = '<span aria-hidden="true">&nbsp;↗</span>';
const mark = readFileSync('static/img/ratspeak-mark-band.svg', 'utf8').trim()
  .replace('fill="#f1f5ff"', 'fill="currentColor" class="brand-mark" aria-hidden="true" focusable="false"');
const footerMarkup = `
  <div class="foot-main">
    <div class="foot-brand">
      <div class="brand"><a class="brand" href="${site}/" aria-label="Ratspeak home">${mark}<span class="brand-word">ratspeak</span></a></div>
      <p>Built on <a href="/docs/concepts/what-is-reticulum">Reticulum</a></p>
    </div>
    <nav class="foot-cols" aria-label="Footer">
      <div><h2>Product</h2><ul><li><a href="${site}/download.html">Download</a></li><li><a href="/">Docs</a></li><li><a href="${site}/map.html">Map</a></li><li><a href="${site}/portal.html">Holder portal</a></li></ul></div>
      <div><h2>Source</h2><ul><li><a href="https://github.com/ratspeak">GitHub${ext}</a></li><li><a href="https://github.com/ratspeak/Ratspeak">Ratspeak${ext}</a></li><li><a href="https://github.com/ratspeak/ratspeak-core">Ratspeak Core${ext}</a></li><li><a href="https://github.com/ratspeak/ratspeak-handheld">Handheld firmware${ext}</a></li><li><a href="https://github.com/ratspeak/rsReticulum">Reticulum in Rust${ext}</a></li><li><a href="https://github.com/ratspeak/ratspeak-docs">These docs${ext}</a></li></ul></div>
      <div><h2>Community</h2><ul><li><a href="${site}/discord">Discord${ext}</a></li><li><a href="${site}/telegram">Telegram${ext}</a></li><li><a href="${site}/community-guidelines.html">Guidelines</a></li><li><a href="${site}/token.html">Community token</a></li><li><a href="${site}/zen.html">Zen of Reticulum</a></li></ul></div>
      <div><h2>Help &amp; legal</h2><ul><li><a href="${site}/support.html">Support</a></li><li><a href="${site}/privacy.html">Privacy</a></li><li><a href="${site}/terms.html">Terms</a></li></ul></div>
    </nav>
  </div>
  <div class="foot-bar">
    <p>© 2026 Ratspeak LLC - <a href="/docs/reference/licenses">Licenses</a></p>
  </div>
`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Ratspeak Docs',
  tagline: siteDescription,

  future: {
    v4: true,
    experimental_vcs: 'default-v1',
  },

  markdown: {
    format: 'mdx',
    mermaid: true,
  },

  url: siteUrl,
  baseUrl: '/',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  // Highlights Docs in the custom HTML navbar based on the current path, since
  // the navbar markup is static and shared.
  clientModules: [
    require.resolve('./src/js/navbarActive.js'),
    require.resolve('./src/js/mobileSidebar.js'),
    require.resolve('./src/js/searchShortcut.js'),
    require.resolve('./src/js/themeHandoff.js'),
  ],

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/dm-sans.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/dm-sans-bold.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'style',
      attributes: {},
      innerHTML:
        "@font-face{font-family:'DM Sans';src:url('/fonts/dm-sans.woff2') format('woff2');font-weight:400;font-display:swap}" +
        "@font-face{font-family:'DM Sans';src:url('/fonts/dm-sans-bold.woff2') format('woff2');font-weight:700;font-display:swap}",
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/favicon.ico',
        sizes: 'any',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/favicon.svg',
        type: 'image/svg+xml',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'mask-icon',
        href: '/favicon.svg',
        color: '#1838ed',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/site.webmanifest',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#111b2e',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'application-name',
        content: 'Ratspeak',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'apple-mobile-web-app-title',
        content: 'Ratspeak',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'msapplication-TileColor',
        content: '#111b2e',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'msapplication-TileImage',
        content: '/assets/seo/web-app-icon-192.png',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'color-scheme',
        content: 'dark light',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:site_name',
        content: 'Ratspeak',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:type',
        content: 'website',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:image:secure_url',
        content: docsImage,
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:image:width',
        content: '1200',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:image:height',
        content: '630',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:image:alt',
        content:
          'Ratspeak Docs — Guides for Reticulum, LoRa, hardware, deployment, and private mesh networking.',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:site',
        content: '@ratspeakorg',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:image:alt',
        content:
          'Ratspeak Docs — Guides for Reticulum, LoRa, hardware, deployment, and private mesh networking.',
      },
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    localeConfigs: {
      en: {
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/docs',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/ratspeak/ratspeak-docs/edit/main/',
          rehypePlugins: [wrapTables],
        },
        blog: false,
        sitemap: {
          lastmod: 'date',
          ignorePatterns: ['/search', '/search/**'],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    function themeHandoffPlugin(context) {
      const key = `theme${context.siteStorage.namespace}`;
      return {
        name: 'ratspeak-theme-handoff',
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: 'script',
                innerHTML: `(()=>{try{const k=${JSON.stringify(key)},u=new URL(location.href),q=u.searchParams.get('theme');let t;if(q==='light'||q==='dark'||q==='auto'){t=q;try{if(q==='auto'){localStorage.removeItem(k);localStorage.setItem(k+'-auto','1')}else{localStorage.setItem(k,q);localStorage.removeItem(k+'-auto')}}catch(e){}u.searchParams.delete('theme');history.replaceState(null,'',u.pathname+u.search+u.hash)}else{try{t=localStorage.getItem(k)}catch(e){}}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';const m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#fbfcff':'#111b2e')}catch(e){}})()`,
              },
            ],
          };
        },
      };
    },
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'tutorials',
        path: 'tutorials',
        routeBasePath: 'tutorials',
        sidebarPath: './sidebars-tutorials.js',
        editUrl: 'https://github.com/ratspeak/ratspeak-docs/edit/main/',
        rehypePlugins: [tutorialSteps, wrapTables],
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/tutorials/networking/placeholder',
            to: '/docs/networking/interfaces-overview-and-design',
          },
          {from: '/docs/products/ratspeak', to: '/docs'},
          {from: '/docs/products/rsdeck', to: '/docs/hardware/t-deck-plus'},
          {from: '/docs/products/rspager', to: '/docs/hardware/t-pager'},
          {from: '/docs/products/rscardputer', to: '/docs/hardware/cardputer-adv'},
          {from: '/docs/products/thinknode-m9', to: '/docs/hardware/thinknode-m9'},
          {from: '/docs/products/rsnode', to: '/docs/hardware/rsnode'},
          {from: '/docs/products/rsreticulum', to: '/docs/developers/rsreticulum'},
          {from: '/docs/products/rslxmf', to: '/docs/developers/rslxmf'},
          {from: '/docs/products/rslxst', to: '/docs/developers/rslxst'},
          {from: '/docs/products/lrgp', to: '/docs/developers/lrgp'},
          {from: '/docs/products/lxmface', to: '/docs/developers/lxmface'},
          {from: '/docs/products/ratkey', to: '/docs/developers/ratkey'},
          {from: '/docs/products/rngit', to: '/docs/developers/rngit'},
          {
            from: '/docs/using-ratspeak/identity-and-backups',
            to: '/docs/ratspeak-core/identity',
          },
        ],
      },
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: ['docs', 'tutorials'],
        // Hash input only; must list every indexed docs source dir.
        docsDir: ['docs', 'tutorials'],
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutKeymap: 'mod+k',
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      mermaid: {
        theme: {
          light: 'base',
          dark: 'base',
        },
        options: {
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 15,
          flowchart: {
            htmlLabels: true,
            curve: 'basis',
            padding: 14,
            nodeSpacing: 32,
            rankSpacing: 44,
            wrappingWidth: 240,
            useMaxWidth: false,
          },
          state: {
            dividerMargin: 10,
            padding: 14,
            useMaxWidth: false,
          },
          sequence: {
            width: 126,
            height: 46,
            actorMargin: 28,
            messageMargin: 38,
            boxMargin: 8,
            noteMargin: 10,
            mirrorActors: false,
            useMaxWidth: false,
            actorFontFamily: "'DM Sans', system-ui, sans-serif",
            actorFontSize: 14,
            messageFontFamily: "'DM Sans', system-ui, sans-serif",
            messageFontSize: 14,
            noteFontFamily: "'DM Sans', system-ui, sans-serif",
            noteFontSize: 13,
          },
          themeVariables: {
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: '15px',
            edgeLabelBackground: 'transparent',
            tertiaryColor: 'transparent',
          },
        },
      },
      image: docsImage,
      navbar: {
        title: 'ratspeak',
        logo: {alt: '', href: `${site}/`, target: '_self', src: 'img/ratspeak-mark-band.svg'},
        items: [
          {
            type: 'html',
            position: 'left',
            className: 'rs-nav-item',
            value: `<nav class="rs-nav" aria-label="Main navigation"><a href="${site}/map.html">Map</a><a href="/" data-section="docs">Docs</a><a href="${site}/#reticulum">How it works</a><a href="${site}/token.html">Token</a></nav>`,
          },
          {type: 'html', position: 'right', className: 'rs-social-item', value: `<div class="rs-social">${socialLinksHtml}</div>`},
          {type: 'html', position: 'right', className: 'rs-download-item', value: `<a class="header-download" href="${site}/download.html">Download</a>`},
        ],
      },
      footer: {
        style: 'light',
        copyright: footerMarkup,
      },
      prism: {
        theme: ratspeakPrism,
        darkTheme: ratspeakPrism,
        additionalLanguages: [
          'bash',
          'ini',
          'toml',
          'rust',
          'powershell',
          'yaml',
          'docker',
          'python',
          'json',
        ],
      },
    }),
};

export default config;
