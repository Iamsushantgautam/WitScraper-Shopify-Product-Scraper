import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { DownloadIcon } from './ui/Icons';
import { PROJECT_INFO } from '../data/siteInfo';
import '../styles/InstallGuide.css';

function InstallGuide() {
  const steps = [
    {
      number: '01',
      title: 'Download & Unzip Package',
      desc: (
        <>
          Download the extension archive and extract <code className="code-highlight">{PROJECT_INFO.downloadFileName}</code> to a permanent local folder.
        </>
      ),
      hasButton: true,
    },
    {
      number: '02',
      title: 'Open Extensions Dashboard',
      desc: (
        <>
          Open Google Chrome, enter <code className="code-highlight">chrome://extensions/</code> in the address bar, and press <kbd>Enter</kbd>.
        </>
      ),
      hasButton: false,
    },
    {
      number: '03',
      title: 'Enable Developer Mode',
      desc: (
        <>
          In the top-right corner of the Extensions page, toggle <strong>Developer mode</strong> to the <code className="code-highlight">ON</code> state.
        </>
      ),
      hasButton: false,
    },
    {
      number: '04',
      title: 'Load Unpacked Directory',
      desc: (
        <>
          Click <strong>Load unpacked</strong> in the top-left toolbar and select the folder containing <code className="code-highlight">manifest.json</code>.
        </>
      ),
      hasButton: false,
    },
  ];

  return (
    <section id="install" className="install-section">
      <div className="section-container">
        <SectionHeader
          eyebrow="04 // INSTALLATION"
          title="Install in Under 60 Seconds"
          subtitle="Load the unpacked local extension directly in Chrome Developer Mode with full source transparency."
          action={
            <Button
              href={PROJECT_INFO.downloadUrl}
              download
              variant="primary"
              size="sm"
              leftIcon={<DownloadIcon size={14} />}
            >
              Download Extension ZIP
            </Button>
          }
        />

        <div className="install-matrix">
          {steps.map((step) => (
            <div className="install-step-cell" key={step.number}>
              <div className="step-index-row">
                <span className="step-num">STEP {step.number}</span>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
              {step.hasButton && (
                <div className="step-action">
                  <Button
                    href={PROJECT_INFO.downloadUrl}
                    download
                    variant="outline"
                    size="sm"
                    leftIcon={<DownloadIcon size={13} />}
                  >
                    Download ZIP
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstallGuide;
