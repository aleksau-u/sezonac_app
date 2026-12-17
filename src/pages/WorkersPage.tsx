import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  Globe,
  Languages,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { ContactRevealModal } from '../components/ContactRevealModal';
import { CustomSelect } from '../components/CustomSelect';
import { PositionDrawer } from '../components/PositionDrawer';
import { WorkerCardSkeletonGrid } from '../components/Skeletons';
import { WorkerCard } from '../components/WorkerCard';
import { useAppData } from '../context/AppDataContext';
import { REGIONS } from '../data/regions';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type {
  CountryCode,
  ExperienceLevel,
  RegionSlug,
  WorkerFilters,
  WorkerPermitStatus,
  WorkerProfile,
} from '../data/types';
import { normalizeText } from '../services/dataService';

const INITIAL_FILTERS: WorkerFilters = {
  q: '',
  pozicije: [],
  zemlja: '',
  papiri: '',
  iskustvo: '',
  regija: '',
  jezik: '',
};

const COUNTRY_OPTIONS: { value: CountryCode | ''; label: string }[] = [
  { value: '', label: 'Sve zemlje (BiH / SRB / MK)' },
  { value: 'bih', label: 'Bosna i Hercegovina' },
  { value: 'srb', label: 'Srbija' },
  { value: 'mk', label: 'Sjeverna Makedonija' },
];

const PERMIT_OPTIONS: { value: WorkerPermitStatus | ''; label: string }[] = [
  { value: '', label: 'Svi papiri' },
  { value: 'needs_permit', label: 'Treba radnu dozvolu' },
  { value: 'eu_passport', label: 'Ima EU pasoš' },
];

const EXPERIENCE_OPTIONS: { value: ExperienceLevel | ''; label: string }[] = [
  { value: '', label: 'Sva iskustva' },
  { value: 'none', label: 'Bez iskustva (prva sezona)' },
  { value: '1-2', label: '1–2 sezone iskustva' },
  { value: '3+', label: '3+ sezone iskustva' },
];

const LANGUAGE_OPTIONS = [
  { value: '', label: 'Svi strani jezici' },
  { value: 'Engleski', label: 'Engleski jezik' },
  { value: 'Njemački', label: 'Njemački jezik' },
  { value: 'Italijanski', label: 'Italijanski jezik' },
];

