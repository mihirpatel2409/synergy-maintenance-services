"use client";

import { locations } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Coastline traced from real coordinates through a single linear projection,
 * so the city pins below land where they actually belong rather than being
 * eyeballed onto a decorative blob.
 *
 *   x = (lng - 112) / 42  * 850 + 90
 *   y = (latS - 10) / 29.5 * 700 + 50
 */
const PROJECTION = {
  x: (lng: number) => ((lng - 112) / 42) * 850 + 90,
  y: (lat: number) => ((Math.abs(lat) - 10) / 29.5) * 700 + 50,
};

const MAINLAND = [
  [114, 432], [132, 330], [296, 240], [311, 202], [414, 157], [471, 107],
  [592, 102], [582, 195], [673, 228], [707, 67], [774, 214], [843, 313],
  [928, 465], [928, 531], [885, 617], [857, 702], [786, 740], [746, 724],
  [689, 722], [626, 657], [612, 596], [570, 641], [529, 574], [414, 563],
  [290, 617], [209, 643], [153, 629], [165, 572], [143, 496],
];

const TASMANIA = [
  [752, 778], [825, 778], [819, 845], [768, 848],
];

const toPath = (points: number[][]) =>
  `${points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join("")}Z`;

type AustraliaMapProps = {
  activeCity: string;
  onSelect: (city: string) => void;
  className?: string;
};

export function AustraliaMap({
  activeCity,
  onSelect,
  className,
}: AustraliaMapProps) {
  return (
    <svg
      viewBox="0 0 1000 900"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Map of Synergy Maintenance Services locations across Australia"
    >
      <defs>
        <linearGradient id="landfill" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#0D2440" />
          <stop offset="100%" stopColor="#04101F" />
        </linearGradient>
        <filter id="pinglow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Graticule */}
      <g stroke="#39B6FF" strokeWidth="1" opacity="0.07">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="900" />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 100} x2="1000" y2={i * 100} />
        ))}
      </g>

      {[MAINLAND, TASMANIA].map((shape, index) => (
        <path
          key={index}
          d={toPath(shape)}
          fill="url(#landfill)"
          stroke="#39B6FF"
          strokeWidth="2"
          strokeLinejoin="round"
          opacity="0.9"
        />
      ))}

      {locations.map((location) => {
        const cx = PROJECTION.x(location.coordinates.lng);
        const cy = PROJECTION.y(location.coordinates.lat);
        const isActive = activeCity === location.city;

        return (
          <g
            key={location.city}
            className="cursor-pointer"
            onClick={() => onSelect(location.city)}
            onMouseEnter={() => onSelect(location.city)}
          >
            {/* Generous invisible hit area — the visible dot is far too small
                to be a reliable pointer target. */}
            <circle cx={cx} cy={cy} r="42" fill="transparent" />

            {isActive && (
              <circle cx={cx} cy={cy} r="26" fill="#00C875" opacity="0.4" filter="url(#pinglow)" />
            )}

            <circle
              cx={cx}
              cy={cy}
              r={isActive ? 13 : 9}
              fill={isActive ? "#00C875" : "#39B6FF"}
              className="transition-all duration-300"
            />
            <circle cx={cx} cy={cy} r="4" fill="#04101F" />

            <text
              x={cx}
              y={cy - 26}
              textAnchor="middle"
              fontSize="26"
              fontWeight="600"
              fill={isActive ? "#FFFFFF" : "rgba(255,255,255,0.5)"}
              className="pointer-events-none transition-all duration-300"
            >
              {location.city}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
