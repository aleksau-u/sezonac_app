import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, ChevronRight, Menu, Plus, UserPlus, X } from 'lucide-react';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { Logo } from './Logo';

const NAV_LINKS: {
  to: string;
  label: string;
  shortLabel?: string;
  isSaved?: boolean;
}[] = [
  { to: '/poslovi', label: 'Poslovi' },
  { to: '/radnici', label: 'Baza radnika', shortLabel: 'Radnici' },
  { to: '/poslodavci', label: 'Za poslodavce' },
  { to: '/vodic', label: 'Vodič za papire', shortLabel: 'Vodič' },
  { to: '/kalkulator', label: 'Kalkulator' },
  { to: '/sacuvani', label: 'Sačuvani', isSaved: true },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { savedCount } = useSavedJobs();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route or query change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const mobileDrawer =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobilna navigacija">
                {/* Dark backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 bg-navy/55 backdrop-blur-sm"
                />

                {/* Slide-over panel */}
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 32, stiffness: 340 }}
                  className="fixed inset-y-0 right-0 z-10 flex w-[86vw] max-w-sm flex-col border-l border-[#DFD8CE] bg-[#F3EFE8] shadow-drawer"
                >
                  <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E5DFD6] bg-white px-5">
                    <Logo variant="light" showApp size="sm" />
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Zatvori meni"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy transition-colors hover:bg-[#EAE3D9]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-5">
                    {NAV_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                            isActive
                              ? 'bg-navy text-white shadow-card'
                              : 'border border-[#DFD8CE] bg-white text-navy hover:bg-[#EAE3D9]'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.label}</span>
                            <span className="flex items-center gap-2">
                              {item.isSaved && savedCount > 0 && (
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                                    isActive
                                      ? 'bg-white/20 text-white'
                                      : 'bg-terracotta-tint text-terracotta'
                                  }`}
                                >
                                  {savedCount}
                                </span>
                              )}
                              <ChevronRight
                                className={`h-4 w-4 ${
                                  isActive ? 'text-white/80' : 'text-muted'
                                }`}
                              />
                            </span>
                          </>
                        )}
                      </NavLink>
                    ))}

                    <div className="my-3 border-t border-[#DFD8CE]" />

                    <Link
                      to="/kreiraj-profil"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DFD8CE] bg-white px-4 py-3 text-sm font-semibold text-navy shadow-card transition-colors hover:bg-[#EAE3D9]"
                    >
                      <UserPlus className="h-4 w-4 text-teal" />
                      <span>Kreiraj profil radnika (60s)</span>
                    </Link>

                    <Link
                      to="/objavi-oglas"
                      onClick={() => setMobileOpen(false)}
                      className="mt-1 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-terracotta-hover"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Objavi oglas za sezonu</span>
                    </Link>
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
      <header
        className={`sticky top-0 z-50 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 ${
          isScrolled
            ? 'border-b border-[#E5DFD6] bg-white/92 shadow-[0_1px_12px_rgba(15,42,61,0.05)]'
            : 'border-b border-transparent bg-white/75'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label="Sezonac početna"
            className="inline-flex min-h-[44px] items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <Logo variant="light" showApp size="sm" />
          </Link>

          {/* Center navigation */}
          <nav
            aria-label="Glavna navigacija"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[13px] font-medium transition-colors xl:gap-2 xl:px-3 xl:text-sm ${
                    isActive
                      ? 'bg-navy text-white'
                      : 'text-navy/85 hover:bg-[#F3EFE8] hover:text-navy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.shortLabel ? (
                      <>
                        <span className="lg:inline xl:hidden">{item.shortLabel}</span>
                        <span className="hidden xl:inline">{item.label}</span>
                      </>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {item.isSaved && savedCount > 0 && (
                      <span
                        className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-terracotta-tint text-terracotta'
                        }`}
                      >
                        {savedCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-2 xl:gap-3 lg:flex">
            <Link
              to="/kreiraj-profil"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium text-navy transition-colors hover:bg-[#F3EFE8] xl:px-3.5 xl:text-sm"
            >
              <UserPlus className="h-4 w-4 text-teal" />
              <span>Kreiraj profil</span>
            </Link>
            <Link
              to="/objavi-oglas"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-terracotta px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-terracotta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-navy xl:px-4 xl:py-2.5 xl:text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Objavi oglas</span>
            </Link>
          </div>

          {/* Mobile triggers */}
          <div className="relative z-10 flex items-center gap-2.5 lg:hidden">
            <Link
              to="/sacuvani"
              aria-label={`Sačuvani oglasi (${savedCount})`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy transition-colors hover:bg-[#EAE3D9]"
            >
              <Bookmark className="h-4 w-4" />
              {savedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-terracotta px-1 text-[11px] font-bold text-white ring-2 ring-white tabular-nums">
                  {savedCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Otvori meni"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy transition-colors hover:bg-[#EAE3D9] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileDrawer}
    </>
  );
};
