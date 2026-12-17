import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  Search,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { ContactRevealModal } from '../components/ContactRevealModal';
import { CustomSelect } from '../components/CustomSelect';
import { EmployerNudge } from '../components/EmployerNudge';
import { JobCard } from '../components/JobCard';
import { PositionDrawer } from '../components/PositionDrawer';
import { RegionCard } from '../components/RegionCard';
import { RoleSwitcher } from '../components/RoleSwitcher';
import { JobCardSkeletonGrid, RegionCardSkeletonGrid } from '../components/Skeletons';
import { WorkerCard } from '../components/WorkerCard';
import { BRAND } from '../config/brand';
import { useAppData } from '../context/AppDataContext';
import { COUNTRY_GUIDES } from '../data/guideData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { positionToSlug } from '../data/positions';
import { REGIONS } from '../data/regions';
import type { PositionName, RegionSlug, WorkerProfile } from '../data/types';

const WORKER_STEPS = [
  {
    step: '01',
    title: 'Pregledaj oglase s jasnom neto platom',
    description:
      'Filtriraj po regiji, poziciji, besplatnom smještaju i radnoj dozvoli. Svaki oglas odmah prikazuje tačan raspon plate u eurima.',
  },
  {
    step: '02',
    title: 'Javi se u 1 klik na WhatsApp ili Viber',
    description:
      'Bez registracije, bez slanja PDF biografija i bez posredničkih agencija. Komuniciraš direktno s vlasnikom ili voditeljem objekta.',
  },
  {
    step: '03',
    title: 'Po želji ostavi karticu za 60 sekundi',
    description:
      'Ako želiš da te provjereni poslodavci sami pronađu i jave s ponudom za sezonu, ostavi brzi profil u Bazi radnika.',
  },
];

const EMPLOYER_STEPS = [
  {
    step: '01',
    title: 'Objavi transparentan oglas za 3 minute',
    description:
      'Navedi neto platu, smještaj, radno vrijeme i status radne dozvole. Tokom promo perioda objava oglasa za sezonu 2027 je besplatna.',
  },
  {
    step: '02',
    title: 'Kontaktiraj slobodne radnike iz Baze',
    description:
      'Pregledaj kandidate iz BiH, Srbije i Sjeverne Makedonije po iskustvu, jezicima i papirima te im se javi direktno.',
  },
  {
    step: '03',
    title: 'Složi tim na vrijeme prije špice',
    description:
      'Dogovori uslove i pokreni radne dozvole u januaru–martu kako bi tvoj objekt spremno dočekao goste.',
  },
];

