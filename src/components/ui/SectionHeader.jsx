import './SectionHeader.css';

/**
 * Editorial, compact section header with optional eyebrow index and right-hand action slot.
 */
function SectionHeader({ eyebrow, title, subtitle, action = null }) {
  return (
    <div className="ui-section-header">
      <div className="ui-section-header__text">
        {eyebrow && <div className="ui-section-header__eyebrow">{eyebrow}</div>}
        <h2 className="ui-section-header__title">{title}</h2>
        {subtitle && <p className="ui-section-header__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="ui-section-header__action">{action}</div>}
    </div>
  );
}

export default SectionHeader;
