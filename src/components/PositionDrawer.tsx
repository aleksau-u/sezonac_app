import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  Briefcase,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Waves,
  X,
} from 'lucide-react';
import {
  POSITION_BY_NAME,
  POSITION_CATEGORIES,
  type PositionCategoryGroup,
} from '../data/positions';
import type { PositionIconKey, PositionName } from '../data/types';
import { normalizeText } from '../services/dataService';

interface PositionDrawerProps {
  id?: string;
  ariaLabel?: string;
  selected: PositionName[];
  onChange: (next: PositionName[]) => void;
  placeholder?: string;
  applyLabel?: string;
  className?: string;
}

const CATEGORY_ICONS: Record<PositionIconKey, React.ComponentType<{ className?: string }>> = {
  UtensilsCrossed,
  BedDouble,
  Car,
  Waves,
  ShoppingBag,
  Sparkles,
};

function getInitialExpanded(selected: PositionName[]): string[] {
  if (selected.length > 0) {
    const withChecked = POSITION_CATEGORIES.filter((cat) =>
      cat.positions.some((p) => selected.includes(p.name))
    ).map((cat) => cat.id);
    if (withChecked.length > 0) return withChecked;
  }
  return POSITION_CATEGORIES.slice(0, 2).map((cat) => cat.id);
}

