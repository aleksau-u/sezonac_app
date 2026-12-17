import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';

const SPLASH_STORAGE_KEY = 'sezonac_splash_seen';
const SPLASH_DURATION_MS = 1400;

function shouldShowSplashOnInit(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export const SplashScreen: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(shouldShowSplashOnInit);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in private browsing modes
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, SPLASH_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sezonac-splash"
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F3EFE8] px-6 select-none"
        >
          {/* Subtle rising Adriatic sun glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.85, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none absolute h-64 w-64 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(217, 93, 57, 0.20) 0%, rgba(30, 127, 126, 0.12) 48%, rgba(243, 239, 232, 0) 75%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <Logo variant="light" showApp size="lg" />

            <div className="mt-6 h-[3px] w-36 overflow-hidden rounded-full bg-[#DFD8CE]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: 'easeInOut' }}
                className="h-full w-full origin-left rounded-full bg-[#D95D39]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
