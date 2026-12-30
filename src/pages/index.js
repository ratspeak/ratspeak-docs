import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import SearchBar from '@theme/SearchBar';
import '../css/hub.css';

const Arrow = () => (
  <svg
    className="hub-arrow"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false">
    <path d="M4.5 10h11M11 5.5 15.5 10 11 14.5" />
  </svg>
);

const RoleIcon = ({name}) => {
  const props = {
    viewBox: '0 0 20 20',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
  };
  switch (name) {
    case 'apps':
      return (
        <svg {...props}>
          <path d="M3.5 4.5h13v9H8l-4.5 3z" />
        </svg>
      );
    case 'radio':
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="2" />
          <path d="M6.8 6.8a4.5 4.5 0 0 0 0 6.4M13.2 6.8a4.5 4.5 0 0 1 0 6.4M4.3 4.3a8 8 0 0 0 0 11.4M15.7 4.3a8 8 0 0 1 0 11.4" />
        </svg>
      );
    case 'server':
      return (
        <svg {...props}>
          <rect x="3" y="3.5" width="14" height="5.5" rx="1.5" />
          <rect x="3" y="11" width="14" height="5.5" rx="1.5" />
          <path d="M6 6.25h.01M6 13.75h.01M10 6.25h4M10 13.75h4" />
        </svg>
      );
    case 'code':
    default:
      return (
        <svg {...props}>
          <path d="m7 6.5-3.5 3.5L7 13.5M13 6.5l3.5 3.5-3.5 3.5M11.2 4.5l-2.4 11" />
        </svg>
      );
  }
};

const ROLES = [
  {
    icon: 'apps',
    to: '/docs/getting-started/choosing-your-setup',
    title: 'Get started',
    short: 'Apps, chat & backups',
    desc: 'Install Ratspeak and Ratspeak Core on desktop or mobile, send private messages, join Channels, and back up your identity.',
    cta: 'Open app guides',
  },
  {
    icon: 'radio',
    to: '/docs/hardware/rnode-and-supported-boards',
    title: 'Hardware & radio',
    short: 'Handhelds & RNode',
    desc: 'Compare T-Deck Plus, T-Pager, Cardputer Adv, ThinkNode M9, and RNode boards, then flash firmware and tune antennas.',
    cta: 'Compare & flash hardware',
  },
  {
    icon: 'server',
    to: '/docs/deployment/infrastructure-and-ops',
    title: 'Run a server',
    short: 'VPS, Docker & hubs',
    desc: 'Run VPS Backbone hubs, Offline Inboxes (lxmd-rs), Docker stacks, Raspberry Pi gateways, and anti-flood firewalls.',
    cta: 'Deploy a server',
  },
  {
    icon: 'code',
    to: '/docs/developers/overview',
    title: 'Build with Rust',
    short: 'Crates, protocol & IPC',
    desc: 'Build on rsReticulum, rsLXMF, LRGP, and Lite MCU crates, with protocol concepts, CLI tools, and source builds.',
    cta: 'Read developer docs',
  },
];

const QUICK = [
  {to: '/docs/deployment/hardening-firewalls-and-anti-flood', label: 'Hardening, firewalls & anti-flood'},
  {to: '/docs/hardware/flashing-firmware', label: 'Flashing & backups'},
  {to: '/docs/reference/cli-tools-reference', label: 'CLI tools cheat sheet'},
  {to: '/docs/reference/troubleshooting', label: 'Troubleshooting'},
  {to: '/docs/reference/faq', label: 'FAQ'},
];

const START = [
  {num: '01', to: '/docs/getting-started/choosing-your-setup', label: 'Choose your setup', desc: 'Ratspeak and Ratspeak Core, a LoRa radio, a server, or a handheld.'},
  {num: '02', to: '/docs/getting-started/install-and-platform-setup', label: 'Install the apps', desc: 'macOS, Linux, Windows, Android, and iOS.'},
  {num: '03', to: '/docs/getting-started/your-first-session', label: 'Your first session', desc: 'Create an identity and send your first message in 5 minutes.'},
];

const SECTIONS = [
  {to: '/docs/getting-started/choosing-your-setup', title: 'Getting started', desc: 'Setup choices, installing both apps, upgrading from 1.x, and your first message.'},
  {to: '/docs/ratspeak-core/overview', title: 'Ratspeak Core', desc: 'Network, Hosting, Activity, Identity, Settings, headless servers, and mobile background apps.'},
  {to: '/docs/using-ratspeak/app-tour', title: 'Using Ratspeak', desc: 'Messaging, Channels, voice, Peers, Offline Inbox delivery, settings, and games.'},
  {to: '/docs/hardware/rnode-and-supported-boards', title: 'Hardware & handhelds', desc: 'Buying guide, flashing, supported boards, and LoRa RF.'},
  {to: '/docs/networking/interfaces-overview-and-design', title: 'Networking', desc: 'Shared instances, LoRa, Bluetooth, Serial/KISS, IP & I2P.'},
  {to: '/docs/deployment/infrastructure-and-ops', title: 'Running servers', desc: 'VPS, lxmd-rs, Docker, RPi gateways, hardening & firewalls.'},
  {to: '/docs/concepts/ratspeak-ecosystem', title: 'Concepts & protocol', desc: 'Reticulum, LXMF, crypto, stamps, ingress & interoperability.'},
  {to: '/docs/developers/overview', title: 'Developers', desc: 'Rust quickstarts, LRGP, Lite/FFI, two-repo source builds & host IPC.'},
  {to: '/docs/reference/configuration-reference', title: 'Reference', desc: 'rnsd-rs/lxmd-rs configs, CLI tools, troubleshooting, FAQ & licenses.'},
];

