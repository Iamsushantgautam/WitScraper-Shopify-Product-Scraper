const iconDefaults = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
  'aria-hidden': 'true',
};

export function DownloadIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <path d="M21 15v4H3v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 15, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 15, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 15, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function CheckIcon({ size = 14, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function CopyIcon({ size = 14, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <rect x="9" y="9" width="13" height="13" />
      <path d="M5 15H2V2h13v3" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 14, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <path d="M18 13v6H5V6h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function PlayIcon({ size = 14, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polygon points="6 4 20 12 6 20 6 4" />
    </svg>
  );
}

export function RefreshIcon({ size = 14, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );
}

export function SearchIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function CodeIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function SlidersIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  );
}

export function TableIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <rect x="3" y="3" width="18" height="18" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="9" y1="9" x2="9" y2="21" />
    </svg>
  );
}

export function FilterIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function LockIcon({ size = 13, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <rect x="3" y="11" width="18" height="11" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function PackageIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconDefaults} width={size} height={size} className={className}>
      <path d="M16.5 9.4l-9-5.19" />
      <path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

export function StarIcon({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
