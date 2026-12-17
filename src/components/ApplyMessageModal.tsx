import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type { Job } from '../data/types';
import { useToast } from '../hooks/useToast';
import { buildViberUrl, buildWhatsAppUrl } from '../services/dataService';

export type ApplyChannel = 'whatsapp' | 'viber';

interface ApplyMessageModalProps {
  job: Job | null;
  initialChannel: ApplyChannel;
  onClose: () => void;
}

interface TemplateOption {
  id: 'experience' | 'permit' | 'pair';
  label: string;
  buildText: (job: Job) => string;
}

const MESSAGE_TEMPLATES: TemplateOption[] = [
  {
    id: 'experience',
    label: 'Imam iskustva',
    buildText: (job) =>
      `Pozdrav! Vidio/la sam oglas za ${job.title} (${job.city}) na sezonac.app. Imam iskustva na sličnoj poziciji i slobodan/na sam za dogovor oko sezone. Možete li mi poslati više detalja o uslovima i smještaju?`,
  },
  {
    id: 'permit',
    label: 'Pitanje za radnu dozvolu',
    buildText: (job) =>
      `Pozdrav! Zanima me oglas za ${job.title} (${job.city}) sa sezonac.app. Dolazim izvan EU i zanima me sređujete li radnu dozvolu i smještaj, te kada je planiran početak rada?`,
  },
  {
    id: 'pair',
    label: 'Prijava u paru / društvu',
    buildText: (job) =>
      `Pozdrav! Vidjeli smo oglas za ${job.title} (${job.city}) na sezonac.app. Tražimo posao u paru/društvu i voljeli bismo da čujemo imate li slobodnih pozicija i zajednički smještaj.`,
  },
];

export const ApplyMessageModal: React.FC<ApplyMessageModalProps> = ({
  job,
  initialChannel,
  onClose,
}) => {
  const { showToast } = useToast();
  const [channel, setChannel] = useState<ApplyChannel>(initialChannel);
  const [selectedTemplateId, setSelectedTemplateId] =
    useState<TemplateOption['id']>('experience');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const activeTemplateText = useMemo(() => {
    if (!job) return '';
    const tpl =
      MESSAGE_TEMPLATES.find((item) => item.id === selectedTemplateId) ??
      MESSAGE_TEMPLATES[0];
    return tpl.buildText(job);
  }, [job, selectedTemplateId]);

  useEffect(() => {
    if (!job) return;
    setChannel(initialChannel);
    setSelectedTemplateId('experience');
    setMessage(MESSAGE_TEMPLATES[0].buildText(job));
    setCopied(false);
  }, [job, initialChannel]);

  useEffect(() => {
    if (!job) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [job, onClose]);

  const handleSelectTemplate = (tpl: TemplateOption) => {
    if (!job) return;
    setSelectedTemplateId(tpl.id);
    setMessage(tpl.buildText(job));
    setCopied(false);
  };

  const handleResetTemplate = () => {
    setMessage(activeTemplateText);
    setCopied(false);
  };

  const copyMessageToClipboard = async (silent = false) => {
    const text = message.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
      if (!silent) {
        showToast({
          title: 'Poruka kopirana',
          description: 'Možete je odmah zalijepiti u razgovor s poslodavcem.',
          variant: 'success',
        });
      }
    } catch {
      if (!silent) {
        showToast({
          title: 'Kopiranje nije uspjelo',
          description: 'Označite tekst iznad i kopirajte ga ručno.',
          variant: 'info',
        });
      }
    }
  };

  const handleViberClick = async () => {
    try {
      if (message.trim()) {
        await navigator.clipboard.writeText(message.trim());
      }
    } catch {
      // Ignore clipboard failures on Viber deep link launch
    }
    showToast({
      title: 'Poruka kopirana — zalijepite je u Viber razgovor',
      description: 'Viber aplikacija se otvara sa direktnim kontaktom poslodavca.',
      variant: 'success',
    });
  };

  const isModified = message.trim() !== activeTemplateText.trim();

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {job && (
        <div
          className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-message-modal-title"
        >
          {/* Dark backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F2A3D]/55 backdrop-blur-[2px]"
          />

          {/* Slide-up sheet on mobile, crisp modal on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-[#DFD8CE] bg-white p-5 shadow-drawer sm:max-w-lg sm:rounded-2xl sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F2F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#146362]">
                  <Sparkles className="h-3 w-3" />
                  Brza poruka poslodavcu
                </span>
                <h2
                  id="apply-message-modal-title"
                  className="mt-1.5 font-display text-lg font-bold leading-snug text-navy sm:text-xl"
                >
                  {job.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-muted">
                  {job.employerName} • {job.city} • {job.contactPerson}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Zatvori prozor za poruku"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-navy transition-colors hover:bg-[#EAE3D9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Channel switcher */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] p-1">
              <button
                type="button"
                onClick={() => setChannel('whatsapp')}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-all ${
                  channel === 'whatsapp'
                    ? 'bg-terracotta text-white shadow-sm'
                    : 'text-navy hover:bg-white/60'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel('viber')}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-all ${
                  channel === 'viber'
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-navy hover:bg-white/60'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Viber</span>
              </button>
            </div>

            {/* 3 Ready-to-send Template Chips */}
            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Odaberite šablon poruke
                </span>
                {isModified && (
                  <button
                    type="button"
                    onClick={handleResetTemplate}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Vrati šablon
                  </button>
                )}
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {MESSAGE_TEMPLATES.map((tpl) => {
                  const active = selectedTemplateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[44px] items-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#1E7F7E] bg-[#E4F2F1] text-[#146362]'
                          : 'border-[#DFD8CE] bg-white text-navy hover:border-navy/35 hover:bg-[#F3EFE8]'
                      }`}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable message preview */}
            <div className="mt-4">
              <label
                htmlFor="apply-message-textarea"
                className="block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Tekst poruke (možete izmijeniti prije slanja)
              </label>
              <textarea
                id="apply-message-textarea"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] p-3 text-sm leading-relaxed text-navy focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
              {channel === 'viber' && (
                <p className="mt-1.5 text-xs text-muted">
                  Klikom na Viber dugme kopiraćemo vašu poruku u memoriju kako biste je odmah
                  zalijepili u razgovor.
                </p>
              )}
            </div>

            {/* Footer CTAs */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => copyMessageToClipboard(false)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-[#EAE3D9] sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#1E7F7E]" />
                    <span>Kopirano</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Kopiraj poruku</span>
                  </>
                )}
              </button>

              {channel === 'whatsapp' ? (
                <a
                  href={buildWhatsAppUrl(job.whatsapp, message.trim() || activeTemplateText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pošalji putem WhatsApp-a</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                </a>
              ) : (
                <a
                  href={buildViberUrl(job.viber)}
                  onClick={() => {
                    void handleViberClick();
                    onClose();
                  }}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Otvori Viber razgovor</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
