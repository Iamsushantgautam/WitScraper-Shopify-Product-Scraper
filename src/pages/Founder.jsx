import Button from '../components/ui/Button';
import { ExternalLinkIcon, ShieldIcon } from '../components/ui/Icons';
import { CREATOR_INFO, FOUNDER_PROFILE, SOCIAL_LINKS } from '../data/siteInfo';
import './Pages.css';

function Founder() {
  return (
    <div className="founder-page">
      {/* Top Editorial Hero Band (No outer box containers) */}
      <section className="founder-hero-band">
        <div className="section-container">
          {/* Sub-navigation bar matching reference layout */}
          <div className="founder-subnav">
            <nav className="founder-subnav-links" aria-label="Founder Page Sections">
              <a href="#founder-about" className="is-active">ABOUT</a>
              <a href="#founder-philosophy">PHILOSOPHY</a>
              <a href="#founder-channels">CHANNELS</a>
              <a href="/docs">DOCS</a>
            </nav>
            <Button
              href="/content"
              variant="outline"
              size="sm"
              rightIcon={<ExternalLinkIcon size={13} />}
            >
              {FOUNDER_PROFILE.ctaLabel}
            </Button>
          </div>

          {/* Main Asymmetric Editorial Grid */}
          <div className="founder-hero-grid">
            <div className="founder-hero-left">
              <h1 className="founder-giant-hello">{FOUNDER_PROFILE.greeting}</h1>

              <div className="founder-intro-offset">
                <h2 className="founder-intro-name">
                  {FOUNDER_PROFILE.introPrefix} {CREATOR_INFO.name}
                </h2>
                <p className="founder-intro-lead">{FOUNDER_PROFILE.subtitle}</p>
              </div>

              <div className="founder-metrics-grid">
                {FOUNDER_PROFILE.metrics.map((metric) => (
                  <div className="founder-metric-item" key={metric.label}>
                    <strong className="founder-metric-value">{metric.value}</strong>
                    <span className="founder-metric-label">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="founder-hero-right">
              <div className="founder-portrait-stage">
                <div className="founder-geo-lines" aria-hidden="true"></div>
                <img
                  src={CREATOR_INFO.founderPhoto || CREATOR_INFO.avatar}
                  alt={CREATOR_INFO.name}
                  className="founder-portrait-img"
                />
                <div className="founder-portrait-caption">
                  <span>{CREATOR_INFO.role.toUpperCase()}</span>
                  <strong>{CREATOR_INFO.name}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Scroll Strip */}
          <div className="founder-scroll-strip">
            <span className="founder-scroll-hint">Scroll down</span>
            <a href="#founder-about" className="founder-discover-link">
              Discover More &darr;
            </a>
            <span className="founder-scroll-security">
              <ShieldIcon size={13} />
              <span>{CREATOR_INFO.securityNote}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Open Content Bands Below Fold (Zero Box Containers) */}
      <div className="page-container">
        <section id="founder-about" className="founder-band">
          <div className="founder-band-split">
            <div className="founder-band-label">
              <span className="founder-block-kicker">01 // BACKGROUND</span>
              <h3>Story &amp; Direction</h3>
            </div>
            <div className="founder-band-body">
              {FOUNDER_PROFILE.paragraphs.map((text, idx) => (
                <p key={idx} className="founder-bio-p">
                  {text}
                </p>
              ))}

              <div className="founder-specs-grid">
                {FOUNDER_PROFILE.specs.map((spec) => (
                  <div key={spec.label} className="founder-spec-cell">
                    <span className="founder-spec-label">{spec.label}</span>
                    <strong className="founder-spec-val">{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="founder-philosophy" className="founder-band">
          <div className="founder-philosophy-head">
            <span className="founder-block-kicker">02 // ENGINEERING PHILOSOPHY</span>
            <h3>Core Principles Behind WitScraper</h3>
          </div>
          <div className="founder-philosophy-matrix">
            {FOUNDER_PROFILE.highlights.map((item) => (
              <div className="founder-philosophy-cell" key={item.index}>
                <div className="philosophy-index">{item.index}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="founder-channels" className="founder-band founder-band--last">
          <div className="founder-band-split">
            <div className="founder-band-label">
              <span className="founder-block-kicker">03 // CONNECT</span>
              <h3>Socials &amp; Direct Contact</h3>
              <p className="founder-connect-sub">
                Direct email:{' '}
                <a href={`mailto:${CREATOR_INFO.email}`} className="founder-contact-val">
                  {CREATOR_INFO.email}
                </a>
              </p>
              <div className="founder-connect-cta">
                <Button
                  href={CREATOR_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  rightIcon={<ExternalLinkIcon size={13} />}
                >
                  Visit {CREATOR_INFO.portfolioLabel}
                </Button>
              </div>
            </div>

            <div className="founder-social-list" aria-label="Social Media Links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-social-item"
                  style={{ '--social-color': social.color }}
                >
                  <span className="founder-social-left">
                    <i className={social.iconClass} aria-hidden="true"></i>
                    <span className="founder-social-label">{social.label}</span>
                  </span>
                  <span className="founder-social-handle">
                    {social.handle}
                    <ExternalLinkIcon size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Founder;
