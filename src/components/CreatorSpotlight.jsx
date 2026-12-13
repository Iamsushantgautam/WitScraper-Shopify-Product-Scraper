import Button from './ui/Button';
import { ArrowRightIcon, ExternalLinkIcon, ShieldIcon } from './ui/Icons';
import { CREATOR_INFO } from '../data/siteInfo';
import '../styles/CreatorSpotlight.css';

function CreatorSpotlight() {
  return (
    <section id="creator" className="creator-section">
      <div className="section-container">
        <div className="creator-split">
          <div className="creator-identity">
            <div className="creator-eyebrow">05 // ABOUT THE CREATOR</div>
            <h2 className="creator-name">{CREATOR_INFO.name}</h2>
            <div className="creator-role">{CREATOR_INFO.tagline}</div>
            <div className="creator-security-note">
              <ShieldIcon size={14} />
              <span>{CREATOR_INFO.securityNote}</span>
            </div>
          </div>

          <div className="creator-body-col">
            <p className="creator-bio">{CREATOR_INFO.shortBio}</p>
            <div className="creator-actions">
              <Button
                href={CREATOR_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                rightIcon={<ExternalLinkIcon size={14} />}
              >
                Visit Creator Portfolio
              </Button>
              <Button
                href="/founder"
                variant="outline"
                size="md"
                rightIcon={<ArrowRightIcon size={14} />}
              >
                Read Founder Notes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreatorSpotlight;
