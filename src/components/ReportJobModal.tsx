import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Flag, X } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import type { Job, JobReportReason } from '../data/types';
import { useToast } from '../hooks/useToast';
import { CustomSelect } from './CustomSelect';

interface ReportJobModalProps {
  job: Job | null;
  onClose: () => void;
}

const REASON_OPTIONS: { value: JobReportReason; label: string }[] = [
  { value: 'fake_salary_scam', label: 'Lažna plata / prevara' },
  { value: 'expired', label: 'Oglas je istekao' },
  { value: 'inappropriate', label: 'Neprikladan sadržaj' },
  { value: 'other', label: 'Ostalo' },
];

export const ReportJobModal: React.FC<ReportJobModalProps> = ({ job, onClose }) => {
  const { addReport } = useAppData();
  const { showToast } = useToast();

  const [reason, setReason] = useState<JobReportReason>('fake_salary_scam');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!job) return;
    setReason('fake_salary_scam');
    setComment('');
    setSubmitting(false);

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
  }, [job, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job || submitting) return;
    setSubmitting(true);
    await addReport({
      id: `report-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      employerName: job.employerName,
      reason,
      comment: comment.trim() || undefined,
      status: 'open',
      createdAt: new Date().toISOString(),
    });
    showToast({
      title: 'Prijava je zabilježena',
      description: 'Hvala vam — naš tim će provjeriti oglas u najkraćem roku.',
      variant: 'success',
    });
    setSubmitting(false);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/55 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-job-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-drawer"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-tint px-2.5 py-0.5 text-xs font-semibold text-terracotta">
                  <Flag className="h-3.5 w-3.5" />
                  Sigurnosna provjera
                </span>
                <h2
                  id="report-job-title"
                  className="mt-2 font-display text-xl font-bold text-navy"
                >
                  Prijavi oglas
                </h2>
                <p className="mt-0.5 text-xs text-muted line-clamp-1">
                  {job.title} • {job.employerName}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Zatvori prozor prijave"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] text-muted hover:text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="report-reason"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Razlog prijave *
                </label>
                <div className="mt-1.5">
                  <CustomSelect
                    id="report-reason"
                    ariaLabel="Razlog prijave"
                    value={reason}
                    onChange={(val) => setReason(val)}
                    leftIcon={<AlertTriangle className="h-4 w-4" />}
                    options={REASON_OPTIONS}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="report-comment"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Kratak komentar (opcionalno)
                </label>
                <textarea
                  id="report-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Napišite ukratko šta nije u redu (npr. drugačija plata na razgovoru, traže novac unaprijed...)"
                  className="mt-1.5 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] p-3 text-sm text-navy placeholder:text-muted/75 focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-2 text-sm font-semibold text-navy hover:bg-[#EAE3D9]"
                >
                  Otkaži
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] rounded-xl bg-terracotta px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover disabled:opacity-60"
                >
                  {submitting ? 'Slanje...' : 'Pošalji prijavu'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
