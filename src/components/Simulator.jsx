import { useState } from 'react';
import Toast from './Toast';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { DownloadIcon, LockIcon, PackageIcon, PlayIcon, RefreshIcon } from './ui/Icons';
import { PROJECT_INFO } from '../data/siteInfo';
import '../styles/Simulator.css';

function Simulator() {
  const [simStatus, setSimStatus] = useState('IDLE');
  const [progress, setProgress] = useState(0);
  const [logLines, setLogLines] = useState([{ text: 'Ready to simulate extraction.', type: 'text-sub' }]);
  const [isScraping, setIsScraping] = useState(false);
  const [isDownloadEnabled, setIsDownloadEnabled] = useState(false);
  const [scrapedProducts, setScrapedProducts] = useState([]);
  const [scanningCardId, setScanningCardId] = useState(null);
  const [scrapedCardIds, setScrapedCardIds] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const mockProductsData = [
    {
      id: 1,
      title: 'Nebula Oversized Hoodie',
      handle: 'nebula-oversized-hoodie',
      price: '59.00',
      sku: 'AP-NEBUL-OS',
      type: 'Apparel / Hoodie',
      tags: 'summer, cozy, oversized, premium',
    },
    {
      id: 2,
      title: 'Cyberpunk Graphic Tee',
      handle: 'cyberpunk-graphic-tee',
      price: '28.00',
      sku: 'AP-CYBER-OS',
      type: 'Apparel / Tee',
      tags: 'cyber, graphic, summer',
    },
    {
      id: 3,
      title: 'Utility Cargo Pants',
      handle: 'utility-cargo-pants',
      price: '75.00',
      sku: 'AP-UTILI-OS',
      type: 'Apparel / Pants',
      tags: 'tactical, street, cargo',
    },
    {
      id: 4,
      title: 'Retro Grid Snapback',
      handle: 'retro-grid-snapback',
      price: '22.00',
      sku: 'AP-RETRO-OS',
      type: 'Accessories / Cap',
      tags: 'retro, snapback, summer',
    },
  ];

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const runScrapingSimulation = async () => {
    setIsScraping(true);
    setIsDownloadEnabled(false);
    setProgress(0);
    setSimStatus('RUNNING');
    setScrapedProducts([]);
    setScanningCardId(null);
    setScrapedCardIds([]);
    setLogLines([{ text: '[init] WitScraper Core v1.0 initialized', type: 'text-sub' }]);

    await delay(450);
    setLogLines((prev) => [...prev, { text: '[probe] Checking window.Shopify globals...', type: 'text-sub' }]);
    await delay(400);

    setLogLines((prev) => [
      ...prev,
      { text: '[ok] Shopify storefront confirmed', type: 'green-text' },
      { text: '[fetch] Reading /products.json catalog index...', type: 'text-sub' },
    ]);
    await delay(500);

    const accumulatedScraped = [];
    for (let i = 0; i < mockProductsData.length; i++) {
      const product = mockProductsData[i];
      setScanningCardId(product.id);
      setLogLines((prev) => [
        ...prev,
        { text: `[extract] GET /products/${product.handle}.json`, type: 'text-sub' },
      ]);
      await delay(550);

      accumulatedScraped.push(product);
      setScrapedProducts([...accumulatedScraped]);
      setProgress(((i + 1) / mockProductsData.length) * 100);
      setScanningCardId(null);
      setScrapedCardIds((prev) => [...prev, product.id]);

      setLogLines((prev) => [
        ...prev,
        { text: `[ok] "${product.title}" ($${product.price}) parsed`, type: 'green-text' },
      ]);
      await delay(300);
    }

    setSimStatus('COMPLETE');
    setLogLines((prev) => [
      ...prev,
      { text: `[done] ${accumulatedScraped.length} products compiled to Shopify CSV schema.`, type: 'green-text' },
    ]);
    setIsScraping(false);
    setIsDownloadEnabled(true);
  };

  const downloadCSV = () => {
    if (scrapedProducts.length === 0) return;

    const csvHeaders = [
      'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type',
      'Tags', 'Published', 'Option1 Name', 'Option1 Value', 'Variant SKU',
      'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Qty',
      'Variant Inventory Policy', 'Variant Fulfillment Service', 'Variant Price',
      'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable',
      'Variant Image', 'Image Src', 'Image Position', 'Image Alt Text', 'Gift Card',
      'SEO Title', 'SEO Description', 'Google Product Category', 'Variant Image',
      'Variant Weight Unit', 'Variant Tax Code', 'Cost per item', 'Status',
    ];

    const csvRows = [csvHeaders.join(',')];
    scrapedProducts.forEach((p) => {
      const row = [
        p.handle,
        `"${p.title.replace(/"/g, '""')}"`,
        `"<p>Premium high-quality ${p.title} crafted from durable materials.</p>"`,
        '"Aesthetic Apparel Co."',
        '',
        `"${p.type}"`,
        `"${p.tags}"`,
        'true',
        'Size',
        'OS',
        `"${p.sku}"`,
        '450',
        'shopify',
        '100',
        'deny',
        'manual',
        p.price,
        '',
        'true',
        'true',
        '',
        '""',
        '1',
        `"${p.title} Product Photo"`,
        'false',
        `"${p.title} | Aesthetic Apparel"`,
        `"Buy ${p.title} online now."`,
        '',
        '',
        'g',
        '',
        (parseFloat(p.price) * 0.4).toFixed(2),
        'active',
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'witscraper_export_simulated.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMessage(`Exported ${scrapedProducts.length} products to Shopify CSV.`);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <>
      <section id="demo" className="demo-section">
        <div className="section-container">
          <SectionHeader
            eyebrow="03 // LIVE WORKBENCH"
            title="Interactive Scraper Preview"
            subtitle="Run a simulated extraction against a sample storefront and inspect the generated Shopify CSV output."
          />

          <div className="workbench-frame">
            {/* Left Pane: Sample Target Store */}
            <div className="workbench-store-pane">
              <div className="workbench-pane-bar">
                <div className="store-url-bar">
                  <LockIcon size={11} />
                  <span>https://aesthetic-hoodies.myshopify.com</span>
                </div>
                <span className="pane-tag">TARGET STORE</span>
              </div>

              <div className="store-catalog-header">
                <div>
                  <h4>Summer Drop 2026</h4>
                  <p>4 active SKUs detected on storefront</p>
                </div>
                <span className="catalog-format-tag">/products.json</span>
              </div>

              <div className="store-product-list">
                {mockProductsData.map((prod) => {
                  const isScanning = scanningCardId === prod.id;
                  const isScraped = scrapedCardIds.includes(prod.id);
                  let rowClass = 'store-product-row';
                  if (isScanning) rowClass += ' scanning';
                  if (isScraped) rowClass += ' scraped';

                  const statusText = isScanning ? 'SCANNING' : isScraped ? 'EXTRACTED' : 'READY';

                  return (
                    <div className={rowClass} key={prod.id}>
                      <div className="store-product-icon">
                        <PackageIcon size={16} />
                      </div>
                      <div className="store-product-meta">
                        <div className="store-product-title">{prod.title}</div>
                        <div className="store-product-sub">
                          <span>/{prod.handle}</span>
                          <span>·</span>
                          <span>{prod.type}</span>
                        </div>
                      </div>
                      <div className="store-product-right">
                        <span className="store-product-price">${prod.price}</span>
                        <span className={`store-product-state ${statusText.toLowerCase()}`}>
                          {statusText}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Scraper Runner */}
            <div className="workbench-runner-pane">
              <div className="runner-header">
                <div className="runner-brand">
                  <img src={PROJECT_INFO.logos.md} width="18" height="18" alt={PROJECT_INFO.name} />
                  <span>WITSCRAPER RUNNER</span>
                </div>
                <span className={`runner-status-tag status-${simStatus.toLowerCase()}`}>
                  {simStatus}
                </span>
              </div>

              <div className="runner-telemetry">
                <div className="telemetry-cell">
                  <span className="telemetry-label">TARGET</span>
                  <span className="telemetry-val telemetry-val--green">Aesthetic Hoodies</span>
                </div>
                <div className="telemetry-cell">
                  <span className="telemetry-label">EXTRACTED</span>
                  <span className="telemetry-val">{scrapedProducts.length} / 4</span>
                </div>
                <div className="telemetry-cell">
                  <span className="telemetry-label">SCHEMA</span>
                  <span className="telemetry-val">Shopify CSV</span>
                </div>
              </div>

              <div className="runner-progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <div className="runner-progress-fill" style={{ width: `${progress}%` }}></div>
              </div>

              <div className="runner-log" aria-live="polite">
                {logLines.map((line, index) => (
                  <div className={`log-line ${line.type}`} key={index}>
                    {line.text}
                  </div>
                ))}
              </div>

              <div className="runner-footer">
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={runScrapingSimulation}
                  disabled={isScraping}
                  leftIcon={simStatus === 'COMPLETE' ? <RefreshIcon size={14} /> : <PlayIcon size={14} />}
                >
                  {isScraping
                    ? 'Extracting Store...'
                    : simStatus === 'COMPLETE'
                    ? 'Re-run Simulation'
                    : 'Run Scraper Simulation'}
                </Button>
                <Button
                  variant="dark"
                  size="md"
                  fullWidth
                  onClick={downloadCSV}
                  disabled={!isDownloadEnabled}
                  leftIcon={<DownloadIcon size={14} />}
                >
                  Download Scraped CSV
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Toast showToast={showToast} toastMessage={toastMessage} />
    </>
  );
}

export default Simulator;
