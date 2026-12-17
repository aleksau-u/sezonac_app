import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  Flame,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
  Users,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { useAppData } from '../context/AppDataContext';
import { REGION_MAP } from '../data/regions';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import {
  formatRelativeDate,
  formatSalaryRange,
  getCountryBadge,
  getReportReasonLabel,
} from '../services/dataService';

type AdminTab = 'oglasi' | 'prijave' | 'radnici';
type JobFilterTab = 'sve' | 'pending' | 'active';

export const AdminPage: React.FC = () => {
  useDocumentTitle('Admin moderacija');
  const {
    allJobs,
    allWorkers,
    reports,
    updateJob,
    deleteJob,
    updateWorker,
    deleteWorker,
    dismissReport,
    resolveReportAndDeleteJob,
  } = useAppData();
  const { showToast } = useToast();

  // DEMO ONLY: Lokalna provjera PIN-a za demo pregled.
  // Prije produkcije obavezno zamijeniti sa Supabase Auth i provjerom uloge u RLS politikama.
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(BRAND.storageKeys.adminSession) === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('oglasi');
  const [jobSubFilter, setJobSubFilter] = useState<JobFilterTab>('sve');

  const pendingJobsCount = useMemo(
    () => allJobs.filter((j) => (j.status ?? 'active') === 'pending').length,
    [allJobs]
  );
  const activeJobsCount = useMemo(
    () => allJobs.filter((j) => (j.status ?? 'active') === 'active').length,
    [allJobs]
  );
  const openReportsCount = useMemo(
    () => reports.filter((r) => r.status === 'open').length,
    [reports]
  );

  const visibleJobs = useMemo(() => {
    return allJobs.filter((j) => {
      const st = j.status ?? 'active';
      if (jobSubFilter === 'pending') return st === 'pending';
      if (jobSubFilter === 'active') return st === 'active';
      return true;
    });
  }, [allJobs, jobSubFilter]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === BRAND.adminDemoPin) {
      setPinError('');
      setUnlocked(true);
      try {
        window.sessionStorage.setItem(BRAND.storageKeys.adminSession, '1');
      } catch {
        // ignore
      }
      showToast({
        title: 'Admin panel otključan',
        description: 'Demo moderacija oglasa, prijava i profila je aktivna.',
        variant: 'success',
      });
    } else {
      setPinError('Pogrešan PIN. Za demo koristite šifru 2027.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPinInput('');
    try {
      window.sessionStorage.removeItem(BRAND.storageKeys.adminSession);
    } catch {
      // ignore
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-navy">
            Admin moderacija
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Zaštićeni pregled za odobravanje novih oglasa, provjeru prijava korisnika i uređivanje
            baze radnika.
          </p>

          <div className="mt-4 rounded-xl border border-[#BDDEDD] bg-[#E4F2F1] p-3 text-xs text-[#146362]">
            <strong>Demo pristup:</strong> Unesite PIN{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-bold text-navy tabular-nums">
              {BRAND.adminDemoPin}
            </code>{' '}
            (lokalna demo zaštita; u produkciji ide Supabase Auth).
          </div>

          <form onSubmit={handleUnlock} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Pristupni PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Unesite 4-cifreni PIN..."
                className="mt-1.5 h-12 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3.5 text-sm font-semibold tracking-widest text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
              />
              {pinError && (
                <p className="mt-1.5 text-xs font-medium text-terracotta">{pinError}</p>
              )}
            </div>

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
            >
              <Unlock className="h-4 w-4" />
              <span>Otključaj panel</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Moderacija platforme • {BRAND.domain}
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
            Admin kontrolni panel
          </h1>
        </div>

        <button
          type="button"
          onClick={handleLock}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-[#DFD8CE] bg-white px-4 py-2 text-xs font-semibold text-navy shadow-card transition-colors hover:bg-[#EAE3D9] sm:self-auto"
        >
          <Lock className="h-3.5 w-3.5 text-muted" />
          <span>Zaključaj sesiju</span>
        </button>
      </div>

      {/* Summary Stat Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Clock className="h-4 w-4 text-terracotta" />
            Na čekanju
          </span>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
            {pendingJobsCount}
          </p>
        </div>

        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <CheckCircle2 className="h-4 w-4 text-[#146362]" />
            Aktivni oglasi
          </span>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
            {activeJobsCount}
          </p>
        </div>

        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Flag className="h-4 w-4 text-terracotta" />
            Prijavljeni oglasi
          </span>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
            {openReportsCount}
          </p>
        </div>

        <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Users className="h-4 w-4 text-navy" />
            Profili radnika
          </span>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
            {allWorkers.length}
          </p>
        </div>
      </div>

      {/* Tabs with Framer Motion layoutId */}
      <div className="mt-7 -mx-1 overflow-x-auto px-1 pb-1">
        <div
          role="tablist"
          aria-label="Sekcije administracije"
          className="inline-flex min-w-full gap-1.5 rounded-2xl border border-[#DFD8CE] bg-[#EAE3D9] p-1.5 sm:min-w-0"
        >
          {(
            [
              {
                id: 'oglasi',
                label: `Oglasi (${allJobs.length})`,
              },
              {
                id: 'prijave',
                label: `Prijave (${openReportsCount})`,
              },
              {
                id: 'radnici',
                label: `Profili radnika (${allWorkers.length})`,
              },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold tabular-nums transition-colors sm:flex-initial sm:px-5 sm:text-sm ${
                  active ? 'text-white' : 'text-navy hover:text-terracotta'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="admin-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-navy shadow-card"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'oglasi' && (
          <motion.div
            key="tab-oglasi"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-6 space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'sve', label: `Svi oglasi (${allJobs.length})` },
                  { id: 'pending', label: `Na čekanju (${pendingJobsCount})` },
                  { id: 'active', label: `Aktivni (${activeJobsCount})` },
                ] as const
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setJobSubFilter(sub.id)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                    jobSubFilter === sub.id
                      ? 'border-navy bg-navy text-white'
                      : 'border-[#DFD8CE] bg-white text-navy hover:bg-[#EAE3D9]'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {visibleJobs.map((job) => {
                const status = job.status ?? 'active';
                const isPending = status === 'pending';
                return (
                  <div
                    key={job.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card sm:p-5 lg:flex-row lg:items-center"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isPending
                              ? 'bg-terracotta-tint text-terracotta'
                              : 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                          }`}
                        >
                          {isPending ? 'Na čekanju' : 'Aktivan'}
                        </span>
                        {job.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-2.5 py-0.5 text-xs font-semibold text-[#146362]">
                            <CheckCircle2 className="h-3 w-3" />
                            Provjeren
                          </span>
                        )}
                        {job.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-white">
                            <Sparkles className="h-3 w-3" />
                            Istaknuto
                          </span>
                        )}
                        {job.urgent && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-0.5 text-xs font-semibold text-white">
                            <Flame className="h-3 w-3" />
                            Hitno
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-navy sm:text-lg">
                          {job.title}
                        </h3>
                        <Link
                          to={`/poslovi/${job.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                        >
                          <span>Otvori</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>

                      <p className="text-xs text-muted tabular-nums">
                        <strong className="text-navy">{job.employerName}</strong> • {job.city} (
                        {REGION_MAP[job.region]?.shortName ?? job.region}) •{' '}
                        {formatSalaryRange(job.salaryMin, job.salaryMax)} •{' '}
                        {formatRelativeDate(job.postedAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isPending && (
                        <button
                          type="button"
                          onClick={async () => {
                            await updateJob(job.id, { status: 'active' });
                            showToast({
                              title: 'Oglas odobren',
                              description: `${job.employerName} je sada javno vidljiv u pretrazi.`,
                              variant: 'success',
                            });
                          }}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Odobri
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={async () => {
                          await updateJob(job.id, { verified: !job.verified });
                          showToast({
                            title: job.verified
                              ? 'Uklonjena oznaka provjerenog'
                              : 'Poslodavac označen kao provjeren',
                            variant: 'info',
                          });
                        }}
                        className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          job.verified
                            ? 'border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                            : 'border-[#DFD8CE] bg-[#F3EFE8] text-navy hover:bg-[#EAE3D9]'
                        }`}
                      >
                        {job.verified ? 'Provjeren ✓' : 'Označi provjeren'}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await updateJob(job.id, {
                            featured: !job.featured,
                            urgent: !job.featured ? job.urgent : false,
                          });
                          showToast({
                            title: job.featured
                              ? 'Uklonjeno isticanje'
                              : 'Oglas je istaknut',
                            variant: 'info',
                          });
                        }}
                        className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          job.featured
                            ? 'border-navy bg-navy text-white'
                            : 'border-[#DFD8CE] bg-[#F3EFE8] text-navy hover:bg-[#EAE3D9]'
                        }`}
                      >
                        {job.featured ? 'Istaknuto ✓' : 'Istakni'}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await updateJob(job.id, { urgent: !job.urgent });
                          showToast({
                            title: job.urgent ? 'Uklonjeno Hitno' : 'Označeno kao Hitno',
                            variant: 'info',
                          });
                        }}
                        className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          job.urgent
                            ? 'border-terracotta bg-terracotta-tint text-terracotta'
                            : 'border-[#DFD8CE] bg-[#F3EFE8] text-navy hover:bg-[#EAE3D9]'
                        }`}
                      >
                        {job.urgent ? 'Hitno ✓' : 'Hitno'}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await deleteJob(job.id);
                          showToast({
                            title: 'Oglas obrisan',
                            description: job.title,
                            variant: 'warning',
                          });
                        }}
                        aria-label={`Obriši oglas ${job.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-terracotta/30 bg-terracotta-tint px-3 py-2 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Obriši</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'prijave' && (
          <motion.div
            key="tab-prijave"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-6 space-y-3"
          >
            {reports.length === 0 ? (
              <div className="rounded-2xl border border-[#DFD8CE] bg-white p-10 text-center shadow-card">
                <p className="font-display text-lg font-bold text-navy">
                  Trenutno nema prijava oglasa
                </p>
                <p className="mt-1 text-sm text-muted">
                  Sve prijave koje korisnici pošalju putem dugmeta “Prijavi oglas” pojaviće se ovdje.
                </p>
              </div>
            ) : (
              reports.map((report) => {
                const isOpen = report.status === 'open';
                return (
                  <div
                    key={report.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card sm:p-5 lg:flex-row lg:items-center"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isOpen
                              ? 'bg-terracotta-tint text-terracotta'
                              : 'bg-[#EAE3D9] text-muted'
                          }`}
                        >
                          <ShieldAlert className="h-3 w-3" />
                          {isOpen
                            ? 'Otvorena prijava'
                            : report.status === 'resolved'
                            ? 'Oglas uklonjen'
                            : 'Odbačena prijava'}
                        </span>
                        <span className="rounded-full border border-[#DFD8CE] bg-[#F3EFE8] px-2.5 py-0.5 text-xs font-semibold text-navy">
                          {getReportReasonLabel(report.reason)}
                        </span>
                        <span className="text-xs text-muted tabular-nums">
                          {new Date(report.createdAt).toLocaleString('hr-HR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-navy">
                          {report.jobTitle}
                        </h3>
                        <Link
                          to={`/poslovi/${report.jobId}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                        >
                          <span>Pogledaj oglas</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>

                      <p className="text-xs font-medium text-muted">
                        Poslodavac: <strong className="text-navy">{report.employerName}</strong>
                      </p>

                      {report.comment && (
                        <p className="rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] p-3 text-xs leading-relaxed text-navy">
                          “{report.comment}”
                        </p>
                      )}
                    </div>

                    {isOpen && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await dismissReport(report.id);
                            showToast({
                              title: 'Prijava odbačena',
                              variant: 'info',
                            });
                          }}
                          className="min-h-[42px] rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-2 text-xs font-semibold text-navy hover:bg-[#EAE3D9]"
                        >
                          Odbaci prijavu
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await resolveReportAndDeleteJob(report.id, report.jobId);
                            showToast({
                              title: 'Oglas uklonjen sa platforme',
                              description: 'Prijava je označena kao riješena.',
                              variant: 'warning',
                            });
                          }}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-terracotta px-4 py-2 text-xs font-semibold text-white hover:bg-terracotta-hover"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Ukloni oglas</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </motion.div>
        )}

        {activeTab === 'radnici' && (
          <motion.div
            key="tab-radnici"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-6 space-y-3"
          >
            {allWorkers.map((worker) => {
              const status = worker.status ?? 'active';
              const isHidden = status === 'hidden';
              const isPending = status === 'pending';
              return (
                <div
                  key={worker.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DFD8CE] bg-white p-4 shadow-card sm:p-5 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isHidden
                            ? 'bg-[#EAE3D9] text-muted'
                            : isPending
                            ? 'bg-terracotta-tint text-terracotta'
                            : 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                        }`}
                      >
                        {isHidden ? 'Sakriven' : isPending ? 'Na čekanju' : 'Vidljiv u bazi'}
                      </span>
                      <span className="text-xs font-semibold text-muted">
                        {worker.city}, {getCountryBadge(worker.country)}
                      </span>
                      <span className="text-xs text-muted tabular-nums">
                        min. {worker.minNetSalary} €
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-navy">
                      {worker.name} ({worker.age} god.) —{' '}
                      <span className="font-medium text-muted">
                        {worker.desiredPositions.join(', ')}
                      </span>
                    </h3>
                    <p className="line-clamp-2 text-xs text-muted">{worker.bio}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isPending && (
                      <button
                        type="button"
                        onClick={async () => {
                          await updateWorker(worker.id, { status: 'active' });
                          showToast({
                            title: 'Profil odobren',
                            variant: 'success',
                          });
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal px-3.5 py-2 text-xs font-semibold text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Odobri
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={async () => {
                        await updateWorker(worker.id, {
                          status: isHidden ? 'active' : 'hidden',
                        });
                        showToast({
                          title: isHidden
                            ? 'Profil vraćen u Bazu radnika'
                            : 'Profil privremeno sakriven',
                          variant: 'info',
                        });
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-3.5 py-2 text-xs font-semibold text-navy hover:bg-[#EAE3D9]"
                    >
                      {isHidden ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Prikaži</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Sakrij</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        await deleteWorker(worker.id);
                        showToast({
                          title: 'Profil uklonjen',
                          variant: 'warning',
                        });
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-terracotta/30 bg-terracotta-tint px-3.5 py-2 text-xs font-semibold text-terracotta hover:bg-terracotta hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Obriši</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
