export const SITE_URL = 'https://witscraper.vercel.app';

export const ROUTE_SEO = [
  {
    match: '/csv-maker',
    title: 'Shopify CSV Master Tool – WitScraper',
    description:
      'Edit, bulk-map, and export Shopify-import compatible product CSV spreadsheets directly in your browser with zero server uploads.',
  },
  {
    match: '/shopifyaiprompts',
    title: 'Shopify AI Section Prompts – WitScraper',
    description:
      'Browse and copy senior-level Liquid section prompts engineered for responsive Shopify theme sections.',
  },
  {
    match: '/shopify-apps',
    title: 'Top Shopify Apps Directory – WitScraper',
    description:
      'Discover vetted Shopify apps across page builders, upsells, reviews, SEO, and operations with ratings and pricing notes.',
  },
  {
    match: '/docs',
    title: 'Documentation & Features – WitScraper',
    description:
      'Learn how WitScraper Chrome extension, Shopify CSV Master Tool, AI Prompts, and Apps Directory work.',
  },
  {
    match: '/founder',
    title: 'Meet the Founder (Sushant Gautam) – WitScraper',
    description:
      'Meet Sushant Gautam, full-stack developer and creator of WitScraper local-first Shopify tooling.',
  },
  {
    match: '/about-us',
    title: 'About Us – WitScraper',
    description:
      'Learn about WitScraper mission, 100% client-side privacy architecture, and open-source principles.',
  },
  {
    match: '/content',
    title: 'Contact Us – WitScraper',
    description:
      'Get in touch with Sushant Gautam for WitScraper feedback, bug reports, or open-source collaborations.',
  },
  {
    match: '/feedback',
    title: 'Share Feedback – WitScraper',
    description:
      'Rate WitScraper tools and suggest improvements for the Chrome extension, CSV Master Tool, and prompt library.',
  },
  {
    match: '/privacy',
    title: 'Privacy Policy – WitScraper',
    description:
      'WitScraper runs 100% locally inside your browser with zero external storage, tracking cookies, or telemetry.',
  },
  {
    match: '/terms',
    title: 'Terms of Service – WitScraper',
    description:
      'MIT open-source license terms and responsible usage guidelines for WitScraper.',
  },
];

export const DEFAULT_SEO = {
  match: '/',
  title: 'WitScraper – Shopify Product Scraper & CSV Tools',
  description:
    'Extract Shopify product catalogs, variants, prices, descriptions, and images locally in Chrome and export clean Shopify-import ready CSVs.',
};

export function getSeoForPath(pathname) {
  return ROUTE_SEO.find((entry) => pathname.startsWith(entry.match)) || DEFAULT_SEO;
}