const HELP = [
  {href: 'https://ratspeak.org/discord', label: 'Discord', desc: 'Ask the community, get setup help, and share what you built.'},
  {href: 'https://github.com/ratspeak', label: 'GitHub', desc: 'Source code, issue trackers, releases, and contributions.'},
  {to: '/docs/reference/troubleshooting', label: 'Troubleshooting', desc: 'Fixes for installs, radios, interfaces, and message delivery.'},
];

const HUB_DESCRIPTION =
  'Guides for Ratspeak, Ratspeak Core, Reticulum, LoRa radios, handhelds, servers, and Rust protocol libraries.';

const HUB_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://docs.ratspeak.org/#website',
    name: 'Ratspeak Docs',
    url: 'https://docs.ratspeak.org/',
    description: HUB_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: {
      '@type': 'Organization',
      '@id': 'https://ratspeak.org/#organization',
      name: 'Ratspeak',
      url: 'https://ratspeak.org/',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://docs.ratspeak.org/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Ratspeak Docs',
    url: 'https://docs.ratspeak.org/',
    description: HUB_DESCRIPTION,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': 'https://docs.ratspeak.org/#website',
    },
  },
];

export default function Hub() {
  return (
    <Layout description={HUB_DESCRIPTION}>
      <Head>
        <meta name="twitter:title" content="Ratspeak Docs" />
        <meta name="twitter:description" content={HUB_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(HUB_SCHEMA)}</script>
      </Head>
      <main className="hub">
        <section className="hub-hero">
          <div className="hub-in">
            <h1 className="hub-title">Guides &amp; technical documentation.</h1>
            <p className="hub-lede">
              Install Ratspeak and Ratspeak Core, flash LoRa hardware, run servers, and build with the Rust crates.
            </p>
            <div className="hub-search">
              <SearchBar />
            </div>
            <nav className="hub-popular" aria-label="Popular destinations">
              <span className="hub-popular-label">Popular</span>
              <ul>
                {QUICK.map((q) => (
                  <li key={q.to}>
                    <Link to={q.to}>{q.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <div className="hub-body">
          <div className="hub-in">
            <nav className="hub-roles" aria-label="Start by role">
              {ROLES.map((r) => (
                <Link key={r.to} className="hub-role" to={r.to}>
                  <div className="hub-role-top">
                    <span className="hub-role-ic">
                      <RoleIcon name={r.icon} />
                    </span>
                    <span className="hub-role-mob-arrow" aria-hidden="true"><Arrow /></span>
                  </div>
                  <span className="hub-role-title">{r.title}</span>
                  <span className="hub-role-short">{r.short}</span>
                  <span className="hub-role-desc">{r.desc}</span>
                  <span className="hub-role-cta">
                    <span>{r.cta}</span>
                    <Arrow />
                  </span>
                </Link>
              ))}
            </nav>

            <nav className="hub-start" aria-labelledby="hub-start-title">
              <h2 id="hub-start-title" className="hub-h2">New here?</h2>
              <ol>
                {START.map((s) => (
                  <li key={s.to}>
                    <Link to={s.to}>
                      <span className="hub-step-num" aria-hidden="true">{s.num}</span>
                      <span className="hub-step-head">
                        <strong>{s.label}</strong>
                        <Arrow />
                      </span>
                      <span className="hub-step-desc">{s.desc}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <section className="hub-sections" aria-labelledby="hub-sections-title">
              <h2 id="hub-sections-title" className="hub-h2">Browse by topic</h2>
              <ul>
                {SECTIONS.map((sec) => (
                  <li key={sec.to}>
                    <Link to={sec.to}>
                      <span className="hub-section-head">
                        <strong>{sec.title}</strong>
                        <Arrow />
                      </span>
                      <span>{sec.desc}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="hub-help" aria-labelledby="hub-help-title">
              <h2 id="hub-help-title" className="hub-h2">Community &amp; help</h2>
              <ul>
                {HELP.map((h) => (
                  <li key={h.to || h.href}>
                    {h.to ? (
                      <Link className="hub-help-card hub-help-card--internal" to={h.to}>
                        <span className="hub-help-head">
                          <strong>{h.label}</strong>
                          <span className="hub-help-glyph" aria-hidden="true">→</span>
                        </span>
                        <span>{h.desc}</span>
                      </Link>
                    ) : (
                      <a className="hub-help-card hub-help-card--external" href={h.href}>
                        <span className="hub-help-head">
                          <strong>{h.label}</strong>
                          <span className="hub-help-glyph" aria-hidden="true">↗</span>
                        </span>
                        <span>{h.desc}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </Layout>
  );
}
