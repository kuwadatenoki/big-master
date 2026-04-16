import type { SVGProps } from "react";

type I = SVGProps<SVGSVGElement>;

const base = (props: I) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  ...props,
});

export const IconHome = (p: I) => (
  <svg {...base(p)}>
    <path d="M3 12l9-9 9 9M5 10v10h14V10" />
  </svg>
);
export const IconBuilding = (p: I) => (
  <svg {...base(p)}>
    <rect x="4" y="3" width="16" height="18" rx="1.5" />
    <path d="M9 8h2M9 12h2M9 16h2M13 8h2M13 12h2M13 16h2" />
  </svg>
);
export const IconReceipt = (p: I) => (
  <svg {...base(p)}>
    <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </svg>
);
export const IconVote = (p: I) => (
  <svg {...base(p)}>
    <path d="M7 11l3 3 7-7" />
    <rect x="3" y="4" width="18" height="16" rx="2" />
  </svg>
);
export const IconRocket = (p: I) => (
  <svg {...base(p)}>
    <path d="M5 15l-2 6 6-2M14 6l4 4M10 14l5-5 3-3 3 3-3 3-5 5-3-3z" />
  </svg>
);
export const IconBolt = (p: I) => (
  <svg {...base(p)}>
    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
  </svg>
);
export const IconShield = (p: I) => (
  <svg {...base(p)}>
    <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
  </svg>
);
export const IconHeart = (p: I) => (
  <svg {...base(p)}>
    <path d="M3 12a4 4 0 018-2 4 4 0 018 2c0 5-8 10-8 10S3 17 3 12z" />
  </svg>
);
export const IconBell = (p: I) => (
  <svg {...base(p)}>
    <path d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" />
  </svg>
);
export const IconSearch = (p: I) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </svg>
);
export const IconPlus = (p: I) => (
  <svg {...base(p)}>
    <path d="M12 4v16m8-8H4" />
  </svg>
);
export const IconChevronDown = (p: I) => (
  <svg {...base(p)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const IconDots = (p: I) => (
  <svg {...base(p)}>
    <circle cx="12" cy="5" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="19" r="1.5" />
  </svg>
);
export const IconLifebuoy = (p: I) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />
  </svg>
);
export const IconActivity = (p: I) => (
  <svg {...base(p)}>
    <path d="M3 12h4l3-8 4 16 3-8h4" />
  </svg>
);
