import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { ArrowRightIcon, CodeIcon, PackageIcon, TableIcon } from './ui/Icons';
import '../styles/ToolsSummary.css';

const INCLUDED_RESOURCES = [
  {
    index: '01',
    icon: <CodeIcon size={18} />,
    tag: 'LIQUID PROMPTS',
    title: 'Shopify AI Section Prompts',
    desc: 'Ready-to-copy theme developer prompts to generate responsive custom Shopify Liquid sections, hero blocks, and product layouts.',
    meta: 'Homepage · Hero · Product · Marketing',
    ctaLabel: 'Browse AI Prompts',
    href: '/shopifyaiprompts',
  },
  {
    index: '02',
    icon: <PackageIcon size={18} />,
    tag: 'APP DIRECTORY',
    title: 'Curated Shopify Apps',
    desc: 'Vetted Shopify App Store recommendations across page builders, upsells, reviews, SEO, and fulfillment with ratings and pricing notes.',
    meta: 'Ratings · Pricing · Use-Case Notes',
    ctaLabel: 'Explore Shopify Apps',
    href: '/shopify-apps',
  },
  {
    index: '03',
    icon: <TableIcon size={18} />,
    tag: 'CSV UTILITY',
    title: 'Shopify CSV Master Tool',
    desc: 'Inspect, edit, bulk-map, and generate Shopify-import compatible product CSV spreadsheets directly in your browser.',
    meta: 'Bulk Mapping · Multi-Row Variants · Export',
    ctaLabel: 'Open CSV Tool',
    href: '/csv-maker',
  },
];

function ToolsSummary() {
  return (
    <section id="resources" className="tools-summary-section">
      <div className="section-container">
        <SectionHeader
          eyebrow="03 // INCLUDED RESOURCES"
          title="Prompts, Apps & CSV Tooling"
          subtitle="Alongside the Chrome extension, WitScraper includes a prompt library, curated app directory, and browser-based CSV editor."
          action={
            <Button href="/docs" variant="outline" size="sm" rightIcon={<ArrowRightIcon size={14} />}>
              View Docs
            </Button>
          }
        />

        <div className="tools-summary-strip">
          {INCLUDED_RESOURCES.map((item) => (
            <div className="tools-summary-col" key={item.index}>
              <div className="tools-summary-top">
                <span className="tools-summary-icon">{item.icon}</span>
                <span className="tools-summary-tag">{item.tag}</span>
              </div>

              <h3 className="tools-summary-title">{item.title}</h3>
              <p className="tools-summary-desc">{item.desc}</p>

              <div className="tools-summary-footer">
                <div className="tools-summary-meta">{item.meta}</div>
                <Button
                  href={item.href}
                  variant="outline"
                  size="sm"
                  rightIcon={<ArrowRightIcon size={13} />}
                >
                  {item.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ToolsSummary;
