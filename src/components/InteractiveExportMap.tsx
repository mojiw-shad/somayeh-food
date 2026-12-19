import React from 'react';
import { Lang } from '../data/i18n';
import { getMarketLabel, getOriginLabel, PAGES_I18N } from '../data/locales';
import { EXPORT_MARKETS } from '../data/vessels';
import { MAP_IRAN_PATH, MAP_LAND_PATH, MAP_MARKET_PATHS } from '../data/exportMapPaths';

interface InteractiveExportMapProps {
  activeMarketId: string | null;
  onSelectMarket: (marketId: string) => void;
  lang: Lang;
}

const LON_MIN = -132.0;
const LON_MAX = 82.0;
const LAT_MIN = 8.0;
const LAT_MAX = 72.0;
const SVG_W = 920;
const SVG_H = 480;

function project(lon: number, lat: number): [number, number] {
  const x = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * SVG_W;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * SVG_H;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Tailored label pixel offsets so adjacent Persian Gulf & European badges never collide
const LABEL_OFFSETS: Record<string, { dx: number; dy: number }> = {
  germany: { dx: -8, dy: -22 },
  sweden: { dx: 14, dy: -20 },
  usa: { dx: 0, dy: 24 },
  canada: { dx: 0, dy: -22 },
  uae: { dx: 34, dy: 24 },
  kuwait: { dx: -26, dy: 22 },
  iraq: { dx: -38, dy: -16 },
};

export const InteractiveExportMap: React.FC<InteractiveExportMapProps> = ({
  activeMarketId,
  onSelectMarket,
  lang,
}) => {
  const ui = PAGES_I18N[lang];
  const [tehranX, tehranY] = project(51.39, 35.69);
  const originLabel = getOriginLabel(lang);

  return (
    <div className="relative flex h-[400px] sm:h-[460px] w-full flex-col justify-between overflow-hidden rounded-[36px] border border-[#B49559]/35 bg-gradient-to-b from-[#261D16] via-[#1D1611] to-[#140F0B] p-4 shadow-[0_32px_72px_-24px_rgba(0,0,0,0.55)] select-none">
      {/* Subtle Ambient Gold Radar Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 46%, rgba(224,32,32,0.14) 0%, rgba(180,149,89,0.14) 38%, transparent 72%)',
        }}
      />

      {/* Top Header Pill */}
      <div className="relative z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B49559]/40 bg-[#18130F]/90 px-3.5 py-1 text-[11px] font-semibold text-[#F2E3C6]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#E02020]" />
          <span>{ui.globeOriginBadge}</span>
        </span>
      </div>

      {/* Crisp Zero-WebGL Interactive Vector Trade Corridor Map */}
      <div className="relative z-10 my-auto w-full">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto max-h-[340px] w-full overflow-visible"
          role="img"
          aria-label={ui.globeOriginBadge}
        >
          <defs>
            <clipPath id="export-map-clip">
              <rect x="0" y="0" width={SVG_W} height={SVG_H} rx="20" />
            </clipPath>
            <radialGradient id="iran-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E02020" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E02020" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g clipPath="url(#export-map-clip)">
            {/* Subtle Geographic Grid Lines */}
            {[96, 192, 288, 384].map((gy) => (
              <line
                key={`lat-${gy}`}
                x1={0}
                y1={gy}
                x2={SVG_W}
                y2={gy}
                stroke="rgba(180,149,89,0.10)"
                strokeDasharray="4 6"
              />
            ))}
            {[184, 368, 552, 736].map((gx) => (
              <line
                key={`lon-${gx}`}
                x1={gx}
                y1={0}
                x2={gx}
                y2={SVG_H}
                stroke="rgba(180,149,89,0.10)"
                strokeDasharray="4 6"
              />
            ))}

            {/* Background Continents */}
            <path
              d={MAP_LAND_PATH}
              fill="#2D241C"
              stroke="rgba(180,149,89,0.24)"
              strokeWidth="0.9"
            />

            {/* 7 Active Export Destination Countries */}
            {EXPORT_MARKETS.map((market) => {
              const pathD = MAP_MARKET_PATHS[market.id];
              if (!pathD) return null;
              const isSelected = activeMarketId === market.id;
              return (
                <path
                  key={`country-${market.id}`}
                  d={pathD}
                  onClick={() => onSelectMarket(market.id)}
                  fill={isSelected ? '#D8A24A' : '#7A623C'}
                  stroke={isSelected ? '#FFF3D6' : '#C9A763'}
                  strokeWidth={isSelected ? '1.6' : '1'}
                  className="cursor-pointer transition-colors duration-300 hover:fill-[#C99642]"
                />
              );
            })}

            {/* Iran Origin Territory Highlighted in Somayeh Crimson */}
            <circle cx={tehranX} cy={tehranY} r="58" fill="url(#iran-glow)" />
            <path
              d={MAP_IRAN_PATH}
              fill="#E02020"
              stroke="#FFE4E4"
              strokeWidth="1.5"
            />

            {/* Curved Trade Arcs Radiating from Tehran (Safadasht) */}
            {EXPORT_MARKETS.map((market) => {
              const [mx, my] = project(market.lon, market.lat);
              const isSelected = activeMarketId === market.id;
              const dist = Math.hypot(mx - tehranX, my - tehranY);
              const ctrlX = (tehranX + mx) * 0.5;
              const ctrlY = Math.min(tehranY, my) - Math.max(36, dist * 0.22);
              const arcD = `M ${tehranX} ${tehranY} Q ${ctrlX} ${ctrlY} ${mx} ${my}`;

              return (
                <g key={`arc-${market.id}`}>
                  <path
                    d={arcD}
                    fill="none"
                    stroke={isSelected ? '#FF5252' : '#C9A763'}
                    strokeWidth={isSelected ? '2.6' : '1.35'}
                    strokeOpacity={isSelected ? '0.98' : '0.45'}
                    strokeDasharray={isSelected ? undefined : '5 5'}
                  />
                  {isSelected && (
                    <circle r="4.2" fill="#FFF3D6">
                      <animateMotion dur="2.2s" repeatCount="indefinite" path={arcD} />
                    </circle>
                  )}
                </g>
              );
            })}
          </g>

          {/* Clickable Export Hub Beacons & High-Contrast Pill Labels */}
          {EXPORT_MARKETS.map((market) => {
            const [mx, my] = project(market.lon, market.lat);
            const isSelected = activeMarketId === market.id;
            const label = getMarketLabel(market, lang).name;
            const off = LABEL_OFFSETS[market.id] ?? { dx: 0, dy: -20 };
            const lx = mx + off.dx;
            const ly = my + off.dy;

            return (
              <g
                key={`pin-${market.id}`}
                onClick={() => onSelectMarket(market.id)}
                className="cursor-pointer"
              >
                <line
                  x1={mx}
                  y1={my}
                  x2={lx}
                  y2={ly}
                  stroke={isSelected ? '#F0C878' : 'rgba(201,167,99,0.45)'}
                  strokeWidth="1.1"
                />
                <circle
                  cx={mx}
                  cy={my}
                  r={isSelected ? '6' : '4.2'}
                  fill={isSelected ? '#E02020' : '#D6B16A'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <g transform={`translate(${lx}, ${ly})`}>
                  <rect
                    x="-46"
                    y="-13"
                    width="92"
                    height="26"
                    rx="13"
                    fill={isSelected ? '#14100D' : 'rgba(26,20,16,0.92)'}
                    stroke={isSelected ? '#F0C878' : '#B49559'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                  />
                  <text
                    x="0"
                    y="1"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isSelected ? '#FFE6B0' : '#FAF7F2'}
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {label}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Tehran / Safadasht Origin Hub Beacon */}
          <g transform={`translate(${tehranX}, ${tehranY})`}>
            <circle r="11" fill="rgba(224,32,32,0.28)" />
            <circle r="5.5" fill="#FFFFFF" stroke="#E02020" strokeWidth="2.5" />
            <g transform="translate(34, -26)">
              <rect
                x="-58"
                y="-14"
                width="116"
                height="28"
                rx="14"
                fill="#E02020"
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
              <text
                x="0"
                y="1"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#FFFFFF"
                fontSize="12.5"
                fontWeight="800"
              >
                {originLabel}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Summary Strip */}
      <div className="relative z-20 flex justify-center">
        <span className="rounded-full border border-[#B49559]/35 bg-[#18130F]/90 px-4 py-1.5 text-[11px] font-medium text-[#E5D7C1]">
          {ui.globeBottomText}
        </span>
      </div>
    </div>
  );
};
