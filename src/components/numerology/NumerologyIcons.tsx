import type { NumerologyIconProps } from "@/types";
import { NUMEROLOGY_HERO_DIGITS } from "@/lib/constants";

function Svg({ className, children }: NumerologyIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const UserIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Svg>
);

export const CalendarIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </Svg>
);

export const ChartIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <path d="M6 20V12M12 20V5M18 20v-6" />
  </Svg>
);

export const ClockIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

export const ListIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
  </Svg>
);

export const BookIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
    <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
  </Svg>
);

export const StarIcon = ({ className }: NumerologyIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
);

export const BadgeStarIcon = ({ className }: NumerologyIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" />
    <path
      fill="white"
      d="m12 7 1.5 3.1 3.4.5-2.45 2.4.58 3.4L12 14.8l-3.03 1.6.58-3.4L7.1 10.6l3.4-.5z"
    />
  </svg>
);

export const LeafIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </Svg>
);

export const PlanetIcon = (p: NumerologyIconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="5" />
    <path d="M4.5 15.5C2 18 1.5 20 2.3 20.8c1.5 1.5 6.8-1.3 11.9-6.4S22.1 3.7 20.6 2.2C19.8 1.4 17.8 2 15.3 4.5" />
  </Svg>
);

/** Decorative lotus with orbiting Chaldean digits — mirrors the hero mock. */
export function LotusArt({ className }: NumerologyIconProps) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className={className}>
      {NUMEROLOGY_HERO_DIGITS.map((digit) => (
        <text
          key={digit.key}
          x={digit.x}
          y={digit.y}
          textAnchor="middle"
          className="fill-current text-xs font-bold"
        >
          {digit.value}
        </text>
      ))}
      <g fill="currentColor">
        <path opacity="0.55" d="M60 88c-14-4-26-14-30-30 12 2 24 10 30 30Z" />
        <path opacity="0.55" d="M60 88c14-4 26-14 30-30-12 2-24 10-30 30Z" />
        <path opacity="0.75" d="M60 88c-9-8-15-20-12-36 8 7 13 20 12 36Z" />
        <path opacity="0.75" d="M60 88c9-8 15-20 12-36-8 7-13 20-12 36Z" />
        <path d="M60 88c-6-10-7-24 0-40 7 16 6 30 0 40Z" />
      </g>
      <path d="M34 92h52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
