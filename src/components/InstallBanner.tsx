import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { dataService } from '../services/dataService';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => dataService.getInstallDismissed());
  const [isIosSafari, setIsIosSafari] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) {
      setDismissed(true);
      return;
    }

    const ua = window.navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/i.test(ua);
    const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua);
    setIsIosSafari(isIos && isSafari);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  if (dismissed || (!deferredPrompt && !isIosSafari)) {
    return null;
  }

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setDismissed(true);
      dataService.setInstallDismissed(true);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setDismissed(true);
    dataService.setInstallDismissed(true);
  };

  return (
    <div className="border-b border-sand bg-limestone-inset">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-navy">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
            {isIosSafari && !deferredPrompt ? (
              <Share className="h-4 w-4" />
            ) : (
              <Download className="h-4 w-4" />
            )}
          </span>
          <p className="leading-snug">
            <span className="font-semibold">Dodaj {BRAND.domain} na početni ekran:</span>{' '}
            {deferredPrompt ? (
              <span className="text-muted">
                Brzi pristup oglasima i sačuvanim poslovima kao mobilna aplikacija.
              </span>
            ) : (
              <span className="text-muted">
                Pritisnite ikonu <strong className="text-navy">Podijeli</strong> pa odaberite{' '}
                <strong className="text-navy">Dodaj na početni ekran</strong>.
              </span>
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="min-h-[36px] rounded-lg bg-terracotta px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              Instaliraj
            </button>
          )}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Zatvori preporuku za instalaciju"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-sand/60 hover:text-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
