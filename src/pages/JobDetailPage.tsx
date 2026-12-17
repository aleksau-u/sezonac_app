import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BedDouble,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Flag,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Share2,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wallet,
} from 'lucide-react';
import { ApplyMessageModal, type ApplyChannel } from '../components/ApplyMessageModal';
import { JobCard } from '../components/JobCard';
import { ReportJobModal } from '../components/ReportJobModal';
import { useAppData } from '../context/AppDataContext';
import { REGION_MAP } from '../data/regions';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useToast } from '../hooks/useToast';
import {
  buildTelUrl,
  formatRelativeDate,
  formatSalaryRange,
  getAccommodationLabel,
  getCountryBadge,
  getPermitLabel,
  getRegistrationLabel,
} from '../services/dataService';

export const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { jobs, getJobById, isLoadingJobs } = useAppData();
  const { isSaved, toggleSaved } = useSavedJobs();
  const { showToast } = useToast();
  const [reportOpen, setReportOpen] = useState(false);
  const [applyChannel, setApplyChannel] = useState<ApplyChannel | null>(null);

  const job = id ? getJobById(id) : undefined;
  useDocumentTitle(job ? `${job.position} — ${job.city}` : 'Oglas nije pronađen');

  const relatedJobs = useMemo(() => {
    if (!job) return [];
    const others = jobs.filter((item) => item.id !== job.id);
    const sameRegion = others.filter((item) => item.region === job.region);
    const fallback = others.filter((item) => item.region !== job.region);
    return [...sameRegion, ...fallback].slice(0, 3);
  }, [jobs, job]);

  if (!job && isLoadingJobs) {
    return (
      <div
        aria-busy="true"
        aria-label="Učitavanje detalja oglasa"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="h-4 w-56 rounded skeleton-shimmer" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-2xl border border-[#E3DDD3] bg-white p-6 shadow-card space-y-4">
              <div className="h-7 w-2/3 rounded-md skeleton-shimmer" />
              <div className="h-4 w-1/2 rounded skeleton-shimmer" />
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="h-16 rounded-xl skeleton-shimmer" />
                <div className="h-16 rounded-xl skeleton-shimmer" />
                <div className="h-16 rounded-xl skeleton-shimmer" />
              </div>
            </div>
            <div className="h-48 rounded-2xl border border-[#E3DDD3] bg-white p-6 shadow-card skeleton-shimmer" />
          </div>
          <div className="lg:col-span-4">
            <div className="h-72 rounded-2xl border border-[#E3DDD3] bg-white p-6 shadow-card skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-navy sm:text-3xl">
          Oglas nije pronađen
        </h1>
        <p className="mt-3 text-sm text-muted">
          Ovaj oglas je možda istekao ili je uklonjen. Pogledajte ostale aktivne poslove za sezonu.
        </p>
        <Link
          to="/poslovi"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Nazad na sve poslove</span>
        </Link>
      </div>
    );
  }

  const saved = isSaved(job.id);
  const regionName = REGION_MAP[job.region]?.name ?? job.region;
  const regionShort = REGION_MAP[job.region]?.shortName ?? job.region;

  const handleToggleSave = () => {
    const nowSaved = toggleSaved(job.id);
    showToast({
      title: nowSaved ? 'Oglas sačuvan' : 'Uklonjeno iz sačuvanih',
      description: nowSaved
        ? `${job.position} (${job.city}) je sačuvan na vašoj listi.`
        : 'Oglas je uklonjen iz sačuvanih.',
      variant: nowSaved ? 'success' : 'info',
    });
  };

  const handleShareJob = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${job.position} — ${job.city} | Sezonac`;
    const shareText = `${job.title} (${formatSalaryRange(job.salaryMin, job.salaryMax)} neto) • ${job.employerName}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        showToast({
          title: 'Oglas podijeljen',
          variant: 'success',
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast({
        title: 'Link oglasa kopiran',
        description: 'Možete ga odmah poslati prijatelju ili kolegi.',
        variant: 'success',
      });
    } catch {
      showToast({
        title: 'Link nije kopiran',
        description: 'Kopirajte adresu direktno iz trake preglednika.',
        variant: 'warning',
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Putanja stranice"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
      >
        <Link to="/" className="hover:text-navy">
          Početna
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/poslovi" className="hover:text-navy">
          Poslovi
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/poslovi?regija=${job.region}`} className="hover:text-navy">
          {regionShort}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-navy">{job.position}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left column: full transparent job breakdown */}
        <div className="space-y-6 lg:col-span-8">
          {job.status === 'pending' && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-terracotta/35 bg-terracotta-tint p-4 text-xs leading-relaxed text-navy">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
              <span>
                <strong>Oglas čeka potvrdu moderatora:</strong> Vidljiv je putem direktnog linka dok
                administrator ne potvrdi podatke u{' '}
                <Link to="/admin" className="font-semibold text-terracotta underline">
                  /admin
                </Link>{' '}
                panelu.
              </span>
            </div>
          )}

          {/* Top summary header */}
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              {job.urgent && (
                <span className="inline-flex items-center gap-1 rounded-full bg-terracotta-tint px-3 py-1 text-xs font-semibold text-terracotta">
                  <Flame className="h-3.5 w-3.5" />
                  Hitno tražimo
                </span>
              )}
              {job.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" />
                  Istaknuti oglas
                </span>
              )}
              {job.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Provjeren poslodavac
                </span>
              )}
              <span className="ml-auto text-xs font-medium text-muted tabular-nums">
                Objavljeno: {formatRelativeDate(job.postedAt)}
              </span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
              {job.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <span className="font-semibold text-navy">{job.employerName}</span>
              <span>{job.employerType}</span>
              <span className="inline-flex items-center gap-1 text-navy">
                <MapPin className="h-4 w-4 text-terracotta" />
                {job.city} ({regionName})
              </span>
              {job.employerOib && (
                <span className="text-xs tabular-nums">OIB: {job.employerOib}</span>
              )}
            </div>

            {/* Target countries + mobile share/report */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-4 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-muted">Mogu se prijaviti kandidati iz:</span>
                {job.targetCountries.map((code) => (
                  <span
                    key={code}
                    className="rounded-lg border border-sand bg-limestone px-2.5 py-1 font-semibold text-navy"
                  >
                    {getCountryBadge(code)}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={handleShareJob}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DFD8CE] bg-[#F3EFE8] px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-[#EAE3D9] lg:hidden"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Podijeli oglas</span>
              </button>
            </div>
          </div>

          {/* 4 Transparent Detail Blocks */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* 1. Finansije */}
            <section className="rounded-2xl border border-sand bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta-tint text-terracotta">
                  <Wallet className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-navy">Finansije i prijava</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Neto plata mjesečno
                  </dt>
                  <dd className="mt-0.5 font-display text-2xl font-extrabold text-navy tabular-nums">
                    {formatSalaryRange(job.salaryMin, job.salaryMax)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Status prijave
                  </dt>
                  <dd className="mt-0.5 font-medium text-navy">
                    {getRegistrationLabel(job.registrationType)} —{' '}
                    <span className="text-muted">{job.registrationNote}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Bakšiš i stimulacije
                  </dt>
                  <dd className="mt-0.5 text-muted">{job.tipsInfo}</dd>
                </div>
              </dl>
            </section>

            {/* 2. Radno vrijeme */}
            <section className="rounded-2xl border border-sand bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-limestone-inset text-navy">
                  <Clock className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-navy">Radno vrijeme</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Dnevna satnica
                  </dt>
                  <dd className="mt-0.5 font-display text-xl font-bold text-navy tabular-nums">
                    {job.dailyHours} sati dnevno
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Slobodan dan
                  </dt>
                  <dd className="mt-0.5 font-medium text-navy">
                    {job.weeklyDayOff
                      ? 'Da — 1 slobodan dan svake sedmice'
                      : 'Po dogovoru / fleksibilni raspored'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Raspored smjena
                  </dt>
                  <dd className="mt-0.5 text-muted">{job.hoursNote}</dd>
                </div>
              </dl>
            </section>

            {/* 3. Smještaj i hrana */}
            <section className="rounded-2xl border border-sand bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4F2F1] text-[#146362]">
                  <BedDouble className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-navy">Smještaj i hrana</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Cijena smještaja
                  </dt>
                  <dd className="mt-0.5 font-semibold text-navy">
                    {getAccommodationLabel(job.accommodationType, job.accommodationDeduction)}
                  </dd>
                </div>
                {job.accommodationType !== 'none' && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Osoba u sobi
                        </dt>
                        <dd className="mt-0.5 font-medium text-navy tabular-nums">
                          {job.personsPerRoom} {job.personsPerRoom === 1 ? 'osoba' : 'osobe'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Klima i Wi-Fi
                        </dt>
                        <dd className="mt-0.5 font-medium text-navy">
                          {job.hasAcAndWifi ? 'Obezbijeđeno' : 'Nije navedeno'}
                        </dd>
                      </div>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Udaljenost od posla
                      </dt>
                      <dd className="mt-0.5 text-navy">{job.distanceToWork}</dd>
                    </div>
                  </>
                )}
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Detalji smještaja
                  </dt>
                  <dd className="mt-0.5 text-muted">{job.accommodationNote}</dd>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-limestone p-3">
                  <Utensils className="h-4 w-4 shrink-0 text-terracotta" />
                  <span className="text-xs font-semibold text-navy tabular-nums">
                    {job.mealsIncluded
                      ? `Hrana uključena: ${job.mealsPerDay} topla obroka dnevno`
                      : 'Obroci nisu uključeni u ponudu'}
                  </span>
                </div>
              </dl>
            </section>

            {/* 4. Papiri, prevoz i ugovor */}
            <section className="rounded-2xl border border-sand bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4F2F1] text-[#146362]">
                  <FileCheck2 className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-navy">
                  Papiri, prevoz i ugovor
                </h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Radna dozvola
                  </dt>
                  <dd className="mt-0.5 font-semibold text-navy">
                    {getPermitLabel(job.permitStatus)}
                  </dd>
                  <dd className="mt-0.5 text-xs text-muted">{job.visaMedicalNote}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Putni trošak dolaska
                  </dt>
                  <dd className="mt-0.5 flex items-start gap-1.5 text-muted">
                    <Plane className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
                    <span>{job.travelCostNote}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Okvirni period ugovora
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-navy tabular-nums">
                    <Calendar className="h-4 w-4 shrink-0 text-terracotta" />
                    <span>{job.contractPeriod}</span>
                  </dd>
                  <dd className="mt-1 text-xs text-teal font-medium">
                    {job.extensionPossible
                      ? 'Mogućnost produženja ugovora ili zimskog rada'
                      : 'Fiksni sezonski ugovor'}
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          {/* Description & Requirements */}
          <section className="rounded-2xl border border-sand bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-navy">Opis posla i očekivanja</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {job.description}
            </p>

            <h3 className="mt-6 font-display text-base font-bold text-navy">
              Šta očekujemo od kandidata
            </h3>
            <ul className="mt-3 space-y-2.5">
              {job.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#BDDEDD] bg-[#E4F2F1] p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5 text-xs text-navy">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#146362]" />
                <span>
                  Provjerite detalje za radnu dozvolu prije polaska u našem vodiču za BiH, Srbiju i
                  Sjevernu Makedoniju.
                </span>
              </div>
              <Link
                to="/vodic"
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-card transition-colors hover:bg-limestone"
              >
                Otvori vodič za papire
              </Link>
            </div>

            <div className="mt-5 flex items-center justify-end border-t border-[#EAE3D9] pt-4 lg:hidden">
              <button
                type="button"
                onClick={() => setReportOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-terracotta-tint hover:text-terracotta"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Prijavi oglas</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right sticky action card (desktop) */}
        <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-card">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Direktna prijava bez naloga
            </span>
            <p className="mt-1 font-display text-2xl font-extrabold text-navy tabular-nums">
              {formatSalaryRange(job.salaryMin, job.salaryMax)}
            </p>
            <p className="mt-1 text-xs font-medium text-teal">{job.responseTime}</p>

            <div className="mt-4 rounded-xl border border-sand bg-limestone p-3.5 text-xs">
              <p className="font-semibold text-navy">Kontakt osoba: {job.contactPerson}</p>
              <p className="mt-0.5 text-muted tabular-nums">{job.phone}</p>
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#146362]">
                <Sparkles className="h-3.5 w-3.5 text-[#1E7F7E]" />
                <span>3 brza šablona poruke spremna za slanje</span>
              </p>

              <button
                type="button"
                onClick={() => setApplyChannel('whatsapp')}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Prijavi se putem WhatsApp-a</span>
              </button>

              <button
                type="button"
                onClick={() => setApplyChannel('viber')}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Javi se na Viber</span>
              </button>

              <a
                href={buildTelUrl(job.phone)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-sand bg-limestone px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
              >
                <Phone className="h-4 w-4" />
                <span>Pozovi direktno</span>
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-sand pt-4">
              <button
                type="button"
                onClick={handleToggleSave}
                className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-terracotta bg-terracotta-tint text-terracotta'
                    : 'border-sand bg-limestone text-navy hover:bg-limestone-inset'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Sačuvano' : 'Sačuvaj'}</span>
              </button>

              <button
                type="button"
                onClick={handleShareJob}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sand bg-limestone px-3 py-2 text-xs font-semibold text-navy transition-colors hover:bg-limestone-inset"
              >
                <Share2 className="h-4 w-4" />
                <span>Podijeli oglas</span>
              </button>
            </div>
          </div>

          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-white hover:text-terracotta"
            >
              <Flag className="h-3.5 w-3.5" />
              <span>Prijavi oglas</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Similar Jobs */}
      {relatedJobs.length > 0 && (
        <section className="mt-14 border-t border-sand pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-navy">Slični oglasi u blizini</h2>
            <Link
              to={`/poslovi?regija=${job.region}`}
              className="text-sm font-semibold text-terracotta hover:underline"
            >
              Svi oglasi u regiji
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedJobs.map((item) => (
              <JobCard key={item.id} job={item} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile sticky bottom CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2.5">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
              Neto plata
            </span>
            <span className="block truncate font-display text-base font-extrabold text-navy tabular-nums">
              {formatSalaryRange(job.salaryMin, job.salaryMax)}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={saved ? 'Ukloni iz sačuvanih' : 'Sačuvaj oglas'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                saved
                  ? 'border-terracotta bg-terracotta-tint text-terracotta'
                  : 'border-sand bg-limestone text-navy'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setApplyChannel('viber')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-navy px-3.5 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Viber</span>
            </button>
            <button
              type="button"
              onClick={() => setApplyChannel('whatsapp')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-terracotta px-4 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
      <ApplyMessageModal
        job={applyChannel ? job : null}
        initialChannel={applyChannel ?? 'whatsapp'}
        onClose={() => setApplyChannel(null)}
      />
      <ReportJobModal
        job={reportOpen ? job : null}
        onClose={() => setReportOpen(false)}
      />
    </div>
  );
};
