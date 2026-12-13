import { CREATOR_INFO, PROJECT_INFO, SOCIAL_LINKS } from '../data/siteInfo';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="logo-area">
            <img src={PROJECT_INFO.logos.md} alt={`${PROJECT_INFO.name} Logo`} width="24" height="24" />
            <span className="footer-brand-title">{PROJECT_INFO.name}</span>
          </div>
          <p className="footer-description">{PROJECT_INFO.description}</p>
          <div className="footer-social-icons">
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
        </div>

        <div className="footer-links-grid">
          <div className="footer-links-col">
            <h4>Products</h4>
            <a href="/csv-maker">CSV Master Tool</a>
            <a href="/shopifyaiprompts">Shopify AI Prompts</a>
            <a href="/shopify-apps">Shopify Apps</a>
            <a href="/docs">Docs & Features</a>
          </div>

          <div className="footer-links-col">
            <h4>Creator</h4>
            <a href="/founder">Meet Founder</a>
            <a href="/about-us">About Us</a>
            <a href={CREATOR_INFO.portfolioUrl} target="_blank" rel="noopener noreferrer">
              {CREATOR_INFO.portfolioLabel}
            </a>
          </div>

          <div className="footer-links-col">
            <h4>Support & Legal</h4>
            <a href="/content">Contact Us</a>
            <a href="/feedback">Share Feedback</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {PROJECT_INFO.year} {PROJECT_INFO.name} · Built by{' '}
            <a href={CREATOR_INFO.portfolioUrl} target="_blank" rel="noopener noreferrer">
              {CREATOR_INFO.name}
            </a>{' '}
            · {PROJECT_INFO.license}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
