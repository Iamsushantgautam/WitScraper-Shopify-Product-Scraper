/**
 * Centralized Creator, Social Media, and Project Information.
 * Update your details, social URLs, or contact email here in one place.
 */

import founderPhotoImg from '../assets/about2.jpg';

export const PROJECT_INFO = {
  name: 'WitScraper',
  version: '1.0.0',
  year: '2026',
  license: 'MIT License',
  repoUrl: 'https://github.com/Iamsushantgautam/WitScraper-Shopify-Product-Scraper',
  downloadUrl: 'https://github.com/Iamsushantgautam/WitScraper-Shopify-Product-Scraper/archive/refs/heads/main.zip',
  downloadFileName: 'WitScraper-Shopify-Product-Scraper-main.zip',
  description:
    'Local-first Shopify catalog extractor and CSV utilities built for store owners and theme developers.',
  logos: {
    sm: '/icons/icon-16.png',
    md: '/icons/icon-32.png',
    lg: '/icons/icon-48.png',
    xl: '/icons/icon-128.png',
  },
};

export const CREATOR_INFO = {
  name: 'Sushant Gautam',
  firstName: 'Sushant',
  role: 'Creator & Dev',
  tagline: 'Developer Utilities & E-Commerce Tooling',
  email: 'iamsushantgatam@gmail.com',
  portfolioUrl: 'https://www.sushant.online',
  portfolioLabel: 'Sushant.online',
  avatar: founderPhotoImg,
  founderPhoto: founderPhotoImg,
  securityNote: '100% Local · Zero Trackers',
  shortBio:
    'WitScraper was built to give store owners, analysts, and Shopify theme developers direct access to product catalog data without monthly subscriptions, external APIs, or privacy trade-offs. Every extraction runs locally in your browser with clean, inspectable source code.',
};

export const FOUNDER_PROFILE = {
  eyebrow: '01 // FOUNDER',
  greeting: 'Hello,',
  introPrefix: "I'm",
  title: 'Meet the Founder',
  subtitle: 'Full-Stack Developer & Creator of WitScraper. Building fast, local-first Shopify tooling.',
  ctaLabel: "Let's Collaborate",
  metrics: [
    { value: '100%', label: 'CLIENT-SIDE LOCAL EXECUTION' },
    { value: '33+', label: 'SHOPIFY CSV SCHEMA COLUMNS' },
    { value: 'MIT', label: 'OPEN SOURCE LICENSE' },
  ],
  paragraphs: [
    'Hi, I am Sushant Gautam—an independent full-stack developer focused on building fast e-commerce utilities, Chrome extensions, and clean React applications. I started WitScraper to make Shopify store auditing and catalog migration straightforward.',
    'Many catalog tools are locked behind recurring subscriptions, export caps, or opaque cloud relays. WitScraper runs entirely inside your browser sandbox, reading active Shopify storefront records directly and locally.',
    'If you have feedback, feature ideas, or want to collaborate on open-source e-commerce utilities, connect with me through any of the channels listed here.',
  ],
  specs: [
    { label: 'FOCUS', value: 'Chrome Extensions & Shopify' },
    { label: 'ARCHITECTURE', value: '100% Client-Side Local' },
    { label: 'LICENSE', value: 'Open Source (MIT)' },
    { label: 'PRIVACY', value: 'Zero Telemetry' },
  ],
  highlights: [
    {
      index: '01',
      title: 'Functional UI Precision',
      desc: 'Interfaces stripped of unnecessary visual clutter so data, controls, and exports stay immediately scannable.',
    },
    {
      index: '02',
      title: 'Source Transparency',
      desc: 'Readable, inspectable code distributed as an open-source unpacked Chrome extension with no obfuscated bundles.',
    },
    {
      index: '03',
      title: 'Privacy by Default',
      desc: 'Every catalog scan and CSV build happens on your machine—zero external storage, accounts, or tracking scripts.',
    },
  ],
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Iamsushantgautam',
    url: 'https://github.com/Iamsushantgautam',
    iconClass: 'fab fa-github',
    color: '#181717',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'iamsushantgautam',
    url: 'https://www.linkedin.com/in/iamsushantgautam',
    iconClass: 'fab fa-linkedin',
    color: '#0a66c2',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'sushant.online',
    url: 'https://www.sushant.online',
    iconClass: 'fas fa-globe',
    color: '#008060',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@sushant.webdev',
    url: 'https://instagram.com/sushant.webdev',
    iconClass: 'fab fa-instagram',
    color: '#e4405f',
  },
];
