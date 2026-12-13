import { useState } from 'react';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import {
  CheckIcon,
  CodeIcon,
  DownloadIcon,
  LockIcon,
  PackageIcon,
  ShieldIcon,
  TableIcon,
} from './ui/Icons';
import { PROJECT_INFO } from '../data/siteInfo';
import '../styles/WhyChoose.css';

const REASONS = [
  {
    id: 'accuracy',
    tone: 'green',
    icon: <CodeIcon size={18} />,
    title: 'Built for Shopify catalog accuracy',
    desc: 'Extracts HTML descriptions, multi-option variants, SKUs, image assets, and SEO metadata in a single local pass.',
    inspectorBadge: '142 RECORDS PARSED',
    inspectorLine: 'Variants, handles, prices & tags verified.',
  },
  {
    id: 'csv',
    tone: 'blue',
    icon: <TableIcon size={18} />,
    title: 'Direct CSV export, zero manual cleanup',
    desc: 'Generates multi-row product files formatted to match the official Shopify Admin CSV import schema immediately.',
    inspectorBadge: '33-COLUMN SCHEMA',
    inspectorLine: 'Ready for Shopify Admin > Products > Import.',
  },
  {
    id: 'privacy',
    tone: 'amber',
    icon: <ShieldIcon size={18} />,
    title: 'Save hours and skip monthly fees',
    desc: 'Runs directly inside Chrome with no account signup, usage caps, or external scraping servers.',
    inspectorBadge: '100% LOCAL EXECUTION',
    inspectorLine: 'Zero external relays or tracking scripts.',
  },
];

function WhyChoose() {
  const [activeId, setActiveId] = useState('accuracy');
  const activeReason = REASONS.find((r) => r.id === activeId) || REASONS[0];

  return (
    <section id="why-witscraper" className="why-section">
      <div className="section-container">
        <SectionHeader
          eyebrow="01 // WHY WITSCRAPER"
          title={`Why teams choose ${PROJECT_INFO.name}`}
          subtitle="Compare store catalogs faster, eliminate paid scraping tools, and export import-ready Shopify CSVs in seconds."
          action={
            <Button
              href={PROJECT_INFO.downloadUrl}
              download
              variant="primary"
              size="sm"
              leftIcon={<DownloadIcon size={14} />}
            >
              Get Extension
            </Button>
          }
        />

        <div className="why-grid">
          {/* Left Column: Layered Storefront + Extractor Collage */}
          <div className="why-visual-stage" aria-label="WitScraper Store Extraction Overview">
            {/* Base Storefront Window */}
            <div className="why-store-canvas">
              <div className="why-canvas-bar">
                <span className="why-canvas-url">
                  <LockIcon size={11} />
                  <span>atelier-apparel.myshopify.com</span>
                </span>
                <span className="why-canvas-tag">LIVE STOREFRONT</span>
              </div>

              <div className="why-canvas-hero">
                <div className="why-canvas-kicker">AUTUMN COLLECTION // 2026</div>
                <div className="why-canvas-heading">Minimalist Outerwear &amp; Knitwear</div>
              </div>

              <div className="why-canvas-catalog">
                <div className="why-catalog-item">
                  <div className="why-catalog-thumb">
                    <PackageIcon size={18} />
                  </div>
                  <div className="why-catalog-info">
                    <strong>Merino Wool Overshirt</strong>
                    <span>4 Variants · $148.00</span>
                  </div>
                </div>
                <div className="why-catalog-item">
                  <div className="why-catalog-thumb">
                    <PackageIcon size={18} />
                  </div>
                  <div className="why-catalog-info">
                    <strong>Heavyweight Box Tee</strong>
                    <span>6 Variants · $54.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-Left Overlapping Extracted SKU Snapshot */}
            <div className="why-sku-overlay">
              <div className="why-sku-head">
                <span className="why-sku-label">EXTRACTED SKU</span>
                <span className="why-sku-status">
                  <CheckIcon size={11} />
                  <span>VALID</span>
                </span>
              </div>
              <div className="why-sku-title">Merino Wool Overshirt</div>
              <div className="why-sku-meta">
                <span>/merino-wool-overshirt</span>
                <strong>$148.00</strong>
              </div>
            </div>

            {/* Right-Side Overlapping Extension Inspector Drawer */}
            <div className="why-extractor-overlay">
              <div className="why-ext-header">
                <div className="why-ext-brand">
                  <img src={PROJECT_INFO.logos.md} alt={PROJECT_INFO.name} width="16" height="16" />
                  <span>{PROJECT_INFO.name} Live</span>
                </div>
                <span className="why-ext-live-dot" aria-hidden="true"></span>
              </div>

              <div className="why-ext-body">
                <div className="why-ext-bubble">
                  Scanning active Shopify storefront endpoints...
                </div>

                <div className="why-ext-result-card">
                  <div className="why-ext-result-top">
                    <span className="why-ext-badge">{activeReason.inspectorBadge}</span>
                  </div>
                  <div className="why-ext-result-title">Atelier Apparel Catalog</div>
                  <p className="why-ext-result-note">{activeReason.inspectorLine}</p>
                </div>

                <div className="why-ext-footer-bar">
                  <span className="why-ext-format">shopify_export.csv</span>
                  <Button href="#install" variant="primary" size="sm">
                    Install Guide
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Header + 3 Color-Tinted Stacked Rows */}
          <div className="why-reasons-col">
            <div className="why-reasons-intro">
              <h3>
                Why <span className="why-brand-accent">{PROJECT_INFO.name}</span>?
              </h3>
              <p>
                Audit competitor stores, migrate catalogs between environments, and prepare bulk CSVs without manual formatting or recurring fees.
              </p>
            </div>

            <div className="why-reasons-list" role="list">
              {REASONS.map((reason) => {
                const isActive = activeId === reason.id;
                return (
                  <button
                    key={reason.id}
                    type="button"
                    role="listitem"
                    className={`why-reason-row why-reason--${reason.tone} ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveId(reason.id)}
                  >
                    <div className="why-reason-icon">{reason.icon}</div>
                    <div className="why-reason-content">
                      <h4>{reason.title}</h4>
                      <p>{reason.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
