# WitScraper – Shopify Product Scraper

Official web platform for **WitScraper** — an open-source, local-first Chrome extension for inspecting Shopify storefronts and exporting product catalogs to Shopify-import compatible CSVs, paired with browser-based Shopify tools.

**Extension Repository:** [github.com/Iamsushantgautam/WitScraper-Shopify-Product-Scraper](https://github.com/Iamsushantgautam/WitScraper-Shopify-Product-Scraper)

---

## Included Modules & Routes

| Route | Description |
| --- | --- |
| `/` | Landing page featuring Hero preview, Why WitScraper, Capabilities matrix, Included Resources overview, 4-step Chrome setup guide, and Creator section |
| `/csv-maker` | **CSV Master Tool** — inspect, edit, bulk-map, and export Shopify-compatible product CSV spreadsheets in the browser |
| `/shopifyaiprompts` | **Shopify AI Prompts** — searchable library of Liquid section prompts fetched via WitVault public API |
| `/shopify-apps` | **Shopify Apps Directory** — curated directory of Shopify apps with category filters, ratings, and pricing notes |
| `/docs` | Documentation, feature breakdown, and frequently asked questions |
| `/founder` | Creator profile, engineering principles, and social channels |
| `/about-us` | Project mission and core pillars |
| `/content` | Contact form powered by Web3Forms |
| `/feedback` | Product rating and feedback form powered by Web3Forms |
| `/privacy` & `/terms` | Privacy Policy (100% local execution) and MIT License terms |

---

## Tech Stack

- **Framework:** React `^19.2.6` + Vite `^8.0.12`
- **Data Utilities:** `papaparse` `^5.5.3`, `xlsx` `^0.18.5`
- **Styling:** Custom CSS with sharp `0px` architectural geometry, `Inter` & `JetBrains Mono` typography, and reusable UI primitives (`src/components/ui/`)
- **External Services (Server-Side Proxied via `/api/*`):**
  - WitVault API (`WITVAULT_API_KEY`) for prompts and curated Shopify apps
  - Web3Forms API (`WEB3FORMS_ACCESS_KEY`) for contact and feedback form submissions

---

## Project Structure

```text
├── public/                     # Favicons, web manifest, and brand icons (/icons/*)
├── src/
│   ├── assets/                 # Bundled images (witcraper.png, about2.jpg)
│   ├── components/
│   │   ├── ui/                 # Reusable Button, SectionHeader, and SVG Icons
│   │   ├── Home.jsx            # Main landing page composition
│   │   ├── Hero.jsx
│   │   ├── WhyChoose.jsx
│   │   ├── Features.jsx
│   │   ├── ToolsSummary.jsx
│   │   ├── InstallGuide.jsx
│   │   ├── CreatorSpotlight.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── siteInfo.js         # Centralized project metadata, creator bio, and social links
│   ├── pages/                  # Founder, AboutUs, Docs, Content, Feedback, Privacy, Terms
│   ├── Shopify AI Prompts/     # Standalone AI prompt library page & card components
│   ├── Shopify CSV File Maker/ # Browser-based Shopify CSV editor & exporter
│   ├── ShopifyApps/            # Standalone Shopify apps directory & filters
│   ├── styles/                 # Component-scoped stylesheets
│   ├── App.jsx                 # Client-side route dispatcher
│   └── index.css               # Global design tokens and base typography
├── .env.example                # Environment variable template
├── index.html                  # HTML entry with favicon & Google Fonts setup
├── package.json
└── vite.config.js
```

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your keys:

```env
WITVAULT_API_KEY=your_public_api_key_here
WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

### 3. Available Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Installing the Chrome Extension

1. Download the archive from [GitHub](https://github.com/Iamsushantgautam/WitScraper-Shopify-Product-Scraper/archive/refs/heads/main.zip) and unzip it locally.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.

---

## Creator & License

Built by **Sushant Gautam**:

- Portfolio: [sushant.online](https://www.sushant.online)
- GitHub: [@Iamsushantgautam](https://github.com/Iamsushantgautam)
- LinkedIn: [iamsushantgautam](https://www.linkedin.com/in/iamsushantgautam)
- Instagram: [@sushant.webdev](https://instagram.com/sushant.webdev)

Released under the **MIT License**.
