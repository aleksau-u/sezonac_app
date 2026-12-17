import React, { useMemo } from 'react';
import {
  BedDouble,
  FileCheck2,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import { REGIONS } from '../data/regions';
import type {
  AccommodationType,
  JobFilters,
  PermitStatus,
  RegionSlug,
} from '../data/types';
import { CustomSelect } from './CustomSelect';
import { PositionDrawer } from './PositionDrawer';

interface FilterPanelProps {
  filters: JobFilters;
  setFilter: <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

const SALARY_PRESETS = [1000, 1200, 1500, 1800];

const PERMIT_OPTIONS: { value: PermitStatus | ''; label: string }[] = [
  { value: '', label: 'Svi statusi papira' },
  { value: 'employer_handles', label: 'Poslodavac sređuje dozvolu' },
  { value: 'eu_required', label: 'Potrebni EU papiri' },
  { value: 'student', label: 'Student servis' },
];

const ACCOMMODATION_OPTIONS: { value: AccommodationType | ''; label: string }[] = [
  { value: '', label: 'Sve opcije smještaja' },
  { value: 'free', label: 'Besplatan smještaj' },
  { value: 'subsidized', label: 'Subvencionisan smještaj' },
  { value: 'none', label: 'Bez smještaja' },
];

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilter,
  resetFilters,
  activeFilterCount,
}) => {
  const regionOptions = useMemo(
    () => [
      { value: '' as RegionSlug | '', label: 'Sve regije u Hrvatskoj' },
      ...REGIONS.map((region) => ({ value: region.slug, label: region.name })),
    ],
    []
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-navy">Filteri pretrage</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-tint"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Resetuj sve
          </button>
        )}
      </div>

      {/* Keyword */}
      <div>
        <label htmlFor="filter-q" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Ključna riječ
        </label>
        <div className="relative mt-1.5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="filter-q"
            type="text"
            value={filters.q}
            onChange={(e) => setFilter('q', e.target.value)}
            placeholder="Grad, pozicija ili firma..."
            className="h-12 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] pl-10 pr-3.5 text-sm text-navy placeholder:text-muted/75 focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
          />
        </div>
      </div>

      {/* Pozicije */}
      <div>
        <label htmlFor="filter-pozicije" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Pozicije
        </label>
        <div className="mt-1.5">
          <PositionDrawer
            id="filter-pozicije"
            ariaLabel="Izaberi pozicije"
            selected={filters.pozicije}
            onChange={(next) => setFilter('pozicije', next)}
          />
        </div>
      </div>

      {/* Regija */}
      <div>
        <label htmlFor="filter-regija" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Regija
        </label>
        <div className="mt-1.5">
          <CustomSelect
            id="filter-regija"
            ariaLabel="Regija"
            value={filters.regija}
            onChange={(val) => setFilter('regija', val)}
            options={regionOptions}
            leftIcon={<MapPin className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Radna dozvola */}
      <div>
        <label htmlFor="filter-dozvola" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Radna dozvola
        </label>
        <div className="mt-1.5">
          <CustomSelect
            id="filter-dozvola"
            ariaLabel="Radna dozvola"
            value={filters.dozvola}
            onChange={(val) => setFilter('dozvola', val)}
            options={PERMIT_OPTIONS}
            leftIcon={<FileCheck2 className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Smještaj */}
      <div>
        <label htmlFor="filter-smjestaj" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Smještaj
        </label>
        <div className="mt-1.5">
          <CustomSelect
            id="filter-smjestaj"
            ariaLabel="Smještaj"
            value={filters.smjestaj}
            onChange={(val) => setFilter('smjestaj', val)}
            options={ACCOMMODATION_OPTIONS}
            leftIcon={<BedDouble className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Minimalna neto plata */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Minimalna neto plata
        </span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SALARY_PRESETS.map((amount) => {
            const active = filters.plataMin === amount;
            return (
              <button
                key={amount}
                type="button"
                onClick={() => setFilter('plataMin', active ? null : amount)}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'border-navy bg-navy text-white shadow-card'
                    : 'border-[#DFD8CE] bg-[#F3EFE8] text-navy hover:border-navy/35'
                }`}
              >
                {new Intl.NumberFormat('de-DE').format(amount)}+ €
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 border-t border-[#DFD8CE] pt-4">
        <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-3.5 py-2 transition-colors hover:border-navy/30">
          <span className="text-sm font-medium text-navy">Obrok uključen</span>
          <input
            type="checkbox"
            checked={filters.obrok}
            onChange={(e) => setFilter('obrok', e.target.checked)}
            className="h-5 w-5 rounded border-[#DFD8CE] text-terracotta accent-terracotta"
          />
        </label>

        <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-3.5 py-2 transition-colors hover:border-navy/30">
          <span className="text-sm font-medium text-navy">Slobodan dan sedmično</span>
          <input
            type="checkbox"
            checked={filters.slobodanDan}
            onChange={(e) => setFilter('slobodanDan', e.target.checked)}
            className="h-5 w-5 rounded border-[#DFD8CE] text-terracotta accent-terracotta"
          />
        </label>
      </div>
    </div>
  );
};
