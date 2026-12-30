// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialsSidebar: [
    'welcome',
    {
      type: 'category',
      label: 'Web flasher',
      description:
        'Use the browser installer for supported RNode boards or Ratspeak Handheld.',
      collapsed: false,
      items: [
        'webinstaller-flashing/heltec-lora32',
        'webinstaller-flashing/lilygo-tdeck',
      ],
    },
    {
      type: 'category',
      label: 'CLI flashing & source builds',
      description:
        'Build Ratspeak Handheld or install upstream RNode with the appropriate tools.',
      collapsed: false,
      items: [
        'flashing-from-source/prerequisites',
        'flashing-from-source/heltec-lora32',
        'flashing-from-source/lilygo-tdeck',
      ],
    },
  ],
};

export default sidebars;
