import Button from './ui/Button';
import { ArrowRightIcon, CheckIcon, DownloadIcon } from './ui/Icons';
import { PROJECT_INFO } from '../data/siteInfo';
import witscraperImg from '../assets/witcraper.png';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="section-container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-sq" aria-hidden="true"></span>
            <span>OPEN SOURCE CHROME EXTENSION · V1.0</span>
          </div>

          <h1 className="hero-title">
            Extract Shopify Product Catalogs <span className="hero-title-accent">Instantly</span>
          </h1>

          <p className="hero-subtitle">
            Inspect any Shopify storefront directly in Chrome to extract product records, variants, pricing, HTML descriptions, and image URLs into clean, Shopify-import ready CSVs.
          </p>

          <div className="hero-actions">
            <Button
              href={PROJECT_INFO.downloadUrl}
              download
              variant="primary"
              size="lg"
              leftIcon={<DownloadIcon size={16} />}
            >
              Download Extension ZIP
            </Button>
            <Button
              href="#install"
              variant="outline"
              size="lg"
              rightIcon={<ArrowRightIcon size={15} />}
            >
              Installation Guide
            </Button>
          </div>

          <div className="hero-spec-strip">
            <div className="hero-spec-item">
              <CheckIcon size={13} />
              <span>No signup required</span>
            </div>
            <div className="hero-spec-item">
              <CheckIcon size={13} />
              <span>Works on any Shopify store</span>
            </div>
            <div className="hero-spec-item">
              <CheckIcon size={13} />
              <span>100% local execution</span>
            </div>
          </div>
        </div>

        {/* Extension Screenshot Preview */}
        <div className="hero-media-col">
          <div className="hero-media-frame">
            <img
              src={witscraperImg}
              alt="WitScraper Chrome Extension Preview"
              className="hero-media-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
