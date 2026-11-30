// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialsSidebar: [
    'welcome',
    {
      type: 'category',
      label: 'Webinstaller flashing',
      collapsed: false,
      items: [
        'webinstaller-flashing/heltec-lora32',
        'webinstaller-flashing/lilygo-tdeck',
      ],
    },
    {
      type: 'category',
      label: 'CLI flashing & source builds',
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
