import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Calculator,
  Calendar,
  Check,
  Coins,
  RotateCcw,
  Share2,
  Utensils,
  Wallet,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import { formatEur } from '../services/dataService';

function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (Number.isNaN(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function parseParamNum(
  params: URLSearchParams,
  key: string,
  min: number,
  max: number,
  fallback: number
): number {
  const raw = params.get(key);
  if (raw === null || raw === '') return fallback;
  return clampNumber(Number(raw), min, max, fallback);
}

export const CalculatorPage: React.FC = () => {
  useDocumentTitle('Kalkulator sezonske zarade');
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [monthlySalary, setMonthlySalary] = useState<number>(() =>
    parseParamNum(searchParams, 'plata', 800, 3000, 1400)
  );
  const [tipMode, setTipMode] = useState<'daily' | 'monthly'>(() =>
    searchParams.get('tip') === 'mjesecno' ? 'monthly' : 'daily'
  );
  const [dailyTips, setDailyTips] = useState<number>(() =>
    parseParamNum(searchParams, 'baksis', 0, 100, 20)
  );
  const [monthlyTipsInput, setMonthlyTipsInput] = useState<number>(() =>
    parseParamNum(searchParams, 'mbaksis', 0, 2500, 520)
  );
  const [workDaysPerMonth, setWorkDaysPerMonth] = useState<number>(() =>
    parseParamNum(searchParams, 'dani', 15, 30, 26)
  );
  const [seasonMonths, setSeasonMonths] = useState<number>(() =>
    parseParamNum(searchParams, 'mjeseci', 1, 8, 5)
  );
  const [accommodationIncluded, setAccommodationIncluded] = useState<boolean>(
    () => searchParams.get('smjestaj') !== '0'
  );
  const [monthlyRent, setMonthlyRent] = useState<number>(() =>
    parseParamNum(searchParams, 'stanarina', 0, 1000, 300)
  );
  const [foodIncluded, setFoodIncluded] = useState<boolean>(
    () => searchParams.get('hrana') !== '0'
  );
  const [monthlyFoodCost, setMonthlyFoodCost] = useState<number>(() =>
    parseParamNum(searchParams, 'hranaTrosak', 0, 800, 250)
  );
  const [monthlyPersonalCost, setMonthlyPersonalCost] = useState<number>(() =>
    parseParamNum(searchParams, 'licni', 0, 1000, 200)
  );

  const handleTipModeChange = (mode: 'daily' | 'monthly') => {
    if (mode === tipMode) return;
    if (mode === 'monthly') {
      setMonthlyTipsInput(
        clampNumber(dailyTips * workDaysPerMonth, 0, 2500, 520)
      );
    } else {
      setDailyTips(
        clampNumber(
          Math.round(monthlyTipsInput / Math.max(1, workDaysPerMonth)),
          0,
          100,
          20
        )
      );
    }
    setTipMode(mode);
  };

  const handleResetDefaults = () => {
    setMonthlySalary(1400);
    setTipMode('daily');
    setDailyTips(20);
    setMonthlyTipsInput(520);
    setWorkDaysPerMonth(26);
    setSeasonMonths(5);
    setAccommodationIncluded(true);
    setMonthlyRent(300);
    setFoodIncluded(true);
    setMonthlyFoodCost(250);
    setMonthlyPersonalCost(200);
  };

  const calc = useMemo(() => {
    const monthlyTips =
      tipMode === 'daily' ? dailyTips * workDaysPerMonth : monthlyTipsInput;
    const totalSalary = monthlySalary * seasonMonths;
    const totalTips = monthlyTips * seasonMonths;

    const monthlyExpenses =
      (accommodationIncluded ? 0 : monthlyRent) +
      (foodIncluded ? 0 : monthlyFoodCost) +
      monthlyPersonalCost;

    const totalExpenses = monthlyExpenses * seasonMonths;
    const netSavings = totalSalary + totalTips - totalExpenses;
    const avgMonthlyHome = Math.round(netSavings / Math.max(1, seasonMonths));

    return {
      monthlyTips,
      totalSalary,
      totalTips,
      monthlyExpenses,
      totalExpenses,
      netSavings,
      avgMonthlyHome,
    };
  }, [
    tipMode,
    dailyTips,
    workDaysPerMonth,
    monthlyTipsInput,
    monthlySalary,
    seasonMonths,
    accommodationIncluded,
    monthlyRent,
    foodIncluded,
    monthlyFoodCost,
    monthlyPersonalCost,
  ]);

  const handleShareEstimate = async () => {
    const params = new URLSearchParams();
    params.set('plata', String(monthlySalary));
    params.set('tip', tipMode === 'monthly' ? 'mjesecno' : 'dnevno');
    if (tipMode === 'daily') {
      params.set('baksis', String(dailyTips));
      params.set('dani', String(workDaysPerMonth));
    } else {
      params.set('mbaksis', String(monthlyTipsInput));
    }
    params.set('mjeseci', String(seasonMonths));
    params.set('smjestaj', accommodationIncluded ? '1' : '0');
    if (!accommodationIncluded) params.set('stanarina', String(monthlyRent));
    params.set('hrana', foodIncluded ? '1' : '0');
    if (!foodIncluded) params.set('hranaTrosak', String(monthlyFoodCost));
    params.set('licni', String(monthlyPersonalCost));

    const shareUrl = `${window.location.origin}/kalkulator?${params.toString()}`;
    const shareTitle = `Procjena sezonske uštede: ~${formatEur(calc.netSavings)} | Sezonac`;
    const shareText = `Za ${seasonMonths} mj. sezone u Hrvatskoj (${formatEur(monthlySalary)} neto plata): procijenjena ušteda ~${formatEur(calc.netSavings)}.`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        showToast({
          title: 'Procjena podijeljena',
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
        title: 'Link za procjenu kopiran',
        description: 'Pošaljite ga kolegi ili partneru putem WhatsApp-a ili Vibera.',
        variant: 'success',
      });
    } catch {
      showToast({
        title: 'Kopiranje nije uspjelo',
        description: shareUrl,
        variant: 'info',
      });
    }
  };

  const monthWord =
    seasonMonths === 1
      ? 'mjesec'
      : seasonMonths >= 2 && seasonMonths <= 4
        ? 'mjeseca'
        : 'mjeseci';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
            <Calculator className="h-3.5 w-3.5" />
            Planer zarade prije sezone
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
            Kalkulator sezonske zarade
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
            Izračunajte koliko novca realno možete donijeti kući nakon plate, bakšiša i troškova
            smještaja i hrane.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-xl border border-[#DFD8CE] bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-card transition-colors hover:bg-[#F3EFE8]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-terracotta" />
          <span>Vrati na početno</span>
        </button>
      </div>

      {/* Main 2-column layout */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left: Inputs Card */}
        <section className="space-y-6 rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-7 lg:col-span-7">
          {/* 1. Monthly Net Salary */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="calc-salary"
                className="flex items-center gap-2 text-sm font-bold text-navy"
              >
                <Wallet className="h-4 w-4 text-terracotta" />
                <span>Mjesečna neto plata (€)</span>
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="calc-salary"
                  type="number"
                  min={800}
                  max={3000}
                  step={50}
                  value={monthlySalary}
                  onChange={(e) =>
                    setMonthlySalary(clampNumber(Number(e.target.value), 800, 3000, 1400))
                  }
                  className="h-11 w-28 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right font-sans text-base font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                />
                <span className="text-sm font-semibold text-muted">€</span>
              </div>
            </div>
            <input
              type="range"
              aria-label="Klizač za mjesečnu neto platu"
              min={800}
              max={3000}
              step={50}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Number(e.target.value))}
              className="sezonac-range mt-3"
            />
            <div className="mt-1.5 flex justify-between text-xs font-medium text-muted tabular-nums">
              <span>800 €</span>
              <span>1.900 €</span>
              <span>3.000 €</span>
            </div>
          </div>

          <div className="border-t border-[#EAE3D9]" />

          {/* 2. Tips (Daily / Monthly toggle + Work Days) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm font-bold text-navy">
                <Coins className="h-4 w-4 text-[#1E7F7E]" />
                <span>Procijenjeni bakšiš</span>
              </span>

              <div className="inline-flex rounded-xl border border-[#DFD8CE] bg-[#EAE3D9] p-1">
                <button
                  type="button"
                  onClick={() => handleTipModeChange('daily')}
                  className={`relative min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    tipMode === 'daily' ? 'text-white' : 'text-navy hover:text-terracotta'
                  }`}
                >
                  {tipMode === 'daily' && (
                    <motion.span
                      layoutId="calc-tip-mode"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-navy"
                    />
                  )}
                  <span className="relative z-10">Dnevno</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTipModeChange('monthly')}
                  className={`relative min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    tipMode === 'monthly' ? 'text-white' : 'text-navy hover:text-terracotta'
                  }`}
                >
                  {tipMode === 'monthly' && (
                    <motion.span
                      layoutId="calc-tip-mode"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-navy"
                    />
                  )}
                  <span className="relative z-10">Mjesečno</span>
                </button>
              </div>
            </div>

            {tipMode === 'daily' ? (
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="calc-daily-tips" className="text-xs font-semibold text-muted">
                      Bakšiš dnevno (€ / dan)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="calc-daily-tips"
                        type="number"
                        min={0}
                        max={100}
                        step={5}
                        value={dailyTips}
                        onChange={(e) =>
                          setDailyTips(clampNumber(Number(e.target.value), 0, 100, 20))
                        }
                        className="h-11 w-24 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                      />
                      <span className="text-xs font-semibold text-muted">€/dan</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    aria-label="Klizač za dnevni bakšiš"
                    min={0}
                    max={100}
                    step={5}
                    value={dailyTips}
                    onChange={(e) => setDailyTips(Number(e.target.value))}
                    className="sezonac-range mt-2.5"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted tabular-nums">
                    <span>0 €</span>
                    <span>50 €</span>
                    <span>100 €</span>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="calc-work-days" className="text-xs font-semibold text-muted">
                      Broj radnih dana mjesečno
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="calc-work-days"
                        type="number"
                        min={15}
                        max={30}
                        step={1}
                        value={workDaysPerMonth}
                        onChange={(e) =>
                          setWorkDaysPerMonth(clampNumber(Number(e.target.value), 15, 30, 26))
                        }
                        className="h-11 w-24 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                      />
                      <span className="text-xs font-semibold text-muted">dana</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    aria-label="Klizač za broj radnih dana mjesečno"
                    min={15}
                    max={30}
                    step={1}
                    value={workDaysPerMonth}
                    onChange={(e) => setWorkDaysPerMonth(Number(e.target.value))}
                    className="sezonac-range mt-2.5"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted tabular-nums">
                    <span>15 dana</span>
                    <span>26 dana (1 slobodan sedmično)</span>
                    <span>30 dana</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="calc-monthly-tips" className="text-xs font-semibold text-muted">
                    Ukupan mjesečni bakšiš (€ / mj)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="calc-monthly-tips"
                      type="number"
                      min={0}
                      max={2500}
                      step={50}
                      value={monthlyTipsInput}
                      onChange={(e) =>
                        setMonthlyTipsInput(clampNumber(Number(e.target.value), 0, 2500, 520))
                      }
                      className="h-11 w-28 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                    />
                    <span className="text-xs font-semibold text-muted">€/mj</span>
                  </div>
                </div>
                <input
                  type="range"
                  aria-label="Klizač za mjesečni bakšiš"
                  min={0}
                  max={2500}
                  step={50}
                  value={monthlyTipsInput}
                  onChange={(e) => setMonthlyTipsInput(Number(e.target.value))}
                  className="sezonac-range mt-2.5"
                />
                <div className="mt-1 flex justify-between text-xs text-muted tabular-nums">
                  <span>0 €</span>
                  <span>1.250 €</span>
                  <span>2.500 €</span>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-[#EAE3D9]" />

          {/* 3. Season duration */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="calc-months"
                className="flex items-center gap-2 text-sm font-bold text-navy"
              >
                <Calendar className="h-4 w-4 text-terracotta" />
                <span>Trajanje sezone u mjesecima</span>
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="calc-months"
                  type="number"
                  min={1}
                  max={8}
                  step={1}
                  value={seasonMonths}
                  onChange={(e) =>
                    setSeasonMonths(clampNumber(Number(e.target.value), 1, 8, 5))
                  }
                  className="h-11 w-20 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                />
                <span className="text-xs font-semibold text-muted">{monthWord}</span>
              </div>
            </div>
            <input
              type="range"
              aria-label="Klizač za trajanje sezone u mjesecima"
              min={1}
              max={8}
              step={1}
              value={seasonMonths}
              onChange={(e) => setSeasonMonths(Number(e.target.value))}
              className="sezonac-range mt-3"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[3, 4, 5, 6, 7, 8].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSeasonMonths(m)}
                  className={`min-h-[38px] rounded-lg border px-3 py-1 text-xs font-semibold transition-colors tabular-nums ${
                    seasonMonths === m
                      ? 'border-navy bg-navy text-white'
                      : 'border-[#DFD8CE] bg-[#FAF8F4] text-navy hover:bg-[#F3EFE8]'
                  }`}
                >
                  {m} mj.
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EAE3D9]" />

          {/* 4. Accommodation, Food & Personal expenses */}
          <div className="space-y-4">
            <h2 className="font-display text-base font-bold text-navy">
              Smještaj, hrana i mjesečni troškovi
            </h2>

            {/* Accommodation toggle + conditional rent input */}
            <div className="rounded-xl border border-[#DFD8CE] bg-[#FAF8F4] p-3.5">
              <button
                type="button"
                role="switch"
                aria-checked={accommodationIncluded}
                onClick={() => setAccommodationIncluded((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      accommodationIncluded
                        ? 'bg-[#E4F2F1] text-[#146362]'
                        : 'bg-[#EAE3D9] text-muted'
                    }`}
                  >
                    <BedDouble className="h-4 w-4" />
                  </span>
                  <span>
                    Smještaj uključen (0 €)
                    <span className="block text-xs font-normal text-muted">
                      {accommodationIncluded
                        ? 'Poslodavac pokriva smještaj u punom iznosu'
                        : 'Plaćate stanarinu ili mjesečni odbitak'}
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
                    accommodationIncluded ? 'bg-[#1E7F7E]' : 'bg-[#C9C1B6]'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      accommodationIncluded ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {!accommodationIncluded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 border-t border-[#DFD8CE] pt-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor="calc-rent" className="text-xs font-semibold text-navy">
                          Mjesečni trošak smještaja (€)
                        </label>
                        <div className="flex items-center gap-1.5">
                          <input
                            id="calc-rent"
                            type="number"
                            min={0}
                            max={1000}
                            step={25}
                            value={monthlyRent}
                            onChange={(e) =>
                              setMonthlyRent(clampNumber(Number(e.target.value), 0, 1000, 300))
                            }
                            className="h-11 w-24 rounded-xl border border-[#DDD6CC] bg-white px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:outline-none"
                          />
                          <span className="text-xs font-semibold text-muted">€/mj</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        aria-label="Mjesečni trošak smještaja"
                        min={0}
                        max={1000}
                        step={25}
                        value={monthlyRent}
                        onChange={(e) => setMonthlyRent(Number(e.target.value))}
                        className="sezonac-range mt-2.5"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Food toggle + conditional food input */}
            <div className="rounded-xl border border-[#DFD8CE] bg-[#FAF8F4] p-3.5">
              <button
                type="button"
                role="switch"
                aria-checked={foodIncluded}
                onClick={() => setFoodIncluded((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      foodIncluded ? 'bg-[#E4F2F1] text-[#146362]' : 'bg-[#EAE3D9] text-muted'
                    }`}
                  >
                    <Utensils className="h-4 w-4" />
                  </span>
                  <span>
                    Hrana uključena (0 €)
                    <span className="block text-xs font-normal text-muted">
                      {foodIncluded
                        ? 'Obezbijeđeni topli obroci u smjeni'
                        : 'Sami pokrivate trošak ishrane'}
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
                    foodIncluded ? 'bg-[#1E7F7E]' : 'bg-[#C9C1B6]'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      foodIncluded ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {!foodIncluded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 border-t border-[#DFD8CE] pt-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor="calc-food" className="text-xs font-semibold text-navy">
                          Mjesečni trošak hrane (€)
                        </label>
                        <div className="flex items-center gap-1.5">
                          <input
                            id="calc-food"
                            type="number"
                            min={0}
                            max={800}
                            step={25}
                            value={monthlyFoodCost}
                            onChange={(e) =>
                              setMonthlyFoodCost(clampNumber(Number(e.target.value), 0, 800, 250))
                            }
                            className="h-11 w-24 rounded-xl border border-[#DDD6CC] bg-white px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:outline-none"
                          />
                          <span className="text-xs font-semibold text-muted">€/mj</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        aria-label="Mjesečni trošak hrane"
                        min={0}
                        max={800}
                        step={25}
                        value={monthlyFoodCost}
                        onChange={(e) => setMonthlyFoodCost(Number(e.target.value))}
                        className="sezonac-range mt-2.5"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Monthly personal / pocket expenses */}
            <div className="pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="calc-personal" className="text-sm font-semibold text-navy">
                  Lični troškovi / džeparac mjesečno (€)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="calc-personal"
                    type="number"
                    min={0}
                    max={1000}
                    step={25}
                    value={monthlyPersonalCost}
                    onChange={(e) =>
                      setMonthlyPersonalCost(clampNumber(Number(e.target.value), 0, 1000, 200))
                    }
                    className="h-11 w-24 rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3 text-right text-sm font-bold text-navy tabular-nums focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
                  />
                  <span className="text-xs font-semibold text-muted">€/mj</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Mjesečni lični troškovi"
                min={0}
                max={1000}
                step={25}
                value={monthlyPersonalCost}
                onChange={(e) => setMonthlyPersonalCost(Number(e.target.value))}
                className="sezonac-range mt-2.5"
              />
              <div className="mt-1 flex justify-between text-xs text-muted tabular-nums">
                <span>0 €</span>
                <span>500 €</span>
                <span>1.000 €</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Sticky High-Contrast Navy Result Card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-2xl bg-[#0F2A3D] p-6 text-white shadow-card-hover sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F6B7A4] tabular-nums">
                Procjena za {seasonMonths} {monthWord} sezone
              </span>
              {accommodationIncluded && foodIncluded && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1E7F7E]/30 px-2.5 py-1 text-[11px] font-semibold text-[#B9E6E4]">
                  <Check className="h-3 w-3" />
                  Smještaj + hrana 0 €
                </span>
              )}
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/70">
              Ukupna procijenjena ušteda za sezonu
            </p>
            <p className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
              {calc.netSavings > 0 ? `~${formatEur(calc.netSavings)}` : formatEur(calc.netSavings)}
            </p>
            <div className="mt-3 h-1 w-16 rounded-full bg-[#D95D39]" />

            {/* Breakdown */}
            <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-white/75">
                  Ukupno plata ({seasonMonths} × {formatEur(monthlySalary)})
                </dt>
                <dd className="font-semibold text-white tabular-nums">
                  +{formatEur(calc.totalSalary)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-white/75">
                  Ukupno bakšiš ({formatEur(calc.monthlyTips)}/mj)
                </dt>
                <dd className="font-semibold text-[#8EE0DE] tabular-nums">
                  +{formatEur(calc.totalTips)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-white/75">
                  Odbici i troškovi ({formatEur(calc.monthlyExpenses)}/mj)
                </dt>
                <dd className="font-semibold text-[#F6B7A4] tabular-nums">
                  -{formatEur(calc.totalExpenses)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-3">
                <dt className="font-semibold text-white">Prosjek mjesečno kući</dt>
                <dd className="font-display text-lg font-extrabold text-white tabular-nums">
                  {formatEur(calc.avgMonthlyHome)} / mj
                </dd>
              </div>
            </dl>

            <p className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-white/70">
              Procjena je informativnog karaktera i zavisi od lokacije, tipa objekta i ugovorenih
              uslova.
            </p>

            {/* Actions */}
            <div className="mt-5 space-y-2.5">
              <Link
                to={`/poslovi?plataMin=${monthlySalary}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D95D39] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C14D2B]"
              >
                <span>Pronađi poslove za ovu platu</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={handleShareEstimate}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Share2 className="h-4 w-4" />
                <span>Podijeli procjenu</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
