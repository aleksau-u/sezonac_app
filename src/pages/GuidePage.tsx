import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  FileText,
  Info,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { DepartureChecklist } from '../components/DepartureChecklist';
import { COUNTRY_GUIDES, COUNTRY_GUIDE_MAP, GUIDE_FAQS } from '../data/guideData';
import type { CountryCode } from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { dataService } from '../services/dataService';

const COUNTRY_FLAGS: Record<CountryCode, string> = {
  bih: '🇧🇦',
  srb: '🇷🇸',
  mk: '🇲🇰',
};

export const GuidePage: React.FC = () => {
  useDocumentTitle('Vodič za radne dozvole');
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCountry = searchParams.get('zemlja') as CountryCode | null;
  const activeCountry: CountryCode =
    paramCountry && COUNTRY_GUIDE_MAP[paramCountry] ? paramCountry : 'bih';

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() =>
    dataService.getGuideChecklist()
  );
  const [openFaqId, setOpenFaqId] = useState<string>(GUIDE_FAQS[0].id);

  const guide = useMemo(() => COUNTRY_GUIDE_MAP[activeCountry], [activeCountry]);

  const handleSelectCountry = (code: CountryCode) => {
    setSearchParams({ zemlja: code }, { replace: true });
  };

  const toggleDoc = (key: string) => {
    setCheckedDocs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      dataService.setGuideChecklist(next);
      return next;
    });
  };

  const completedCount = guide.documents.filter(
    (_, idx) => checkedDocs[`${activeCountry}-doc-${idx}`]
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Adriatic-tinted Hero Band */}
      <section className="rounded-2xl border border-[#DFD8CE] bg-gradient-to-br from-[#E4F2F1] via-white to-[#FDF3EE] p-5 shadow-card sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
              <FileCheck2 className="h-3.5 w-3.5" />
              Sezona 2027 • Provjerena procedura
            </span>
            <h1 className="mt-2.5 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Vodič za radne dozvole
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Dokumenti, rokovi i savjeti za BiH, Srbiju i Makedoniju.
            </p>
          </div>

          {/* Compact summary pills */}
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD8CE] bg-white px-3 py-2 text-xs font-semibold text-navy shadow-card tabular-nums">
              <ListChecks className="h-4 w-4 text-terracotta" />
              {guide.steps.length} jasna koraka
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD8CE] bg-white px-3 py-2 text-xs font-semibold text-navy shadow-card tabular-nums">
              <Clock className="h-4 w-4 text-[#146362]" />
              15–35 radnih dana
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD8CE] bg-white px-3 py-2 text-xs font-semibold text-navy shadow-card">
              <FileText className="h-4 w-4 text-navy" />
              Pasoš + nekažnjavanje
            </span>
          </div>
        </div>

        {/* Sleek Segmented Country Tabs with Flag Emojis */}
        <div className="mt-5 -mx-1 overflow-x-auto px-1 pb-1">
          <div
            role="tablist"
            aria-label="Odaberite državu"
            className="inline-flex min-w-full gap-1.5 rounded-2xl border border-[#DFD8CE] bg-[#EAE3D9] p-1.5 sm:min-w-0"
          >
            {COUNTRY_GUIDES.map((item) => {
              const active = item.code === activeCountry;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCountry(item.code)}
                  className={`relative inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:px-5 sm:text-sm ${
                    active ? 'text-white' : 'text-navy hover:text-terracotta'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="guide-country-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-navy shadow-card"
                    />
                  )}
                  <span className="relative z-10 text-base leading-none" aria-hidden="true">
                    {COUNTRY_FLAGS[item.code]}
                  </span>
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={guide.code}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-7 space-y-7"
        >
          {/* Styled Callout Banner for Estimated Processing Time */}
          <div className="rounded-2xl border border-teal-border bg-white p-5 shadow-card sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl leading-none" aria-hidden="true">
                  {COUNTRY_FLAGS[guide.code]}
                </span>
                <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                  Procedura za državljane: {guide.name}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-terracotta/25 bg-terracotta-tint px-3.5 py-1.5 text-xs font-bold text-terracotta tabular-nums sm:self-auto">
                <Clock className="h-3.5 w-3.5" />
                {guide.avgTimeline}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {guide.summary}
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#BDDEDD] bg-[#E4F2F1] p-3.5 text-xs leading-relaxed text-navy">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#146362]" />
              <span>{guide.consulateNote}</span>
            </div>
          </div>

          {/* Numbered Timeline Steps connected by vertical line */}
          <section className="rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-navy">
                Korak po korak do početka rada
              </h3>
              <span className="text-xs font-semibold text-[#146362]">Redoslijed procedure</span>
            </div>

            <div className="relative mt-6 space-y-6 pl-1">
              {/* Vertical connecting line */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[19px] top-4 w-0.5 bg-[#DFD8CE]"
              />

              {guide.steps.map((step, idx) => (
                <div key={step.title} className="relative flex items-start gap-4 sm:gap-5">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-navy font-display text-sm font-bold text-white shadow-card tabular-nums">
                    {idx + 1}
                  </div>
                  <div className="flex-1 rounded-2xl border border-[#DFD8CE] bg-[#F3EFE8] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-navy sm:text-lg">
                        {step.title.replace(/^\d+\.\s*/, '')}
                      </h4>
                      <span className="rounded-full border border-[#DFD8CE] bg-white px-3 py-0.5 text-xs font-semibold text-terracotta tabular-nums">
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2-Column Checklist Grid: Dokumentacija vs. Na šta paziti u ugovoru */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Dokumentacija */}
            <section className="rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E4F2F1] text-[#146362]">
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">
                    Potrebna dokumentacija
                  </h3>
                </div>
                <span className="rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-2.5 py-1 text-xs font-bold text-[#146362] tabular-nums">
                  {completedCount}/{guide.documents.length}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Označite dokumente koje ste već pripremili (čuva se automatski).
              </p>

              <ul className="mt-4 space-y-2.5">
                {guide.documents.map((doc, idx) => {
                  const key = `${activeCountry}-doc-${idx}`;
                  const checked = Boolean(checkedDocs[key]);
                  return (
                    <li key={key}>
                      <label
                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${
                          checked
                            ? 'border-[#BDDEDD] bg-[#E4F2F1] text-navy'
                            : 'border-[#DFD8CE] bg-[#F3EFE8] text-navy hover:border-navy/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(key)}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#DFD8CE] accent-teal"
                        />
                        <span className={checked ? 'line-through opacity-75' : ''}>{doc}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Na šta paziti u ugovoru */}
            <section className="rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  Na šta paziti u ugovoru
                </h3>
              </div>
              <p className="mt-2 text-xs text-muted">
                Provjerite ove tačke prije nego što spakujete kofere i krenete na put.
              </p>

              <ul className="mt-4 space-y-3">
                {guide.contractTips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] p-3.5 text-sm leading-relaxed text-navy"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#146362]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Red-flags warning card + Packing list */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="rounded-2xl border border-terracotta/35 bg-gradient-to-br from-[#FDF3EE] to-white p-5 shadow-card sm:p-6 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta text-white">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">
                    Crvene zastavice — prepoznajte prevaru na vrijeme
                  </h3>
                  <p className="text-xs text-muted">
                    Sigurnosne provjere za smještaj, papire i ponude posla
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-navy">
                {guide.redFlags.map((flag) => (
                  <li
                    key={flag}
                    className="flex items-start gap-2.5 rounded-xl border border-terracotta/20 bg-white/90 p-3"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-6 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAE3D9] text-navy">
                  <Backpack className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  Šta ponijeti na sezonu
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {guide.packingList.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <span className="text-navy/90">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Interactive Departure Checklist */}
      <DepartureChecklist />

      {/* Interactive FAQ Accordion */}
      <section className="mt-12 border-t border-[#DFD8CE] pt-10">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Česta pitanja radnika
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
            Najčešća pitanja i odgovori
          </h2>
        </div>

        <div className="mt-6 space-y-3">
          {GUIDE_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-[#DFD8CE] bg-white shadow-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-navy transition-colors hover:bg-[#F3EFE8]/60"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-terracotta' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#EAE3D9] px-5 py-4 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white shadow-card sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-tint">
              Direktna prijava bez posrednika
            </span>
            <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
              Spremni ste za prijavu na sezonu?
            </h3>
            <p className="mt-1 text-sm text-white/80">
              Pogledajte poslove kod kojih poslodavac uredno sređuje i plaća radnu dozvolu.
            </p>
          </div>
          <Link
            to="/poslovi?dozvola=poslodavac"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
          >
            <span>Poslovi s radnom dozvolom</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
