import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  MessageCircle,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { ContactRevealModal } from '../components/ContactRevealModal';
import { RoleSwitcher } from '../components/RoleSwitcher';
import { WorkerCard } from '../components/WorkerCard';
import { BRAND } from '../config/brand';
import { useAppData } from '../context/AppDataContext';
import type { WorkerProfile } from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const EMPLOYER_BENEFITS = [
  {
    icon: MessageCircle,
    title: 'Direktan WhatsApp/Viber kontakt',
    description:
      'Kandidati vam se javljaju direktno na vaš broj, bez posrednika, posredničkih naknada i sporih inbox poruka.',
    tint: 'bg-[#E4F2F1] text-[#146362]',
  },
  {
    icon: Zap,
    title: 'Brza objava bez komplikacija',
    description:
      'Popunite jasan obrazac u 4 koraka za svega 2 minute — bez kreiranja lozinke ili komplikovanih paketa.',
    tint: 'bg-terracotta-tint text-terracotta',
  },
  {
    icon: BadgeCheck,
    title: 'Provjeren poslodavac značka',
    description:
      'Transparentna neto plata, detalji smještaja i status radne dozvole izdvajaju vaš oglas i privlače ozbiljne radnike.',
    tint: 'bg-[#E4F2F1] text-[#146362]',
  },
];

const EMPLOYER_STEPS = [
  {
    step: '01',
    title: 'Objavite oglas s jasnim uslovima',
    description:
      'Unesite raspon neto plate, detalje o smještaju i obrocima te status radne dozvole kako biste odmah privukli odgovarajuće ljude.',
  },
  {
    step: '02',
    title: 'Primajte prijave ili kontaktirajte kandidate',
    description:
      'Radnici vam šalju spremne WhatsApp/Viber poruke, a u svakom trenutku možete i sami pretražiti Bazu radnika po iskustvu i jezicima.',
  },
  {
    step: '03',
    title: 'Složite tim na vrijeme prije špice',
    description:
      'Dogovorite detalje direktno i pokrenite radne dozvole na vrijeme kako bi vaš objekt spremno dočekao goste.',
  },
];

export const EmployersPage: React.FC = () => {
  useDocumentTitle('Za poslodavce — Pronađite sezonske radnike');
  const { workers } = useAppData();
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);

  const previewWorkers = useMemo(() => {
    const bih = workers.find((w) => w.country === 'bih');
    const srb = workers.find((w) => w.country === 'srb');
    const mk = workers.find((w) => w.country === 'mk');
    const picks = [bih, srb, mk].filter((w): w is WorkerProfile => Boolean(w));
    return picks.length === 3 ? picks : workers.slice(0, 3);
  }, [workers]);

  return (
    <div className="bg-[#F6F3EE]">
      {/* Bright White Hero with Fluid Aurora Glow */}
      <section className="relative z-20 overflow-x-clip bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="aurora-blob-terracotta absolute -right-24 top-2 h-[260px] w-[260px] rounded-full bg-[#D95D39]/[0.13] blur-[95px] sm:-right-12 sm:-top-10 sm:h-[420px] sm:w-[420px] sm:blur-[125px]" />
          <div className="aurora-blob-teal absolute -left-24 bottom-8 h-[270px] w-[270px] rounded-full bg-[#2AA8A6]/[0.13] blur-[95px] sm:-left-16 sm:bottom-4 sm:h-[430px] sm:w-[430px] sm:blur-[125px]" />
          <div className="aurora-blob-sky absolute bottom-0 left-[58%] h-[200px] w-[300px] rounded-full bg-[#5BB5B4]/[0.10] blur-[90px] sm:h-[260px] sm:w-[460px] sm:blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-[#F6F3EE]/70 to-[#F6F3EE] sm:h-36" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 flex justify-center sm:mb-5">
              <RoleSwitcher active="employers" />
            </div>

            <h1 className="font-display text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F2A3D] text-balance sm:text-4xl lg:text-5xl">
              Pronađite <span className="text-[#1E7F7E]">provjerene radnike</span> za sezonu{' '}
              {BRAND.seasonYear}.
            </h1>

            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#475569] sm:text-base">
              Objavite oglas za 2 minute i primajte prijave radnika iz BiH, Srbije i Makedonije
              direktno na WhatsApp, Viber ili telefon.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/objavi-oglas"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-6 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-[#C14D2B]"
              >
                <span>Objavi oglas besplatno</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/radnici"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0F2A3D]/25 bg-white px-6 py-3 text-sm font-semibold text-[#0F2A3D] shadow-card transition-colors hover:border-[#0F2A3D] hover:bg-[#F6F3EE]"
              >
                <Users className="h-4 w-4 text-[#1E7F7E]" />
                <span>Pregledaj bazu radnika</span>
              </Link>
            </div>
          </div>

          {/* Compact 3-Stat Strip */}
          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-4">
            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-[11px] font-medium leading-snug text-muted sm:text-xs">
                <Users className="h-4 w-4 text-[#146362]" />
                <span>Slobodnih kandidata</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                {workers.length}
              </p>
            </div>

            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-[11px] font-medium leading-snug text-muted sm:text-xs">
                <Sparkles className="h-4 w-4 text-terracotta" />
                <span>Promo objava</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                0 €
              </p>
            </div>

            <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-[#DFD8CE] bg-white px-3 py-3.5 text-center shadow-card sm:px-4">
              <div className="flex flex-col items-center gap-1 text-[11px] font-medium leading-snug text-muted sm:text-xs">
                <Clock className="h-4 w-4 text-navy" />
                <span>Za objavu oglasa</span>
              </div>
              <p className="mt-auto pt-2 font-display text-2xl font-extrabold text-navy tabular-nums sm:text-3xl">
                2 min
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Benefit Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Zašto poslodavci biraju Sezonac
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
            Brže do pouzdanog tima za sezonu {BRAND.seasonYear}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EMPLOYER_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${benefit.tint}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3-Step Kako funkcioniše */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-teal">
            Jednostavan proces
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
            Kako funkcioniše za poslodavce
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EMPLOYER_STEPS.map((item) => (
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
        </div>
      </section>

      {/* Worker Profile Preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#146362]">
              Baza radnika — BiH, Srbija, Sjeverna Makedonija
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
              Kandidati koji već traže angažman
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-muted">
              Pregledajte iskustvo, jezike i status papira te kontaktirajte radnike direktno jednim
              klikom.
            </p>
          </div>
          <Link
            to="/radnici"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
          >
            <span>Pregledaj sve radnike ({workers.length})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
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
      </section>

      {/* Dark Navy Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0F2A3D] px-6 py-9 text-white shadow-card sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-11">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-terracotta-tint">
              Promo objava za sezonu {BRAND.seasonYear} — 0 €
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Spremni ste popuniti smjene za sezonu {BRAND.seasonYear}?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Objavite oglas besplatno i primajte prijave direktno na vaš WhatsApp, Viber ili
              telefon — bez agencijskih provizija.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              to="/objavi-oglas"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C14D2B]"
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
    </div>
  );
};
