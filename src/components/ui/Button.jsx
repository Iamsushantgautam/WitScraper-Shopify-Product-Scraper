import './Button.css';

/**
 * Reusable component-based Button UI.
 * Supports rendering as a <button> or <a> (when `href` is supplied),
 * with strict 0px corner geometry and consistent sizing/variants.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  leftIcon = null,
  rightIcon = null,
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const classes = [
    'ui-btn',
    `ui-btn--${variant}`,
    `ui-btn--${size}`,
    iconOnly ? 'ui-btn--icon-only' : '',
    fullWidth ? 'ui-btn--full' : '',
    disabled ? 'ui-btn--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon && <span className="ui-btn__icon">{leftIcon}</span>}
      {children != null && <span className="ui-btn__label">{children}</span>}
      {rightIcon && <span className="ui-btn__icon">{rightIcon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        className={classes}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      {...rest}
    >
      {content}
    </button>
  );
}

export default Button;
