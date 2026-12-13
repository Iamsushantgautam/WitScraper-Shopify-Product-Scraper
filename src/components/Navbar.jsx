import { useState } from 'react';
import Button from './ui/Button';
import { DownloadIcon } from './ui/Icons';
import { CREATOR_INFO, PROJECT_INFO, SOCIAL_LINKS } from '../data/siteInfo';
import '../styles/Navbar.css';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="/" className="logo-area" onClick={closeMobileMenu}>
          <img src={PROJECT_INFO.logos.lg} alt={`${PROJECT_INFO.name} Logo`} className="nav-logo" />
          <span className="nav-brand">{PROJECT_INFO.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="/csv-maker">CSV Master Tool</a>
          <a href="/shopifyaiprompts">Shopify AI Prompts</a>
          <a href="/shopify-apps">Shopify Apps</a>
          <a href="/docs">Docs</a>
          <a href="/founder">Meet Founder</a>
        </nav>

        <div className="nav-cta-wrapper">
          <Button
            href={PROJECT_INFO.downloadUrl}
            download
            variant="primary"
            size="md"
            leftIcon={<DownloadIcon size={15} />}
          >
            Download ZIP
          </Button>
        </div>

        <button
          type="button"
          className={`nav-hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation Menu"
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>
      </div>

      <div className={`nav-mobile-drawer ${isMobileMenuOpen ? 'show' : ''}`}>
        <div className="mobile-drawer-header">
          <a href="/" className="logo-area" onClick={closeMobileMenu}>
            <img src={PROJECT_INFO.logos.lg} alt={`${PROJECT_INFO.name} Logo`} className="nav-logo" />
            <span className="nav-brand">{PROJECT_INFO.name}</span>
          </a>
        </div>
        <nav className="mobile-nav-links" aria-label="Mobile Navigation">
          <a href="/" onClick={closeMobileMenu}>
            Home
          </a>
          <a href="/csv-maker" onClick={closeMobileMenu}>
            CSV Master Tool
          </a>
          <a href="/shopifyaiprompts" onClick={closeMobileMenu}>
            Shopify AI Prompts
          </a>
          <a href="/shopify-apps" onClick={closeMobileMenu}>
            Shopify Apps
          </a>
          <a href="/docs" onClick={closeMobileMenu}>
            Features & Docs
          </a>
          <a href="/founder" onClick={closeMobileMenu}>
            Meet Founder
          </a>

          <div className="mobile-cta-wrap">
            <Button
              href={PROJECT_INFO.downloadUrl}
              download
              variant="primary"
              size="md"
              fullWidth
              leftIcon={<DownloadIcon size={15} />}
              onClick={closeMobileMenu}
            >
              Download Extension ZIP
            </Button>
          </div>

          <div className="mobile-drawer-footer">
            <div className="mobile-social-links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  style={{ '--social-color': social.color }}
                >
                  <i className={social.iconClass}></i>
                </a>
              ))}
            </div>
            <p className="mobile-version-text">
              {PROJECT_INFO.name} v{PROJECT_INFO.version} · {CREATOR_INFO.name}
            </p>
          </div>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div className="nav-mobile-backdrop" onClick={closeMobileMenu}></div>
      )}
    </header>
  );
}

export default Navbar;
