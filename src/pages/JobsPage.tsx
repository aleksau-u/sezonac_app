import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BellRing, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { FilterDrawer } from '../components/FilterDrawer';
import { FilterPanel } from '../components/FilterPanel';
import { JobCard } from '../components/JobCard';
import { JobCardSkeletonGrid } from '../components/Skeletons';
import { useAppData } from '../context/AppDataContext';
import type { JobSortOption } from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUrlFilters } from '../hooks/useUrlFilters';
import { normalizeText } from '../services/dataService';

const SORT_OPTIONS: { id: JobSortOption; label: string }[] = [
  { id: 'recommended', label: 'Preporučeno' },
  { id: 'newest', label: 'Najnoviji' },
  { id: 'salary_desc', label: 'Najviša plata' },
];

export const JobsPage: React.FC = () => {
  useDocumentTitle('Sezonski poslovi u Hrvatskoj');
  const { jobs, isLoadingJobs } = useAppData();
  const {
    filters,
    sort,
    setFilter,
    setSort,
    removeFilter,
    removePosition,
    resetFilters,
    activeChips,
    activeFilterCount,
  } = useUrlFilters();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredJobs = useMemo(() => {
    const query = normalizeText(filters.q.trim());
    const result = jobs.filter((job) => {
      if (query) {
        const haystack = normalizeText(
          `${job.title} ${job.position} ${job.city} ${job.employerName} ${job.description}`
        );
        if (!haystack.includes(query)) return false;
      }
      if (filters.regija && job.region !== filters.regija) return false;
      if (
        filters.pozicije.length > 0 &&
        !filters.pozicije.includes(job.position)
      ) {
        return false;
      }
      if (filters.dozvola && job.permitStatus !== filters.dozvola) return false;
      if (filters.smjestaj && job.accommodationType !== filters.smjestaj) return false;
      if (filters.obrok && !job.mealsIncluded) return false;
      if (filters.slobodanDan && !job.weeklyDayOff) return false;
      if (filters.plataMin && job.salaryMax < filters.plataMin) return false;
      return true;
    });

    return [...result].sort((a, b) => {
      if (sort === 'newest') {
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
      }
      if (sort === 'salary_desc') {
        if (b.salaryMax !== a.salaryMax) return b.salaryMax - a.salaryMax;
        return b.salaryMin - a.salaryMin;
      }
      // Preporučeno (istaknuti i hitni prvo)
      const scoreA = (a.featured ? 4 : 0) + (a.urgent ? 2 : 0) + (a.verified ? 1 : 0);
      const scoreB = (b.featured ? 4 : 0) + (b.urgent ? 2 : 0) + (b.verified ? 1 : 0);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    });
  }, [jobs, filters, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#DFD8CE] pb-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
          Transparentna pretraga poslova
        </span>
        <div className="mt-1 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
              Sezonski poslovi u Hrvatskoj
            </h1>
            <p className="mt-1.5 text-sm text-muted tabular-nums">
              Prikazano <strong className="text-navy">{filteredJobs.length}</strong> od{' '}
              <strong className="text-navy">{jobs.length}</strong> aktivnih oglasa s jasnom neto
              platom.
            </p>
          </div>

          {/* Sort segmented pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted">Sortiraj:</span>
            <div className="inline-flex rounded-xl border border-[#DFD8CE] bg-[#EAE3D9] p-1">
              {SORT_OPTIONS.map((option) => {
                const active = sort === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSort(option.id)}
                    className={`relative min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active ? 'text-white' : 'text-navy hover:text-terracotta'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="jobs-sort-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-navy"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile top search & filter bar */}
        <div className="mt-5 flex items-center gap-2.5 lg:hidden">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={filters.q}
              onChange={(e) => setFilter('q', e.target.value)}
              placeholder="Pretraži grad, poziciju..."
              aria-label="Pretraži oglase"
              className="min-h-[44px] w-full rounded-xl border border-sand bg-white pl-10 pr-3 text-sm text-navy placeholder:text-muted/75 focus:border-navy focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
          >
            <SlidersHorizontal className="h-4 w-4 text-terracotta" />
            <span>Filteri</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-terracotta px-2 py-0.5 text-xs font-bold text-white tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Active removable filter chips */}
        {activeChips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() =>
                  chip.key === 'pozicije' && chip.value
                    ? removePosition(chip.value)
                    : removeFilter(chip.key)
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-navy/20 bg-white px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-terracotta hover:bg-terracotta-tint hover:text-terracotta"
              >
                <span>{chip.label}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-tint"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Resetuj sve
            </button>
          </div>
        )}
      </div>

      {/* Main split layout: sticky sidebar + results */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block xl:col-span-3">
          <div className="rounded-2xl border border-sand bg-white p-5 shadow-card">
            <FilterPanel
              filters={filters}
              setFilter={setFilter}
              resetFilters={resetFilters}
              activeFilterCount={activeFilterCount}
            />
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9">
          {isLoadingJobs ? (
            <JobCardSkeletonGrid count={6} />
          ) : filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-sand bg-white p-8 text-center shadow-card sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta-tint text-terracotta">
                <Search className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-navy">
                Nema oglasa za odabrane filtere
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                Pokušajte ukloniti neki od filtera (npr. minimalnu platu ili specifičnu regiju) ili
                uključite besplatnu dojavu čim stigne odgovarajući oglas.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Resetuj sve filtere</span>
                </button>
                <Link
                  to="/sacuvani"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sand bg-limestone px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
                >
                  <BellRing className="h-4 w-4 text-terracotta" />
                  <span>Prijavi se za dojavu</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        setFilter={setFilter}
        resetFilters={resetFilters}
        activeFilterCount={activeFilterCount}
        resultCount={filteredJobs.length}
      />
    </div>
  );
};
