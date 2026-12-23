import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import SearchBar from '@theme/SearchBar';
import '../css/hub.css';

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ROLES = [
  {
    to: '/docs/getting-started/choosing-your-setup',
    tag: 'End users',
    title: 'App Users',
    desc: 'Install Ratspeak and Ratspeak Core on desktop or mobile, send private messages, join Channels, and back up your identity.',
    cta: 'Start with the apps',
  },
  {
    to: '/docs/hardware/rnode-and-supported-boards',
    tag: 'LoRa & handhelds',
    title: 'Hardware',
    desc: 'Compare T-Deck Plus, T-Pager, Cardputer Adv, ThinkNode M9, and RNode boards — then flash and tune antennas.',
    cta: 'Hardware & flashing',
  },
  {
    to: '/docs/deployment/infrastructure-and-ops',
    tag: 'Infrastructure',
    title: 'Server Ops',
    desc: 'Run VPS Backbone hubs, Offline Inboxes (lxmd-rs), Docker stacks, Raspberry Pi gateways, and anti-flood firewalls.',
    cta: 'Run a node',
  },
  {
    to: '/docs/developers/overview',
    tag: 'Rust & protocol',
    title: 'Developers',
    desc: 'Build on rsReticulum, rsLXMF, LRGP, and Lite MCU crates — plus protocol concepts, CLI tools, and source builds.',
    cta: 'Explore developer docs',
  },
];

const QUICK = [
  {to: '/docs/deployment/hardening-firewalls-and-anti-flood', label: 'Hardening, Firewalls & Anti-flood'},
  {to: '/docs/hardware/flashing-firmware', label: 'Flashing & backups'},
  {to: '/docs/reference/cli-tools-reference', label: 'CLI tools cheat sheet'},
  {to: '/docs/reference/troubleshooting', label: 'Troubleshooting'},
  {to: '/docs/reference/faq', label: 'FAQ'},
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
  {to: '/docs/reference/configuration-reference', title: 'Reference', desc: 'rnsd/lxmd configs, CLI tools, troubleshooting, FAQ & licenses.'},
];

const START = [
  {to: '/docs/getting-started/choosing-your-setup', label: 'Choose your setup', desc: 'Ratspeak and Ratspeak Core, a LoRa radio, a server, or a handheld.'},
  {to: '/docs/getting-started/install-and-platform-setup', label: 'Install the apps', desc: 'macOS, Linux, Windows, Android, and iOS.'},
  {to: '/docs/getting-started/your-first-session', label: 'Your first session', desc: 'Create an identity and send your first message in 5 minutes.'},
];

const HELP = [
  {href: 'https://ratspeak.org/discord', label: 'Discord', desc: 'Ask the community and share what you built.'},
  {href: 'https://ratspeak.org/telegram', label: 'Telegram', desc: 'Updates and announcements.'},
  {href: 'https://github.com/ratspeak', label: 'GitHub', desc: 'Source, issues, and contributions.'},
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
      name: 'Ratspeak',
      url: 'https://ratspeak.org/',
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
            <h1 className="hub-title">Guides &amp; technical<br /><span className="hub-nowrap">documentation.</span></h1>
            <div className="hub-hero-row">
              <p className="hub-lede">Guides for Ratspeak, Ratspeak Core, and handhelds, server hardening and operations, and Rust developer documentation.</p>
              <div className="hub-search"><SearchBar /></div>
            </div>
          </div>
        </section>

        <div className="hub-in">
          <div className="hub-roles" aria-label="Start by role">
            {ROLES.map(r => (
              <Link key={r.to} className="hub-role" to={r.to}>
                <span className="hub-role-tag">{r.tag}</span>
                <span className="hub-role-title">{r.title}</span>
                <span className="hub-role-desc">{r.desc}</span>
                <span className="hub-path-cta">{r.cta}<Arrow /></span>
              </Link>
            ))}
          </div>

          <nav className="hub-quick" aria-label="Popular destinations">
            <span className="hub-quick-label">Quick links</span>
            <ul>
              {QUICK.map(q => (
                <li key={q.to}><Link to={q.to}>{q.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="hub-start" aria-labelledby="hub-start-title">
            <h2 id="hub-start-title" className="hub-h2">New here?</h2>
            <ol>
              {START.map((s, i) => (
                <li key={s.to}>
                  <Link to={s.to}>
                    <span className="hub-n" aria-hidden="true">{i + 1}</span>
                    <strong>{s.label}</strong>
                    <span>{s.desc}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <section className="hub-sections" aria-labelledby="hub-sections-title">
            <h2 id="hub-sections-title" className="hub-h2">Browse all sections</h2>
            <ul>
              {SECTIONS.map(sec => (
                <li key={sec.to}>
                  <Link to={sec.to}>
                    <strong>{sec.title}</strong>
                    <span>{sec.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="hub-help" aria-labelledby="hub-help-title">
            <h2 id="hub-help-title" className="hub-h2">Still stuck?</h2>
            <ul>
              {HELP.map(h => (
                <li key={h.href}>
                  <a href={h.href}>
                    <strong>{h.label}<span aria-hidden="true">&nbsp;↗</span></strong>
                    <span>{h.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}
