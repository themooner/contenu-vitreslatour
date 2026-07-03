// Icônes SVG en trait (stroke), 24x24, héritant currentColor.
const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const Phone = (p) => (
  <svg {...base} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const MapPin = (p) => (
  <svg {...base} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Star = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
  </svg>
);

export const Menu = (p) => (
  <svg {...base} {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const X = (p) => (
  <svg {...base} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const Facebook = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3V11H9v3h2.3v7h2.2z" />
  </svg>
);

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 22s8-3.5 8-10V5.5L12 2 4 5.5V12c0 6.5 8 10 8 10Z" />
    <path d="m9 11.5 2 2 4-4" />
  </svg>
);

export const Clock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const Building = (p) => (
  <svg {...base} {...p}>
    <path d="M3 21h18M5 21V7l7-4 7 4v14" />
    <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4" />
  </svg>
);

export const Sparkles = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// --- Icônes de services -------------------------------------------------

const Grass = (p) => (
  <svg {...base} {...p}>
    <path d="M3 20h18" />
    <path d="M5 20c0-4-1-6-2-7 3 0 4 2 4 4M9 20c0-6-1.5-9-3-11 3.5.5 5 4 5 7M13 20c0-7 1-10 3-13 .5 4-.5 8-1 10M17 20c0-4 1.5-6.5 4-8-1 3-2 5-2 8" />
  </svg>
);

const Gutter = (p) => (
  <svg {...base} {...p}>
    <path d="m2 9 10-6 10 6" />
    <path d="M4 9h16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" />
    <path d="M8 17v.01M12 17.5v.01M10 20.5v.01M14 20v.01" />
  </svg>
);

const Hedge = (p) => (
  <svg {...base} {...p}>
    <path d="M6 21v-3M18 21v-3M12 21v-3" />
    <path d="M4 18h16" />
    <path d="M5 18c-1.7 0-3-1.3-3-3 0-1.2.7-2.2 1.7-2.7C3.3 11.7 3 11 3 10c0-1.7 1.3-3 3-3 .1-2 1.5-3.5 3.5-3.5 1 0 1.9.4 2.5 1.1A3.5 3.5 0 0 1 14.5 3.5c2 0 3.4 1.5 3.5 3.5 1.7 0 3 1.3 3 3 0 1-.3 1.7-.7 2.3 1 .5 1.7 1.5 1.7 2.7 0 1.7-1.3 3-3 3" />
  </svg>
);

const PressureWasher = (p) => (
  <svg {...base} {...p}>
    <path d="M4 21 14 8" />
    <path d="M12.5 6.5 16 10l2-2-3.5-3.5a1.4 1.4 0 0 0-2 2Z" />
    <path d="M18.5 4.5 20 3M20.5 8.5 22 8M17 2.5 17.5 1" />
    <path d="M9 14c-2 .5-4 2-5 4" />
  </svg>
);

const Window = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3" width="16" height="18" rx="1.5" />
    <path d="M12 3v18M4 12h16" />
    <path d="m6.5 9.5 3-3" />
  </svg>
);

const Truck = (p) => (
  <svg {...base} {...p}>
    <path d="M1 8h13v9H1z" />
    <path d="M14 11h4l3 3v3h-7" />
    <circle cx="6" cy="19" r="1.8" />
    <circle cx="17.5" cy="19" r="1.8" />
  </svg>
);

const Sprout = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21v-8" />
    <path d="M12 13c0-4-3-7-8-7 0 4 3 7 8 7ZM12 10c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Z" />
    <path d="M5 21h14" />
  </svg>
);

const Soffit = (p) => (
  <svg {...base} {...p}>
    <path d="m2 10 10-7 10 7" />
    <path d="M5 8.9V13M19 8.9V13" />
    <path d="M4 17c1.5-1.5 3.5-1.5 5 0M10 20c1.5-1.5 3.5-1.5 5 0M15 16c1.5-1.5 3.5-1.5 5 0" />
  </svg>
);

export const serviceIcons = {
  'tonte-de-gazon': Grass,
  'nettoyage-de-gouttieres': Gutter,
  'coupe-de-haies-de-cedre': Hedge,
  'lavage-a-pression': PressureWasher,
  'nettoyage-de-vitres': Window,
  'ramassage-encombrants': Truck,
  paysagement: Sprout,
  'deblocage-de-soffite': Soffit,
};