export const WorkersPage: React.FC = () => {
  useDocumentTitle('Baza radnika');
  const { workers, isLoadingWorkers } = useAppData();
  const [filters, setFilters] = useState<WorkerFilters>(INITIAL_FILTERS);
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);

  const regionOptions = useMemo(
    () => [
      { value: '' as RegionSlug | '', label: 'Sve željene regije' },
      ...REGIONS.map((reg) => ({ value: reg.slug, label: reg.shortName })),
    ],
    []
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.q.trim()) count++;
    count += filters.pozicije.length;
    if (filters.zemlja) count++;
    if (filters.papiri) count++;
    if (filters.iskustvo) count++;
    if (filters.regija) count++;
    if (filters.jezik) count++;
    return count;
  }, [filters]);

  const filteredWorkers = useMemo(() => {
    const query = normalizeText(filters.q.trim());
    const langQuery = normalizeText(filters.jezik.trim());
    return workers.filter((worker) => {
      if (query) {
        const hay = normalizeText(
          `${worker.name} ${worker.city} ${worker.desiredPositions.join(' ')} ${worker.skills.join(' ')} ${worker.bio}`
        );
        if (!hay.includes(query)) return false;
      }
      if (
        filters.pozicije.length > 0 &&
        !filters.pozicije.some((pos) => worker.desiredPositions.includes(pos))
      ) {
        return false;
      }
      if (filters.zemlja && worker.country !== filters.zemlja) return false;
      if (filters.papiri && worker.permitStatus !== filters.papiri) return false;
      if (filters.iskustvo && worker.experience !== filters.iskustvo) return false;
      if (filters.regija && !worker.preferredRegions.includes(filters.regija)) return false;
      if (langQuery) {
        const langs = normalizeText(worker.languages.join(' '));
        if (!langs.includes(langQuery)) return false;
      }
      return true;
    });
  }, [workers, filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Top invite banner for workers */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#BDDEDD] bg-[#E4F2F1] p-5 shadow-card sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-navy">
              Tražite sezonski posao? Ostavite svoju karticu za 60 sekundi
            </h2>
            <p className="mt-0.5 text-sm text-navy/85">
              Bez registracije, bez lozinke i bez slanja PDF CV-a. Poslodavci vam se javljaju
              direktno na WhatsApp ili Viber.
            </p>
          </div>
        </div>
        <Link
          to="/kreiraj-profil"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-terracotta-hover"
        >
          <UserPlus className="h-4 w-4" />
          <span>Kreiraj profil</span>
        </Link>
      </div>

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Direktni kontakti za poslodavce
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
            Baza sezonskih radnika
          </h1>
          <p className="mt-1 text-sm text-muted tabular-nums">
            Pronađeno <strong className="text-navy">{filteredWorkers.length}</strong> od{' '}
            <strong className="text-navy">{workers.length}</strong> dostupnih kandidata iz BiH,
            Srbije i Sjeverne Makedonije.
          </p>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-[#DFD8CE] bg-white px-3.5 py-2 text-xs font-semibold text-terracotta shadow-card transition-colors hover:bg-terracotta-tint"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Resetuj filtere ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Filter bar */}
      <div className="mt-6 rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder="Grad, ime ili vještina..."
              aria-label="Pretraga radnika"
              className="h-12 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] pl-10 pr-3 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
            />
          </div>

          <PositionDrawer
            ariaLabel="Izaberi pozicije"
            selected={filters.pozicije}
            onChange={(next) => setFilters((f) => ({ ...f, pozicije: next }))}
          />

          <CustomSelect
            ariaLabel="Zemlja porijekla"
            value={filters.zemlja}
            onChange={(val) => setFilters((f) => ({ ...f, zemlja: val }))}
            options={COUNTRY_OPTIONS}
            leftIcon={<Globe className="h-4 w-4" />}
          />

          <CustomSelect
            ariaLabel="Status papira"
            value={filters.papiri}
            onChange={(val) => setFilters((f) => ({ ...f, papiri: val }))}
            options={PERMIT_OPTIONS}
            leftIcon={<FileCheck2 className="h-4 w-4" />}
          />

          <CustomSelect
            ariaLabel="Iskustvo"
            value={filters.iskustvo}
            onChange={(val) => setFilters((f) => ({ ...f, iskustvo: val }))}
            options={EXPERIENCE_OPTIONS}
            leftIcon={<Sparkles className="h-4 w-4" />}
          />

          <CustomSelect
            ariaLabel="Željena regija"
            value={filters.regija}
            onChange={(val) => setFilters((f) => ({ ...f, regija: val }))}
            options={regionOptions}
            leftIcon={<MapPin className="h-4 w-4" />}
          />

          <CustomSelect
            ariaLabel="Jezik"
            value={filters.jezik}
            onChange={(val) => setFilters((f) => ({ ...f, jezik: val }))}
            options={LANGUAGE_OPTIONS}
            leftIcon={<Languages className="h-4 w-4" />}
            className="sm:col-span-2"
          />
        </div>
      </div>

      {/* Removable selected position chips */}
      {filters.pozicije.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filters.pozicije.map((pos) => (
            <button
              key={pos}
              type="button"
              onClick={() =>
                setFilters((f) => ({
                  ...f,
                  pozicije: f.pozicije.filter((p) => p !== pos),
                }))
              }
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-navy/20 bg-white px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-terracotta hover:bg-terracotta-tint hover:text-terracotta"
            >
              <span>{pos}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {isLoadingWorkers ? (
        <WorkerCardSkeletonGrid count={6} />
      ) : filteredWorkers.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorkers.map((worker) => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onContact={setSelectedWorker}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#DFD8CE] bg-white p-10 text-center shadow-card">
          <h2 className="font-display text-xl font-bold text-navy">
            Nema kandidata po ovim filterima
          </h2>
          <p className="mt-2 text-sm text-muted">
            Pokušajte proširiti regiju ili status papira kako biste vidjeli sve dostupne radnike.
          </p>
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Prikaži sve radnike</span>
          </button>
        </div>
      )}

      <ContactRevealModal worker={selectedWorker} onClose={() => setSelectedWorker(null)} />
    </div>
  );
};
