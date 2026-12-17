import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { WorkerProfile } from '../data/types';
import { useToast } from '../hooks/useToast';
import {
  buildTelUrl,
  buildViberUrl,
  buildWhatsAppUrl,
  getCountryBadge,
} from '../services/dataService';

interface ContactRevealModalProps {
  worker: WorkerProfile | null;
  onClose: () => void;
}

export const ContactRevealModal: React.FC<ContactRevealModalProps> = ({
  worker,
  onClose,
}) => {
  const { showToast } = useToast();
  const [companyName, setCompanyName] = useState('');
  const [oib, setOib] = useState('');
  const [confirmedEmployer, setConfirmedEmployer] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setCompanyName('');
    setOib('');
    setConfirmedEmployer(false);
    setRevealed(false);
    setError('');
  }, [worker?.id]);

  useEffect(() => {
    if (!worker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [worker, onClose]);

  const handleReveal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!worker) return;
    if (worker.hidePhoneForUnverified) {
      if (companyName.trim().length < 2) {
        setError('Unesite naziv vaše firme ili ugostiteljskog objekta.');
        return;
      }
      if (!confirmedEmployer) {
        setError('Potvrdite da kontaktirate kandidata radi konkretnog sezonskog posla.');
        return;
      }
    }
    setError('');
    setRevealed(true);
    showToast({
      title: 'Kontakt otkriven',
      description: `Sada možete kontaktirati kandidata ${worker.name}.`,
      variant: 'success',
    });
  };

  const handleCopyPhone = async () => {
    if (!worker) return;
    try {
      await navigator.clipboard.writeText(worker.phone);
      showToast({
        title: 'Broj kopiran',
        description: worker.phone,
        variant: 'success',
      });
    } catch {
      showToast({
        title: 'Kopiranje nije uspjelo',
        description: 'Označite broj ručno i kopirajte ga.',
        variant: 'warning',
      });
    }
  };

  const prefilledMessage = worker
    ? `Pozdrav ${worker.name}, javljamo se putem platforme Sezonac (sezonac.app)${
        companyName.trim() ? ` ispred objekta ${companyName.trim()}` : ''
      } u vezi posla za poziciju ${worker.desiredPositions[0] || 'sezonskog radnika'}.`
    : '';

  return (
    <AnimatePresence>
      {worker && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/50 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-reveal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-sand bg-white p-6 shadow-drawer"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-border bg-teal-tint px-2.5 py-0.5 text-xs font-semibold text-teal">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Direktan kontakt bez posrednika
                </span>
                <h2
                  id="contact-reveal-title"
                  className="mt-2 font-display text-xl font-bold text-navy"
                >
                  {worker.name} — {worker.city}, {getCountryBadge(worker.country)}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Zatvori prozor"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand bg-limestone text-muted hover:text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!revealed ? (
              <form onSubmit={handleReveal} className="mt-4 space-y-4">
                {worker.hidePhoneForUnverified ? (
                  <>
                    <div className="rounded-xl border border-sand bg-limestone p-3.5 text-xs leading-relaxed text-muted">
                      <p className="flex items-center gap-1.5 font-semibold text-navy">
                        <Lock className="h-3.5 w-3.5 text-teal" />
                        Zaštita privatnosti kandidata
                      </p>
                      <p className="mt-1">
                        Kandidat je uključio zaštitu broja od automatskog prikupljanja. Unesite
                        osnovne podatke vašeg objekta kako biste vidjeli broj.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="reveal-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        Naziv firme ili objekta *
                      </label>
                      <input
                        id="reveal-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="npr. Konoba More Dubrovnik"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reveal-oib"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        OIB firme (opcionalno)
                      </label>
                      <input
                        id="reveal-oib"
                        type="text"
                        inputMode="numeric"
                        value={oib}
                        onChange={(e) => setOib(e.target.value)}
                        placeholder="11 cifara (opcionalno)"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-xl border border-sand bg-limestone p-3 text-xs text-navy">
                      <input
                        type="checkbox"
                        checked={confirmedEmployer}
                        onChange={(e) => setConfirmedEmployer(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-sand accent-terracotta"
                      />
                      <span>
                        Potvrđujem da sam poslodavac i da kontaktiram kandidata radi stvarne
                        ponude sezonskog posla (bez naplate provizije).
                      </span>
                    </label>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed text-muted">
                    Kliknite dugme ispod kako biste prikazali broj telefona i otvorili direktnu
                    WhatsApp ili Viber poruku prema kandidatu.
                  </p>
                )}

                {error && (
                  <p className="rounded-xl bg-terracotta-tint px-3.5 py-2.5 text-xs font-medium text-terracotta">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  Prikaži broj telefona
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-teal-border bg-teal-tint p-3.5">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-teal">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Broj telefona / WhatsApp / Viber
                    </span>
                    <p className="mt-1 font-display text-lg font-bold text-navy tabular-nums">
                      {worker.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-teal-border bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-limestone"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Kopiraj
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <a
                    href={buildWhatsAppUrl(worker.phone, prefilledMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-teal px-3 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={buildViberUrl(worker.phone)}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-navy px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Viber
                  </a>
                  <a
                    href={buildTelUrl(worker.phone)}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sand bg-limestone px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
                  >
                    <Phone className="h-4 w-4" />
                    Pozovi
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