export const PositionDrawer: React.FC<PositionDrawerProps> = ({
  id,
  ariaLabel = 'Izaberi pozicije',
  selected,
  onChange,
  placeholder = 'Izaberi pozicije (konobar, vozač...)',
  applyLabel,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<PositionName[]>(selected);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    getInitialExpanded(selected)
  );

  // Sync draft & initial expansion whenever drawer opens
  useEffect(() => {
    if (!open) return;
    setDraft(selected);
    setSearchQuery('');
    setExpandedIds(getInitialExpanded(selected));
  }, [open, selected]);

  // Body scroll lock & Escape close
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const normalizedQuery = normalizeText(searchQuery.trim());

  const filteredCategories: PositionCategoryGroup[] = useMemo(() => {
    if (!normalizedQuery) return POSITION_CATEGORIES;
    return POSITION_CATEGORIES.map((cat) => {
      const catMatches = normalizeText(cat.name).includes(normalizedQuery);
      const matchingPositions = catMatches
        ? cat.positions
        : cat.positions.filter(
            (pos) =>
              normalizeText(pos.label).includes(normalizedQuery) ||
              normalizeText(pos.name).includes(normalizedQuery)
          );
      return { ...cat, positions: matchingPositions };
    }).filter((cat) => cat.positions.length > 0);
  }, [normalizedQuery]);

  const allExpanded =
    expandedIds.length >= POSITION_CATEGORIES.length;

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(POSITION_CATEGORIES.map((cat) => cat.id));
    }
  };

  const toggleCategory = (catId: string) => {
    setExpandedIds((prev) =>
      prev.includes(catId) ? prev.filter((item) => item !== catId) : [...prev, catId]
    );
  };

  const togglePosition = (name: PositionName) => {
    setDraft((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const toggleCategoryAll = (cat: PositionCategoryGroup) => {
    const names = cat.positions.map((p) => p.name);
    const allSelected = names.every((n) => draft.includes(n));
    if (allSelected) {
      setDraft((prev) => prev.filter((n) => !names.includes(n)));
    } else {
      setDraft((prev) => Array.from(new Set([...prev, ...names])));
    }
  };

  const handleApply = () => {
    onChange(draft);
    setOpen(false);
  };

  const handleClearDraft = () => {
    setDraft([]);
  };

  // Trigger label display
  const firstLabel =
    selected.length > 0
      ? POSITION_BY_NAME[selected[0]]?.name ?? selected[0]
      : placeholder;

  const drawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <div
                className="fixed inset-0 z-[110]"
                role="dialog"
                aria-modal="true"
                aria-label="Pozicije po kategorijama"
              >
                {/* Dark blurred backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 bg-[#0F2A3D]/40 backdrop-blur-[2px]"
                />

                {/* Right slide-over drawer */}
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 32, stiffness: 340 }}
                  className="fixed inset-y-0 right-0 z-10 flex w-full max-w-md flex-col border-l border-[#DFD8CE] bg-white shadow-2xl sm:w-[420px]"
                >
                  {/* Sticky Header */}
                  <div className="shrink-0 border-b border-[#E5DFD6] bg-white px-5 pb-3.5 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <h2 className="truncate font-display text-lg font-bold text-navy">
                          Pozicije po kategorijama
                        </h2>
                        {draft.length > 0 && (
                          <span className="shrink-0 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-2.5 py-0.5 text-xs font-bold text-[#146362] tabular-nums">
                            {draft.length} izabrano
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Zatvori izbor pozicija"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy transition-colors hover:bg-[#EAE3D9]"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Quick search */}
                    <div className="relative mt-3">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Brza pretraga pozicije..."
                        aria-label="Brza pretraga pozicije"
                        className="h-11 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] pl-10 pr-9 text-sm text-navy placeholder:text-muted/75 focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Obriši pretragu pozicije"
                          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-[#EAE3D9] hover:text-navy"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {!normalizedQuery && (
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="text-muted">
                          Možete odabrati jednu ili više pozicija
                        </span>
                        <button
                          type="button"
                          onClick={toggleExpandAll}
                          className="font-semibold text-[#146362] hover:underline"
                        >
                          {allExpanded ? 'Skupi sve' : 'Proširi sve'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Scrollable Accordion Body */}
                  <div className="flex-1 space-y-3 overflow-y-auto bg-[#F3EFE8]/60 p-4 sm:p-5">
                    {filteredCategories.length === 0 ? (
                      <div className="rounded-xl border border-[#E5DFD6] bg-white p-6 text-center">
                        <p className="font-display text-base font-bold text-navy">
                          Nema pozicije za “{searchQuery}”
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Pokušajte drugi pojam (npr. konobar, vozač, kuvar, sobarica).
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="mt-3 inline-flex min-h-[38px] items-center rounded-lg bg-[#EAE3D9] px-3 py-1.5 text-xs font-semibold text-navy"
                        >
                          Prikaži sve kategorije
                        </button>
                      </div>
                    ) : (
                      filteredCategories.map((cat) => {
                        const Icon = CATEGORY_ICONS[cat.iconKey];
                        const checkedCount = cat.positions.filter((p) =>
                          draft.includes(p.name)
                        ).length;
                        const totalCount = cat.positions.length;
                        const isExpanded =
                          Boolean(normalizedQuery) || expandedIds.includes(cat.id);
                        const allCatChecked =
                          totalCount > 0 && checkedCount === totalCount;

                        return (
                          <div
                            key={cat.id}
                            className="overflow-hidden rounded-xl border border-[#E5DFD6] bg-white shadow-[0_1px_2px_rgba(15,42,61,0.04)]"
                          >
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => toggleCategory(cat.id)}
                              className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FAF8F4]"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                    checkedCount > 0
                                      ? 'bg-[#E4F2F1] text-[#146362]'
                                      : 'bg-[#F3EFE8] text-navy'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="truncate font-display text-sm font-bold text-navy sm:text-base">
                                  {cat.name}
                                </span>
                              </span>

                              <span className="flex shrink-0 items-center gap-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
                                    checkedCount > 0
                                      ? 'border border-[#BDDEDD] bg-[#E4F2F1] text-[#146362]'
                                      : 'bg-[#F3EFE8] text-muted'
                                  }`}
                                >
                                  {checkedCount}/{totalCount}
                                </span>
                                <ChevronDown
                                  className={`h-4 w-4 text-muted transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180 text-navy' : ''
                                  }`}
                                />
                              </span>
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden border-t border-[#EAE3D9]"
                                >
                                  {cat.positions.length > 1 && (
                                    <div className="flex justify-end bg-[#FAF8F4] px-3.5 py-1.5">
                                      <button
                                        type="button"
                                        onClick={() => toggleCategoryAll(cat)}
                                        className="text-xs font-semibold text-[#146362] hover:underline"
                                      >
                                        {allCatChecked
                                          ? 'Ukloni sve u kategoriji'
                                          : 'Izaberi sve u kategoriji'}
                                      </button>
                                    </div>
                                  )}

                                  <div className="divide-y divide-[#F3EFE8]">
                                    {cat.positions.map((pos) => {
                                      const checked = draft.includes(pos.name);
                                      return (
                                        <button
                                          key={pos.slug}
                                          type="button"
                                          role="checkbox"
                                          aria-checked={checked}
                                          onClick={() => togglePosition(pos.name)}
                                          className={`flex min-h-[44px] w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                                            checked
                                              ? 'bg-[#E4F2F1]/55 font-semibold text-navy'
                                              : 'text-navy hover:bg-[#F5F1EB]'
                                          }`}
                                        >
                                          <span
                                            aria-hidden="true"
                                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                              checked
                                                ? 'border-[#1E7F7E] bg-[#1E7F7E] text-white'
                                                : 'border-[#C8BFB3] bg-white'
                                            }`}
                                          >
                                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                          </span>
                                          <span className="leading-snug">{pos.label}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Sticky Footer */}
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E5DFD6] bg-white px-5 py-3.5">
                    <button
                      type="button"
                      disabled={draft.length === 0}
                      onClick={handleClearDraft}
                      className="min-h-[44px] rounded-xl px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:bg-[#F3EFE8] hover:text-navy disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      Poništi sve
                    </button>

                    <button
                      type="button"
                      onClick={handleApply}
                      className="min-h-[44px] flex-1 rounded-xl bg-[#D95D39] px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-[#C14D2B] tabular-nums"
                    >
                      {draft.length > 0
                        ? `Primijeni (${draft.length})`
                        : applyLabel || 'Prikaži sve pozicije'}
                    </button>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen(true)}
        className={`flex h-12 w-full items-center justify-between gap-2.5 rounded-xl border border-[#DDD6CC] bg-white px-3.5 text-left text-sm font-medium text-navy transition-colors hover:border-[#0F2A3D]/40 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25 ${className}`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Briefcase className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <span
            className={`truncate ${
              selected.length > 0 ? 'font-semibold text-navy' : 'text-navy/80'
            }`}
          >
            {firstLabel}
          </span>
          {selected.length > 1 && (
            <span className="shrink-0 rounded-full bg-navy px-2 py-0.5 text-xs font-bold text-white tabular-nums">
              +{selected.length - 1}
            </span>
          )}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      </button>

      {drawerPortal}
    </>
  );
};
