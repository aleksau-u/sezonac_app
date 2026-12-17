import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { JobFilters } from '../data/types';
import { FilterPanel } from './FilterPanel';

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: JobFilters;
  setFilter: <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => void;
  resetFilters: () => void;
  activeFilterCount: number;
  resultCount: number;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  open,
  onClose,
  filters,
  setFilter,
  resetFilters,
  activeFilterCount,
  resultCount,
}) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobilni filteri poslova">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/55 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 340 }}
            className="fixed inset-y-0 right-0 z-10 flex w-[90vw] max-w-md flex-col bg-white shadow-drawer"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#DFD8CE] px-5">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold text-navy">Filteri</span>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-terracotta-tint px-2.5 py-0.5 text-xs font-semibold text-terracotta tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Zatvori filtere"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel
                filters={filters}
                setFilter={setFilter}
                resetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>

            <div className="shrink-0 border-t border-[#DFD8CE] bg-[#F3EFE8] p-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] w-full rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white tabular-nums transition-colors hover:bg-terracotta-hover"
              >
                Prikaži {resultCount} {resultCount === 1 ? 'oglas' : 'oglasa'}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
