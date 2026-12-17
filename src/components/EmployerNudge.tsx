import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { dataService } from '../services/dataService';

const NUDGE_DELAY_MS = 1850;

export const EmployerNudge: React.FC = () => {
  const [dismissed, setDismissed] = useState<boolean>(() =>
    dataService.getEmployerNudgeDismissed()
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, NUDGE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    dataService.setEmployerNudgeDismissed(true);
    setDismissed(true);
    setVisible(false);
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            role="region"
            aria-label="Brzi prelaz za poslodavce"
            className="pointer-events-auto w-full max-w-md sm:w-auto sm:max-w-none"
          >
            <div className="flex items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0F2A3D]/95 py-1.5 pl-3.5 pr-1.5 text-white shadow-drawer backdrop-blur-md sm:gap-3.5 sm:pl-5">
              <span className="truncate text-[11px] font-medium text-white/95 sm:text-sm">
                Nudite posao za sezonu {BRAND.seasonYear}?
              </span>

              <div className="flex shrink-0 items-center gap-1">
                <Link
                  to="/poslodavci"
                  onClick={handleDismiss}
                  className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full bg-[#D95D39] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#C14D2B] sm:px-3 sm:text-xs"
                >
                  <span>Za poslodavce</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label="Zatvori obavještenje za poslodavce"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
