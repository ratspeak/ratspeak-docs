// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'what-is-ratspeak',
    {
      type: 'category',
      label: 'Getting started',
      description:
        'Choose your setup, install Ratspeak and Ratspeak Core, upgrade from 1.x, and send your first message.',
      items: [
        'getting-started/choosing-your-setup',
        'getting-started/install-and-platform-setup',
        'getting-started/your-first-session',
        'getting-started/upgrading-from-ratspeak-1x',
      ],
    },
    {
      type: 'category',
      label: 'Ratspeak Core',
      description:
        'Manage your network, hosting, activity, identities, settings, and headless host.',
      items: [
        'ratspeak-core/overview',
        'ratspeak-core/network',
        'ratspeak-core/hosting',
        'ratspeak-core/activity',
        'ratspeak-core/identity',
        'ratspeak-core/settings',
        'ratspeak-core/headless',
        'ratspeak-core/iphone-and-ipad',
        'ratspeak-core/android',
      ],
    },
    {
      type: 'category',
      label: 'Using Ratspeak',
      description:
        'Day-to-day guides for messaging, Channels, voice, peers, Offline Inbox delivery, settings, and games.',
      items: [
        'using-ratspeak/app-tour',
        'using-ratspeak/messaging-and-contacts',
        'using-ratspeak/formatting-messages',
        'using-ratspeak/channels',
        'using-ratspeak/voice-and-calls',
        'using-ratspeak/network-and-peers',
        'using-ratspeak/offline-inbox',
        'using-ratspeak/settings-and-identity',
        'using-ratspeak/games',
      ],
    },
    {
      type: 'category',
      label: 'Hardware & handhelds',
      description:
        'Supported boards, firmware flashing, antennas, and range planning.',
      items: [
        'hardware/rnode-and-supported-boards',
        'hardware/flashing-firmware',
        'hardware/handheld-guide',
        {
          type: 'category',
          label: 'Supported devices',
          items: [
            'hardware/t-deck-plus',
            'hardware/t-pager',
            'hardware/cardputer-adv',
            'hardware/thinknode-m9',
            'hardware/rsnode',
          ],
        },
        'hardware/antennas-range-and-power',
      ],
    },
    {
      type: 'category',
      label: 'Networking',
      description:
        'Configure LoRa, Bluetooth, serial, IP, and I2P interfaces.',
      items: [
        'networking/interfaces-overview-and-design',
        'networking/shared-instances-and-topologies',
        'networking/lora-and-rnode',
        'networking/bluetooth-interfaces',
        'networking/serial-and-packet-radio',
        'networking/ip-internet-and-i2p',
      ],
    },
    {
      type: 'category',
      label: 'Running servers',
      description:
        'Deployment patterns from friend groups to city-scale meshes.',
      items: [
        'deployment/overview',
        'deployment/infrastructure-and-ops',
        'deployment/vps-and-backbone',
        'deployment/offline-inbox-lxmd',
        'deployment/docker-and-compose',
        'deployment/raspberry-pi-gateway',
        'deployment/hardening-firewalls-and-anti-flood',
        'deployment/monitoring-and-upgrades',
        'deployment/hosting-a-channel-hub',
        'deployment/home-or-friend-group',
        'deployment/community-mesh',
        'deployment/off-grid-emergency',
      ],
    },
    {
      type: 'category',
      label: 'Concepts & protocol',
      description:
        'How Reticulum, LXMF, and the Ratspeak ecosystem work under the hood.',
      items: [
        'concepts/ratspeak-ecosystem',
        'concepts/what-is-reticulum',
        'concepts/key-concepts-and-glossary',
        'concepts/protocol-architecture',
        'concepts/links-and-lxmf',
        'concepts/cryptography-and-protection',
        'concepts/stamps-ingress-and-blackholes',
        'concepts/protocol-interoperability',
        'concepts/bluetooth-peer-protocol',
      ],
    },
    {
      type: 'category',
      label: 'Developers',
      description:
        'Rust crates, protocol quickstarts, embedded targets, Tauri IPC, and contributing guides.',
      items: [
        'developers/overview',
        'developers/quickstart-reticulum-rust',
        'developers/quickstart-lxmf-rust',
        'developers/building-lrgp-games',
        'developers/embedded-lite-and-handheld',
        'developers/app-architecture-and-contributing',
        'reference/building-from-source',
        'reference/tauri-ipc-reference',
        {
          type: 'category',
          label: 'Libraries & tools',
          items: [
            'developers/rsreticulum',
            'developers/rslxmf',
            'developers/lrgp',
            'developers/rngit',
            'developers/lxmface',
            'developers/ratkey',
            'developers/rslxst',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      description:
        'Configuration reference, IPC API, build instructions, FAQ, and troubleshooting.',
      items: [
        'reference/configuration-reference',
        'reference/lxmd-configuration',
        'reference/cli-tools-reference',
        'reference/troubleshooting',
        'reference/faq',
        'reference/comparison',
        'reference/keyboard-shortcuts',
        'reference/licenses',
      ],
    },
  ],
};

export default sidebars;