export const HomePage: React.FC = () => {
  useDocumentTitle();
  const navigate = useNavigate();
  const { jobs, workers, isLoadingJobs, getRegionJobCount, verifiedEmployersCount } =
    useAppData();

  const [selectedPositions, setSelectedPositions] = useState<PositionName[]>([]);
  const [region, setRegion] = useState<RegionSlug | ''>('');
  const [handlesPermit, setHandlesPermit] = useState(true);
  const [howTab, setHowTab] = useState<'radnici' | 'poslodavci'>('radnici');
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);

  const featuredJobs = useMemo(() => {
    const sorted = [...jobs].sort((a, b) => {
      const scoreA = (a.urgent ? 4 : 0) + (a.featured ? 2 : 0);
      const scoreB = (b.urgent ? 4 : 0) + (b.featured ? 2 : 0);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return b.salaryMax - a.salaryMax;
    });
    return sorted.slice(0, 6);
  }, [jobs]);

  const previewWorkers = useMemo(() => {
    const bih = workers.find((w) => w.country === 'bih');
    const srb = workers.find((w) => w.country === 'srb');
    const mk = workers.find((w) => w.country === 'mk');
    const picks = [bih, srb, mk].filter((w): w is WorkerProfile => Boolean(w));
    return picks.length === 3 ? picks : workers.slice(0, 3);
  }, [workers]);

  const regionOptions = useMemo(
    () => [
      { value: '' as const, label: 'Cijela Hrvatska (sve regije)' },
      ...REGIONS.map((item) => ({ value: item.slug, label: item.name })),
    ],
    []
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedPositions.length > 0) {
      params.set('pozicije', selectedPositions.map(positionToSlug).join(','));
    }
    if (region) params.set('regija', region);
    if (handlesPermit) params.set('dozvola', 'employer_handles');
    const qs = params.toString();
    navigate(qs ? `/poslovi?${qs}` : '/poslovi');
  };

  return (
    <div className="bg-[#F6F3EE]">
      {/* Bright White Hero with Fluid Aurora Glow */}
      <section className="relative z-20 overflow-x-clip bg-white">
        {/* Clipped GPU-accelerated Aurora Background Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="aurora-blob-terracotta absolute -right-24 top-2 h-[260px] w-[260px] rounded-full bg-[#D95D39]/[0.13] blur-[95px] sm:-right-12 sm:-top-10 sm:h-[420px] sm:w-[420px] sm:blur-[125px]" />
          <div className="aurora-blob-teal absolute -left-24 bottom-8 h-[270px] w-[270px] rounded-full bg-[#2AA8A6]/[0.13] blur-[95px] sm:-left-16 sm:bottom-4 sm:h-[430px] sm:w-[430px] sm:blur-[125px]" />
          <div className="aurora-blob-sky absolute bottom-0 left-[58%] h-[200px] w-[300px] rounded-full bg-[#5BB5B4]/[0.10] blur-[90px] sm:h-[260px] sm:w-[460px] sm:blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-[#F6F3EE]/70 to-[#F6F3EE] sm:h-36" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-5 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 flex justify-center sm:mb-5">
              <RoleSwitcher active="seeker" />
            </div>

            <h1 className="font-display text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F2A3D] text-balance sm:text-4xl lg:text-5xl">
              Pronađi provjeren sezonski posao{' '}
              <span className="text-[#1E7F7E]">u Hrvatskoj.</span>
            </h1>

            <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
              Jasna plata, smještaj i radna dozvola za BiH, Srbiju i Makedoniju.
            </p>
          </div>

          {/* Compact Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mx-auto mt-4 max-w-4xl rounded-2xl border border-[#DFD8CE] bg-white p-3.5 shadow-card sm:mt-5 sm:p-5"
          >
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4">
                <label htmlFor="hero-pozicija" className="sr-only">
                  Izaberi pozicije
                </label>
                <PositionDrawer
                  id="hero-pozicija"
                  ariaLabel="Izaberi pozicije"
                  selected={selectedPositions}
                  onChange={setSelectedPositions}
                  applyLabel="Prikaži poslove"
                />
              </div>

              <div className="md:col-span-4">
                <label htmlFor="hero-regija" className="sr-only">
                  Odaberi regiju
                </label>
                <CustomSelect
                  id="hero-regija"
                  ariaLabel="Odaberi regiju"
                  value={region}
                  onChange={(val) => setRegion(val)}
                  options={regionOptions}
                  leftIcon={<MapPin className="h-4 w-4" />}
                />
              </div>

              <div className="md:col-span-4">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-terracotta-hover"
                >
                  <Search className="h-4 w-4" />
                  <span>Pretraži poslove</span>
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex flex-col gap-2 border-t border-[#EAE3D9] pt-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setHandlesPermit((v) => !v)}
                aria-pressed={handlesPermit}
                className={`inline-flex min-h-[38px] self-start items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors sm:self-auto ${
                  handlesPermit
                    ? 'border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                    : 'border-[#DFD8CE] bg-[#F3EFE8] text-muted hover:text-navy'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Sređuju radnu dozvolu</span>
              </button>

              <div className="flex min-w-0 max-w-full items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap py-0.5 text-xs text-[#475569]">
                <span className="shrink-0">Popularno:</span>
                {(['Konobar', 'Kuvar', 'Taksi vozač', 'Sobarica'] as PositionName[]).map(
                  (quickPos) => (
                    <Link
                      key={quickPos}
                      to={`/poslovi?pozicije=${positionToSlug(quickPos)}`}
                      className="shrink-0 rounded-lg bg-[#EAE3D9] px-2.5 py-1 font-medium text-navy transition-colors hover:bg-[#DFD8CE]"
                    >
                      {quickPos}
                    </Link>
                  )
                )}
              </div>
            </div>
          </form>

          {/* Compact Trust Stat Strip */}
          <div className="mx-auto mt-5 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-xs font-medium leading-snug text-muted">
                <Sparkles className="h-4 w-4 text-terracotta" />
                <span>Aktivni oglasi</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                {jobs.length}
              </p>
            </div>

            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-xs font-medium leading-snug text-muted">
                <Building2 className="h-4 w-4 text-[#146362]" />
                <span>Provjereni poslodavci</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                {verifiedEmployersCount}
              </p>
            </div>

            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-xs font-medium leading-snug text-muted">
                <Users className="h-4 w-4 text-navy" />
                <span>Slobodni kandidati</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                {workers.length}
              </p>
            </div>

            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-xs font-medium leading-snug text-muted">
                <Clock className="h-4 w-4 text-terracotta" />
                <span>Prosječan odgovor</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                &lt; 24h
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Region Discovery Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              Istraži po regijama
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
              Odaberi dio Jadrana ili kontinent
            </h2>
          </div>
          <Link
            to="/poslovi"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-terracotta"
          >
            <span>Pogledaj sve regije</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoadingJobs ? (
          <RegionCardSkeletonGrid count={6} />
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-3">
            {REGIONS.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className="h-full"
              >
                <RegionCard region={item} jobCount={getRegionJobCount(item.slug)} />
              </motion.div>
            ))}
          </div>
        )}

        {/* High-Contrast Navy Anchor Bar */}
        <Link
          to="/objavi-oglas"
          className="group mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl bg-[#0F2A3D] px-5 py-3.5 text-center text-sm font-medium text-white shadow-card transition-colors hover:bg-[#163952] sm:mt-7 sm:text-base"
        >
          <span className="text-white/90">Tražite radnike za sezonu {BRAND.seasonYear}?</span>
          <span className="hidden text-[#D95D39] sm:inline" aria-hidden="true">
            •
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[#F6B7A4]">
            <span>Objavi oglas besplatno</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>

      {/* Istaknuti i hitni oglasi */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Direktne ponude poslodavaca
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
                Istaknuti i hitni oglasi
              </h2>
            </div>
            <Link
              to="/poslovi"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DFD8CE] bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-card transition-colors hover:border-navy/35 hover:bg-[#F3EFE8]"
            >
              <span>Pogledaj sve oglase ({jobs.length})</span>
              <ArrowRight className="h-4 w-4 text-terracotta" />
            </Link>
          </div>

          {isLoadingJobs ? (
            <JobCardSkeletonGrid
              count={6}
              className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            />
          ) : (
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className="h-full"
                >
                  <JobCard job={job} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Kako funkcioniše Sezonac — Dual Showcase Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
              Jednostavno i transparentno
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
              Kako funkcioniše {BRAND.name}
            </h2>
          </div>

          {/* Animated layoutId segmented toggle */}
          <div
            role="tablist"
            aria-label="Odaberi ulogu"
            className="inline-flex rounded-xl border border-[#DFD8CE] bg-[#EAE3D9] p-1"
          >
            {(
              [
                { id: 'radnici', label: 'Za radnike' },
                { id: 'poslodavci', label: 'Za poslodavce' },
              ] as const
            ).map((tab) => {
              const active = howTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHowTab(tab.id)}
                  className={`relative min-h-[44px] rounded-lg px-5 py-2 text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-navy hover:text-terracotta'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="how-it-works-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-navy"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={howTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {(howTab === 'radnici' ? WORKER_STEPS : EMPLOYER_STEPS).map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta-tint font-display text-sm font-extrabold text-terracotta tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Baza radnika Preview */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#146362]">
                Baza radnika — BiH, Srbija, Sjeverna Makedonija
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
                Kandidati spremni za sezonu {BRAND.seasonYear}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted">
                Poslodavci mogu direktno kontaktirati slobodne radnike, a radnici mogu ostaviti
                svoju brzu karticu za 60 sekundi bez lozinke i PDF biografije.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/kreiraj-profil"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-[#EAE3D9]"
              >
                <UserCheck className="h-4 w-4 text-teal" />
                <span>Kreiraj profil</span>
              </Link>
              <Link
                to="/radnici"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <span>Baza radnika ({workers.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {previewWorkers.map((worker) => (
              <WorkerCard
                key={worker.id}
                worker={worker}
                onContact={setSelectedWorker}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Vodič za radne dozvole teaser */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              Provjerene informacije bez nagađanja
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
              Vodič za radne dozvole i papire
            </h2>
          </div>
          <Link
            to="/vodic"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-terracotta"
          >
            <span>Otvori kompletan vodič i FAQ</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COUNTRY_GUIDES.map((guide) => (
            <Link
              key={guide.code}
              to={`/vodic?zemlja=${guide.code}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-card-hover"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
                    <FileCheck2 className="h-3.5 w-3.5" />
                    {guide.shortLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-terracotta" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy group-hover:text-terracotta transition-colors">
                  {guide.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{guide.summary}</p>
              </div>
              <p className="mt-4 border-t border-[#EAE3D9] pt-3 text-xs font-semibold text-navy tabular-nums">
                Trajanje: {guide.avgTimeline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Employer Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-navy px-6 py-9 text-white shadow-card sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-11">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-terracotta-tint">
              Promo objava za sezonu {BRAND.seasonYear} — 0 €
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Tražite pouzdane radnike za sezonu {BRAND.seasonYear}?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Objavite oglas besplatno tokom promo perioda i primajte prijave direktno na vaš
              WhatsApp, Viber ili telefon — bez agencijskih provizija po zaposlenom radniku.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              to="/objavi-oglas"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              <span>Objavi oglas besplatno</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/radnici"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Pregledaj bazu radnika
            </Link>
          </div>
        </div>
      </section>

      <ContactRevealModal worker={selectedWorker} onClose={() => setSelectedWorker(null)} />
      <EmployerNudge />
    </div>
  );
};
