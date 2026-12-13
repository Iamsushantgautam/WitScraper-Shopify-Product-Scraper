import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import CsvMaker from './Shopify CSV File Maker/CsvMaker';
import ShopifyAiPrompt from './Shopify AI Prompts/ShopifyAiPrompt';
import ShopifyApps from './ShopifyApps/ShopifyApps';
import { SITE_URL, getSeoForPath } from './data/seoRoutes';

// Sub-pages imports
import Founder from './pages/Founder';
import AboutUs from './pages/AboutUs';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Content from './pages/Content';
import Feedback from './pages/Feedback';
import Docs from './pages/Docs';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const seo = getSeoForPath(currentPath);
    const canonicalUrl = `${SITE_URL}${currentPath === '/' ? '/' : currentPath}`;

    document.title = seo.title;

    const setMeta = (selector, content) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
  }, [currentPath]);

  // Check if we are on standalone routes
  const isCsvMakerPage = currentPath.startsWith('/csv-maker');
  const isAiPromptsPage = currentPath.startsWith('/shopifyaiprompts');
  const isShopifyAppsPage = currentPath.startsWith('/shopify-apps');
  const isFounderPage = currentPath.startsWith('/founder');
  const isAboutPage = currentPath.startsWith('/about-us');
  const isPrivacyPage = currentPath.startsWith('/privacy');
  const isTermsPage = currentPath.startsWith('/terms');
  const isContentPage = currentPath.startsWith('/content');
  const isFeedbackPage = currentPath.startsWith('/feedback');
  const isDocsPage = currentPath.startsWith('/docs');

  return (
    <>
      <Navbar />

      {isCsvMakerPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <CsvMaker />
        </main>
      ) : isAiPromptsPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <ShopifyAiPrompt />
        </main>
      ) : isShopifyAppsPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <ShopifyApps />
        </main>
      ) : isFounderPage ? (
        <main style={{ paddingTop: '80px', paddingBottom: '48px' }}>
          <Founder />
        </main>
      ) : isAboutPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <AboutUs />
        </main>
      ) : isPrivacyPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <Privacy />
        </main>
      ) : isTermsPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <Terms />
        </main>
      ) : isContentPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <Content />
        </main>
      ) : isFeedbackPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <Feedback />
        </main>
      ) : isDocsPage ? (
        <main style={{ paddingTop: '112px', paddingBottom: '48px' }}>
          <Docs />
        </main>
      ) : (
        <Home />
      )}

      <Footer />
      <Analytics />
    </>
  );
}

export default App;
