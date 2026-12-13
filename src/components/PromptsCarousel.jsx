import { useState, useEffect } from 'react';
import Toast from './Toast';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { ArrowRightIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, CopyIcon } from './ui/Icons';
import '../styles/PromptsCarousel.css';

function PromptsCarousel() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(import.meta.env.VITE_PUBLIC_API_KEY));

  useEffect(() => {
    const apiKey = import.meta.env.VITE_PUBLIC_API_KEY;
    if (!apiKey) {
      return;
    }
    fetch(`https://witvault-backend.onrender.com/api/apikeys/public/${apiKey}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.prompts)) {
          const mapped = data.prompts.map((p) => {
            const apiTags = (p.tags || []).map((t) => t.toLowerCase());
            let tag = 'Content';
            if (apiTags.includes('homepage')) {
              tag = 'Homepage';
            } else if (apiTags.includes('hero')) {
              tag = 'Hero';
            } else if (apiTags.includes('marketing') || apiTags.includes('sale') || apiTags.includes('subscription')) {
              tag = 'Marketing';
            } else if (apiTags.includes('product') || apiTags.includes('products')) {
              tag = 'Product';
            } else if (
              apiTags.includes('social proof') ||
              apiTags.includes('testimonials') ||
              apiTags.includes('reviews') ||
              apiTags.includes('stars')
            ) {
              tag = 'Social Proof';
            }
            return {
              id: p._id || p.id,
              title: p.title,
              tag,
              desc: p.description || p.desc || p.summary,
              prompt: p.prompt,
              img: p.image || null,
            };
          });
          setPrompts(mapped);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching prompts for carousel:', err);
        setLoading(false);
      });
  }, []);

  const withImg = prompts.filter((p) => p.img);
  const withoutImg = prompts.filter((p) => !p.img);
  const carouselPrompts = [...withImg, ...withoutImg].slice(0, 4);

  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || carouselPrompts.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselPrompts.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, carouselPrompts.length]);

  const goTo = (dir, targetIndex = null) => {
    if (carouselPrompts.length === 0) return;
    if (targetIndex !== null) {
      setActiveIndex(targetIndex);
      return;
    }
    setActiveIndex((prev) =>
      dir === 'next'
        ? (prev + 1) % carouselPrompts.length
        : (prev - 1 + carouselPrompts.length) % carouselPrompts.length
    );
  };

  const handleCopy = (text, item) => {
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setToastMessage(`Copied "${item.title}" prompt.`);
    setShowToast(true);
    setTimeout(() => setCopiedId(null), 1800);
    setTimeout(() => setShowToast(false), 3800);
  };

  if (loading) {
    return (
      <section id="prompts-showcase" className="prompts-section">
        <div className="section-container">
          <SectionHeader
            eyebrow="03 // LIQUID PROMPT LIBRARY"
            title="Shopify AI Section Prompts"
            subtitle="Production-ready Liquid section prompts engineered for clean responsive Shopify themes."
          />
          <div className="prompt-showcase-grid">
            <div className="prompt-media-col">
              <div className="skeleton skeleton-image" style={{ minHeight: '280px' }} />
            </div>
            <div className="prompt-content-col">
              <div className="skeleton skeleton-tag" style={{ marginBottom: '12px' }} />
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text short" />
              <div className="skeleton" style={{ height: '110px', marginTop: '12px' }} />
              <div className="skeleton skeleton-button" style={{ marginTop: '16px' }} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (carouselPrompts.length === 0) {
    return null;
  }

  const active = carouselPrompts[activeIndex];
  const isCopied = copiedId === active.id;

  return (
    <>
      <section id="prompts-showcase" className="prompts-section">
        <div className="section-container">
          <SectionHeader
            eyebrow="03 // LIQUID PROMPT LIBRARY"
            title="Shopify AI Section Prompts"
            subtitle="Production-ready Liquid section prompts engineered for clean responsive Shopify themes."
            action={
              <Button
                href="/shopifyaiprompts"
                variant="outline"
                size="sm"
                rightIcon={<ArrowRightIcon size={14} />}
              >
                View All ({prompts.length})
              </Button>
            }
          />

          <div
            className="prompt-showcase-grid"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Media Pane */}
            <div className="prompt-media-col">
              <div className="prompt-media-bar">
                <span className="prompt-tag-label">{active.tag.toUpperCase()}</span>
                <span className="prompt-index-label">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(carouselPrompts.length).padStart(2, '0')}
                </span>
              </div>
              {active.img ? (
                <div className="prompt-img-frame">
                  <img src={active.img} alt={active.title} />
                </div>
              ) : (
                <div className="prompt-img-fallback">
                  <span>LIQUID SECTION // {active.tag.toUpperCase()}</span>
                </div>
              )}
            </div>

            {/* Right Detail Pane */}
            <div className="prompt-content-col">
              <div className="prompt-detail-top">
                <h3 className="prompt-title">{active.title}</h3>
                <p className="prompt-desc">{active.desc}</p>
                <div className="prompt-code-box">
                  <div className="prompt-code-label">PROMPT EXCERPT</div>
                  <p className="prompt-code-text">{active.prompt}</p>
                </div>
              </div>

              <div className="prompt-controls-bar">
                <Button
                  variant={isCopied ? 'primary' : 'dark'}
                  size="sm"
                  onClick={() => handleCopy(active.prompt, active)}
                  leftIcon={isCopied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                >
                  {isCopied ? 'Copied' : 'Copy Prompt'}
                </Button>

                <div className="prompt-nav-group">
                  <div className="prompt-step-tabs" role="tablist" aria-label="Featured Prompts">
                    {carouselPrompts.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        aria-selected={i === activeIndex}
                        className={`prompt-step-tab ${i === activeIndex ? 'active' : ''}`}
                        onClick={() => goTo(null, i)}
                        title={p.title}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                  <div className="prompt-arrow-pair">
                    <Button
                      variant="outline"
                      size="sm"
                      iconOnly
                      onClick={() => goTo('prev')}
                      aria-label="Previous prompt"
                      leftIcon={<ChevronLeftIcon size={14} />}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      iconOnly
                      onClick={() => goTo('next')}
                      aria-label="Next prompt"
                      leftIcon={<ChevronRightIcon size={14} />}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Toast showToast={showToast} toastMessage={toastMessage} />
    </>
  );
}

export default PromptsCarousel;
