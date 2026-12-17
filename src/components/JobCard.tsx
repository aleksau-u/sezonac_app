import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Bookmark,
  FileCheck2,
  Flame,
  Sparkles,
  Utensils,
} from 'lucide-react';
import type { Job, PermitStatus } from '../data/types';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useToast } from '../hooks/useToast';
import { formatRelativeDate, formatSalaryRange } from '../services/dataService';

interface JobCardProps {
  job: Job;
  previewMode?: boolean;
}

const MONTH_ABBR: [RegExp, string][] = [
  [/januar/i, 'Jan'],
  [/februar/i, 'Feb'],
  [/mart/i, 'Mar'],
  [/april/i, 'Apr'],
  [/maj/i, 'Maj'],
  [/juni|jun/i, 'Jun'],
  [/juli|jul/i, 'Jul'],
  [/august|avgust/i, 'Aug'],
  [/septembar/i, 'Sep'],
  [/oktobar/i, 'Okt'],
  [/novembar/i, 'Nov'],
  [/decembar/i, 'Dec'],
];

function formatCompactSeason(contractPeriod: string, postedAt: string): string {
  if (/cjelogodi/i.test(contractPeriod)) {
    return 'Cjelogodišnji';
  }
  const ordered = MONTH_ABBR.map(([regex, abbr]) => {
    const m = contractPeriod.match(regex);
    return m ? { idx: m.index ?? 0, abbr } : null;
  })
    .filter((x): x is { idx: number; abbr: string } => Boolean(x))
    .sort((a, b) => a.idx - b.idx);

  if (ordered.length >= 2) {
    return `${ordered[0].abbr} – ${ordered[ordered.length - 1].abbr}`;
  }
  if (ordered.length === 1) {
    return ordered[0].abbr;
  }
  return formatRelativeDate(postedAt);
}

function getCompactPermitLabel(status: PermitStatus): string {
  switch (status) {
    case 'employer_handles':
      return 'Radna dozvola';
    case 'eu_required':
      return 'EU papiri';
    case 'student':
      return 'Student servis';
  }
}

export const JobCard: React.FC<JobCardProps> = ({ job, previewMode = false }) => {
  const { isSaved, toggleSaved } = useSavedJobs();
  const { showToast } = useToast();
  const saved = !previewMode && isSaved(job.id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (previewMode) return;
    const nowSaved = toggleSaved(job.id);
    showToast({
      title: nowSaved ? 'Oglas sačuvan' : 'Uklonjeno iz sačuvanih',
      description: nowSaved
        ? `${job.position} — ${job.city} je dodat u vaše sačuvane oglase.`
        : `${job.position} — ${job.city} je uklonjen sa liste.`,
      variant: nowSaved ? 'success' : 'info',
    });
  };

  const compactTiming = formatCompactSeason(job.contractPeriod, job.postedAt);

  const cardInner = (
    <motion.article
      whileHover={previewMode ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`group relative flex h-full flex-col justify-between rounded-2xl border bg-white p-3.5 transition-all duration-200 sm:p-5 ${
        job.featured
          ? 'border-terracotta/45 shadow-card hover:border-terracotta/70 hover:shadow-card-hover'
          : 'border-[#DFD8CE] shadow-card hover:border-navy/30 hover:shadow-card-hover'
      }`}
    >
      <div className="space-y-1.5">
        {/* 1. Top row: Title + Compact Bookmark */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-sans text-base font-bold leading-snug tracking-tight text-[#0F2A3D] line-clamp-2 transition-colors group-hover:text-[#D95D39] sm:text-lg">
            {job.title}
          </h3>

          <button
            type="button"
            onClick={handleToggleSave}
            disabled={previewMode}
            aria-label={saved ? 'Ukloni oglas iz sačuvanih' : 'Sačuvaj oglas'}
            aria-pressed={saved}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              saved
                ? 'border-terracotta bg-terracotta-tint text-terracotta'
                : 'border-[#DFD8CE] bg-[#F3EFE8] text-[#5B6770] hover:border-navy/30 hover:text-navy'
            } ${previewMode ? 'cursor-default opacity-60' : ''}`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* 2. Meta row: Employer ✓ • City + max ONE compact status badge */}
        <div className="flex items-center gap-1.5 text-sm text-[#5B6770]">
          <span className="inline-flex min-w-0 items-center gap-1">
            <span className="truncate font-medium text-[#0F2A3D]/85">
              {job.employerName}
            </span>
            {job.verified && (
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-[#1E7F7E]"
                aria-label="Provjeren poslodavac"
              />
            )}
          </span>
          <span className="shrink-0" aria-hidden="true">•</span>
          <span className="shrink-0 font-medium">{job.city}</span>

          {job.urgent ? (
            <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-terracotta-tint px-2 py-0.5 text-[11px] font-semibold text-terracotta">
              <Flame className="h-3 w-3" />
              Hitno
            </span>
          ) : job.featured ? (
            <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              Istaknuto
            </span>
          ) : null}
        </div>

        {/* 3. Inline Salary row (no grey box) */}
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-0.5">
          <span className="font-sans text-lg font-bold tracking-tight text-[#0F2A3D] tabular-nums">
            {formatSalaryRange(job.salaryMin, job.salaryMax)}
          </span>
          <span className="text-xs font-medium text-[#5B6770]">/mj</span>
          {job.hasTips && (
            <span className="text-xs font-medium text-[#1E7F7E]">+ bakšiš</span>
          )}
        </div>

        {/* 4. Compact tags row (max 3 short chips) */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium ${
              job.permitStatus === 'employer_handles'
                ? 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                : 'border border-[#DFD8CE] bg-[#F3EFE8] text-navy'
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
            {getCompactPermitLabel(job.permitStatus)}
          </span>

          {job.accommodationType !== 'none' && (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium ${
                job.accommodationType === 'free'
                  ? 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                  : 'border border-[#DFD8CE] bg-[#F3EFE8] text-navy'
              }`}
            >
              <BedDouble className="h-3.5 w-3.5 shrink-0" />
              {job.accommodationType === 'free' ? 'Smještaj' : 'Subv. smještaj'}
            </span>
          )}

          {job.mealsIncluded && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#DFD8CE] bg-[#F3EFE8] px-2 py-0.5 text-xs font-medium text-navy">
              <Utensils className="h-3.5 w-3.5 shrink-0 text-[#D95D39]" />
              Obroci
            </span>
          )}
        </div>
      </div>

      {/* 5. Minimal footer row */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#EAE3D9] pt-2">
        <span className="text-xs font-medium text-[#5B6770] tabular-nums">
          {compactTiming}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#D95D39]">
          Detalji
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  );

  if (previewMode) {
    return cardInner;
  }

  return (
    <Link
      to={`/poslovi/${job.id}`}
      className="block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
    >
      {cardInner}
    </Link>
  );
};
