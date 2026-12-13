import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import {
  ArrowRightIcon,
  CodeIcon,
  FilterIcon,
  SearchIcon,
  ShieldIcon,
  SlidersIcon,
  TableIcon,
} from './ui/Icons';
import '../styles/Features.css';

function Features() {
  const features = [
    {
      index: '01',
      icon: <SearchIcon size={18} />,
      name: 'Shopify Auto-Detection',
      desc: 'Identifies Shopify storefront endpoints automatically in your active tab with zero manual configuration.',
    },
    {
      index: '02',
      icon: <CodeIcon size={18} />,
      name: 'Complete Metadata Extraction',
      desc: 'Captures variants, titles, HTML descriptions, handles, inventory status, image assets, prices, and tags.',
    },
    {
      index: '03',
      icon: <SlidersIcon size={18} />,
      name: 'Catalog Diagnostics',
      desc: 'Inspects store collections, active theme version, oldest and newest product timestamps, and SKU counts.',
    },
    {
      index: '04',
      icon: <TableIcon size={18} />,
      name: 'Shopify-Ready CSV Output',
      desc: 'Formats multi-row variant exports that match the official Shopify Admin CSV import schema directly.',
    },
    {
      index: '05',
      icon: <FilterIcon size={18} />,
      name: 'Flexible Export Scope',
      desc: 'Export the full product catalog, scope down to a single collection, or pick specific rows before download.',
    },
    {
      index: '06',
      icon: <ShieldIcon size={18} />,
      name: 'Local-First & Zero Tracking',
      desc: 'Runs entirely inside your browser as an unpacked extension. No accounts, external servers, or telemetry.',
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="section-container">
        <SectionHeader
          eyebrow="02 // CAPABILITIES"
          title="Designed for Speed & Schema Accuracy"
          subtitle="Direct access to structured Shopify catalog data without subscriptions or third-party relays."
          action={
            <Button href="/docs" variant="outline" size="sm" rightIcon={<ArrowRightIcon size={14} />}>
              Read Documentation
            </Button>
          }
        />

        <div className="features-matrix">
          {features.map((feat) => (
            <div className="feature-cell" key={feat.index}>
              <div className="feature-cell-top">
                <span className="feature-cell-icon">{feat.icon}</span>
                <span className="feature-cell-index">{feat.index}</span>
              </div>
              <h3 className="feature-name">{feat.name}</h3>
              <p className="feature-desc">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
