import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Languages,
  Lock,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { REGION_MAP } from '../data/regions';
import type { WorkerProfile } from '../data/types';
import {
  formatEur,
  getCountryBadge,
  getWorkerPermitLabel,
} from '../services/dataService';

interface WorkerCardProps {
  worker: WorkerProfile;
  onContact?: (worker: WorkerProfile) => void;
  previewMode?: boolean;
}

export const WorkerCard: React.FC<WorkerCardProps> = ({
  worker,
  onContact,
  previewMode = false,
}) => {
  const initials = worker.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const hasEu = worker.permitStatus === 'eu_passport';

  return (
    <motion.article
      whileHover={previewMode ? undefined : { y: -3 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card transition-all duration-200 hover:border-navy/30 hover:shadow-card-hover sm:p-6"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-base font-bold text-white">
              {initials || 'SR'}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-navy">
                  {worker.name || 'Vaše ime'}
                </h3>
                <span className="text-xs font-medium text-muted tabular-nums">
                  {worker.age ? `${worker.age} god.` : ''}
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-terracotta" />
                <span>
                  {worker.city || 'Grad'}, {getCountryBadge(worker.country)}
                </span>
              </p>
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              hasEu
                ? 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                : 'border border-[#DFD8CE] bg-[#EAE3D9] text-navy'
            }`}
          >
            {hasEu ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <FileCheck2 className="h-3.5 w-3.5 text-terracotta" />
            )}
            {getWorkerPermitLabel(worker.permitStatus)}
          </span>
        </div>

        {/* Roles & Experience */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {worker.desiredPositions.length > 0 ? (
            worker.desiredPositions.map((pos) => (
              <span
                key={pos}
                className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white"
              >
                <Briefcase className="h-3 w-3" />
                {pos}
              </span>
            ))
          ) : (
            <span className="rounded-lg bg-limestone-inset px-2.5 py-1 text-xs font-medium text-muted">
              Odaberite željenu poziciju
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg border border-sand bg-limestone px-2.5 py-1 text-xs font-medium text-navy tabular-nums">
            <Sparkles className="h-3 w-3 text-terracotta" />
            {worker.experienceSeasonsLabel}
          </span>
        </div>

        {/* Salary & Availability */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] p-3">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
              Očekivana neto plata
            </span>
            <span className="font-display text-lg font-extrabold text-navy tabular-nums">
              min. {formatEur(worker.minNetSalary || 1200)}
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
              Dostupnost
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy tabular-nums">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-teal" />
              {worker.availableFrom} – {worker.availableTo}
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {worker.bio || 'Kratak opis vašeg iskustva pojaviće se ovdje.'}
        </p>

        {/* Languages, Skills & Preferred Regions */}
        <div className="mt-4 space-y-2">
          {worker.languages.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <Languages className="h-3.5 w-3.5 shrink-0 text-muted" />
              {worker.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-md border border-sand bg-limestone px-2 py-0.5 font-medium text-navy"
                >
                  {lang}
                </span>
              ))}
            </div>
          )}

          {worker.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {worker.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-limestone-inset px-2 py-0.5 text-xs font-medium text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {worker.preferredRegions.length > 0 && (
            <p className="text-xs text-muted">
              <span className="font-semibold text-navy">Željene regije: </span>
              {worker.preferredRegions
                .map((slug) => REGION_MAP[slug]?.shortName ?? slug)
                .join(', ')}
            </p>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-5 border-t border-sand pt-4">
        {worker.hidePhoneForUnverified && (
          <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-medium text-muted">
            <Lock className="h-3.5 w-3.5 shrink-0 text-teal" />
            Broj se prikazuje nakon kratke potvrde poslodavca
          </p>
        )}

        <button
          type="button"
          disabled={previewMode}
          onClick={() => onContact?.(worker)}
          className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
            previewMode
              ? 'cursor-default bg-navy/85 text-white'
              : 'bg-navy text-white hover:bg-navy-soft'
          }`}
        >
          <MessageCircle className="h-4 w-4 text-terracotta-tint" />
          <span>Kontaktiraj kandidata (WhatsApp / Viber)</span>
        </button>
      </div>
    </motion.article>
  );
};
