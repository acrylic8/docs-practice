// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Brightwave Help',
  tagline: 'A practice docs site with invented content',
  url: 'https://acrylic8.github.io',
  baseUrl: '/docs-practice/',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', { docs: { routeBasePath: '/', sidebarPath: './sidebars.js' }, blog: false, theme: {} }],
  ],
  themeConfig: { navbar: { title: 'Brightwave Help' } },
};
module.exports = config;
