import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { RegionInfo } from '../data/types';

interface RegionCardProps {
  region: RegionInfo;
  jobCount: number;
}

export const RegionCard: React.FC<RegionCardProps> = ({ region, jobCount }) => {
  const [imgError, setImgError] = useState(false);

  const mod10 = jobCount % 10;
  const mod100 = jobCount % 100;
  const countSuffix = mod10 === 1 && mod100 !== 11 ? 'oglas' : 'oglasa';
  const desktopLabel =
    mod10 === 1 && mod100 !== 11
      ? `${jobCount} aktivan oglas`
      : mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)
        ? `${jobCount} aktivna oglasa`
        : `${jobCount} aktivnih oglasa`;

  return (
    <Link
      to={`/poslovi?regija=${region.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFD8CE] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F2A3D]/35 hover:shadow-card-hover"
    >
      {/* Photo Thumbnail Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE3D9]">
        {!imgError ? (
          <img
            src={region.image}
            alt={`${region.shortName} — ${region.cities}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${region.fallbackGradient}`}
          >
            <MapPin className="h-7 w-7 text-white/80" />
          </div>
        )}

        {/* Subtle top gradient scrim for badge readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0F2A3D]/35 to-transparent"
        />

        {/* Top-Right Coastal Teal Pill Badge */}
        <span className="absolute right-2.5 top-2.5 inline-flex items-center rounded-full bg-[#1E7F7E] px-2.5 py-1 text-[11px] font-semibold tracking-tight text-white shadow-sm tabular-nums sm:right-3 sm:top-3 sm:px-3 sm:text-xs">
          <span className="sm:hidden">
            {jobCount} {countSuffix}
          </span>
          <span className="hidden sm:inline">{desktopLabel}</span>
        </span>
      </div>

      {/* Compact Text Content Underneath */}
      <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0">
          <h3 className="truncate font-display text-sm font-bold leading-snug text-[#0F2A3D] transition-colors group-hover:text-[#D95D39] sm:text-base">
            {region.shortName}
          </h3>
          <p className="mt-0.5 truncate text-xs text-[#5B6770]">{region.cities}</p>
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3EFE8] text-[#0F2A3D] transition-all group-hover:translate-x-0.5 group-hover:bg-[#D95D39] group-hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
};
