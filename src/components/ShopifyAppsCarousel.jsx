import { useState, useEffect } from 'react';
import Toast from './Toast';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  ExternalLinkIcon,
  StarIcon,
} from './ui/Icons';
import '../styles/ShopifyAppsCarousel.css';

function ShopifyAppsCarousel() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(import.meta.env.VITE_PUBLIC_API_KEY));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_PUBLIC_API_KEY;
    if (!apiKey) {
      return;
    }
    fetch(`https://witvault-backend.onrender.com/api/apikeys/public/${apiKey}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.shopifyApps)) {
          const mapped = data.shopifyApps.map((p) => {
            const getBenefitText = () => {
              if (p.tags && p.tags.length > 0) {
                const tag = p.tags[0];
                return tag
                  .split(' ')
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(' ');
              }
              return 'Verified Feature';
            };

            const getPriceText = () => {
              if (p.pricingTags && p.pricingTags.length > 0) {
                return p.pricingTags[0];
              }
              return 'Free plan available';
            };

            return {
              id: p._id || p.id,
              name: p.title,
              category: p.category,
              rating: String(p.rating || '0.0'),
              reviews: p.reviewsCount || '0',
              price: getPriceText(),
              desc: p.description || p.desc || '',
              link: p.url,
              benefit: getBenefitText(),
              whyBest: p.whyItsBest || '',
            };
          });
          setApps(mapped);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching apps for carousel:', err);
        setLoading(false);
      });
  }, []);

  const carouselApps = apps.slice(0, 6);
  const maxIndex = Math.max(0, carouselApps.length - cardsPerView);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    if (isPaused || carouselApps.length === 0 || maxIndex === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, carouselApps.length, maxIndex]);

  const goTo = (dir) => {
    if (carouselApps.length === 0) return;
    if (dir === 'next') {
      setActiveIndex((prev) => (Math.min(prev, maxIndex) >= maxIndex ? 0 : Math.min(prev, maxIndex) + 1));
    } else {
      setActiveIndex((prev) => (Math.min(prev, maxIndex) <= 0 ? maxIndex : Math.min(prev, maxIndex) - 1));
    }
  };

  const handleCopyName = (name) => {
    navigator.clipboard.writeText(name);
    setToast({ show: true, message: `Copied "${name}" to clipboard.` });
    setTimeout(() => setToast({ show: false, message: '' }), 2800);
  };

  const getHostname = (url) => {
    try {
      return new URL(url).hostname;
    } catch {
      return 'apps.shopify.com';
    }
  };

  if (loading) {
    return (
      <section id="apps-showcase" className="sac-section">
        <div className="section-container">
          <SectionHeader
            eyebrow="04 // CURATED ECOSYSTEM"
            title="Top Shopify Apps"
            subtitle="Vetted Shopify apps for storefront merchandising, retention, and operations."
          />
          <div className="sac-matrix-viewport">
            <div className="sac-matrix-track">
              {[...Array(cardsPerView)].map((_, idx) => (
                <div key={idx} className="sac-matrix-cell" style={{ width: `${100 / cardsPerView}%` }}>
                  <div className="sac-cell-head">
                    <div className="skeleton" style={{ width: '36px', height: '36px' }} />
                    <div style={{ flex: 1 }}>
                      <div className="skeleton skeleton-tag" style={{ marginBottom: '6px' }} />
                      <div className="skeleton skeleton-title" style={{ height: '18px', marginBottom: 0 }} />
                    </div>
                  </div>
                  <div className="skeleton skeleton-text" style={{ marginTop: '14px' }} />
                  <div className="skeleton skeleton-text short" />
                  <div className="skeleton" style={{ height: '60px', marginTop: '12px' }} />
                  <div className="skeleton skeleton-button" style={{ width: '100%', marginTop: '14px' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (carouselApps.length === 0) {
    return null;
  }

  return (
    <>
      <section id="apps-showcase" className="sac-section">
        <div className="section-container">
          <SectionHeader
            eyebrow="04 // CURATED ECOSYSTEM"
            title="Top Shopify Apps"
            subtitle="Vetted Shopify apps for storefront merchandising, retention, and operations."
            action={
              <div className="sac-header-actions">
                {maxIndex > 0 && (
                  <div className="sac-arrow-pair">
                    <Button
                      variant="outline"
                      size="sm"
                      iconOnly
                      onClick={() => goTo('prev')}
                      aria-label="Previous apps"
                      leftIcon={<ChevronLeftIcon size={14} />}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      iconOnly
                      onClick={() => goTo('next')}
                      aria-label="Next apps"
                      leftIcon={<ChevronRightIcon size={14} />}
                    />
                  </div>
                )}
                <Button
                  href="/shopify-apps"
                  variant="outline"
                  size="sm"
                  rightIcon={<ArrowRightIcon size={14} />}
                >
                  View All Apps
                </Button>
              </div>
            }
          />

          <div
            className="sac-matrix-viewport"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="sac-matrix-track"
              style={{
                transform: `translateX(-${safeActiveIndex * (100 / cardsPerView)}%)`,
              }}
            >
              {carouselApps.map((app) => (
                <article
                  key={app.id}
                  className="sac-matrix-cell"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  <div className="sac-cell-top">
                    <div className="sac-cell-head">
                      <div className="sac-favicon-box">
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${getHostname(app.link)}&sz=64`}
                          alt={app.name}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="sac-title-col">
                        <div className="sac-meta-line">
                          <span className="sac-category">{app.category}</span>
                          <span className="sac-rating">
                            <StarIcon size={11} />
                            {app.rating} ({app.reviews})
                          </span>
                        </div>
                        <h3 className="sac-app-title" onClick={() => handleCopyName(app.name)} title="Click to copy name">
                          {app.name}
                        </h3>
                      </div>
                    </div>

                    <p className="sac-app-desc">{app.desc}</p>

                    {app.whyBest && (
                      <div className="sac-why-box">
                        <span className="sac-why-label">WHY IT STANDS OUT</span>
                        <p>{app.whyBest}</p>
                      </div>
                    )}
                  </div>

                  <div className="sac-cell-bottom">
                    <div className="sac-spec-row">
                      <span>{app.benefit}</span>
                      <span>{app.price}</span>
                    </div>

                    <div className="sac-cell-actions">
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        onClick={() => handleCopyName(app.name)}
                        leftIcon={<CopyIcon size={13} />}
                      >
                        Copy Name
                      </Button>
                      <Button
                        href={app.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                        fullWidth
                        rightIcon={<ExternalLinkIcon size={13} />}
                      >
                        App Store
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Toast showToast={toast.show} toastMessage={toast.message} />
    </>
  );
}

export default ShopifyAppsCarousel;
