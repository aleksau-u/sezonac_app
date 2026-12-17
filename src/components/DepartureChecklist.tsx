import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Handshake,
  Luggage,
  RotateCcw,
} from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { dataService } from '../services/dataService';

interface ChecklistItem {
  id: string;
  label: string;
}

interface ChecklistGroup {
  id: 'documents' | 'agreement' | 'travel';
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: ChecklistItem[];
}

const DEPARTURE_GROUPS: ChecklistGroup[] = [
  {
    id: 'documents',
    title: 'Dokumenti i papiri',
    subtitle: 'Pripremite i provjerite prije prelaska granice',
    icon: FileCheck2,
    items: [
      { id: 'dep-doc-passport', label: 'Važeći pasoš' },
      {
        id: 'dep-doc-criminal-record',
        label: 'Uvjerenje o nekažnjavanju (prevedeno/apostille po potrebi)',
      },
      {
        id: 'dep-doc-diploma',
        label: 'Diploma / potvrda o iskustvu (ako traži poslodavac)',
      },
      { id: 'dep-doc-contract', label: 'Kopija ugovora / radne dozvole' },
      {
        id: 'dep-doc-insurance',
        label: 'Zdravstveno / putno osiguranje za put',
      },
    ],
  },
  {
    id: 'agreement',
    title: 'Dogovor prije polaska',
    subtitle: 'Sve uslove potvrdite napismeno na WhatsApp/Viber',
    icon: Handshake,
    items: [
      {
        id: 'dep-agr-salary',
        label: 'Potvrđena neto plata i dan isplate',
      },
      {
        id: 'dep-agr-room',
        label: 'Slike smještaja i broj osoba u sobi',
      },
      {
        id: 'dep-agr-travel-permit',
        label: 'Potvrđeno ko snosi putne troškove i radnu dozvolu',
      },
    ],
  },
  {
    id: 'travel',
    title: 'Praktično za put',
    subtitle: 'Sitnice koje olakšavaju prve dane na obali',
    icon: Luggage,
    items: [
      {
        id: 'dep-trv-cash',
        label: 'Gotovina (EUR) za prve dvije sedmice',
      },
      {
        id: 'dep-trv-esim',
        label: 'eSIM / roaming opcija za internet',
      },
      {
        id: 'dep-trv-clothes',
        label: 'Osnovna ljetna radna garderoba i udobna obuća',
      },
      {
        id: 'dep-trv-extension',
        label: 'Punjač / produžni kabal (uvijek dobro dođe u sezonskoj sobi)',
      },
    ],
  },
];

const TOTAL_ITEMS = DEPARTURE_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);

export const DepartureChecklist: React.FC = () => {
  const { showToast } = useToast();
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() =>
    dataService.getDepartureChecklist()
  );
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    documents: true,
    agreement: true,
    travel: true,
  });

  const doneCount = useMemo(
    () =>
      DEPARTURE_GROUPS.reduce(
        (sum, group) =>
          sum + group.items.filter((item) => Boolean(checkedMap[item.id])).length,
        0
      ),
    [checkedMap]
  );

  const percent = TOTAL_ITEMS > 0 ? Math.round((doneCount / TOTAL_ITEMS) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      dataService.setDepartureChecklist(next);
      return next;
    });
  };

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetAll = () => {
    if (doneCount === 0) return;
    setCheckedMap({});
    dataService.setDepartureChecklist({});
    showToast({
      title: 'Ček-lista resetovana',
      description: 'Sve stavke su vraćene na početno stanje.',
      variant: 'info',
    });
  };

  return (
    <section
      aria-labelledby="departure-checklist-heading"
      className="mt-12 border-t border-[#DFD8CE] pt-10"
    >
      {/* Top Progress Header Card */}
      <div className="rounded-2xl border border-[#DFD8CE] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
              <Briefcase className="h-3.5 w-3.5" />
              Čuva se automatski u pregledaču
            </span>
            <h2
              id="departure-checklist-heading"
              className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl"
            >
              Ček-lista pred polazak na sezonu
            </h2>
            <p className="mt-1 text-sm text-muted">
              Označite stavke kako ih pripremate da ništa bitno ne ostane kod kuće.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-center">
            <div className="rounded-xl border border-[#BDDEDD] bg-[#E4F2F1] px-3.5 py-2 text-sm font-bold text-[#146362] tabular-nums">
              {doneCount} / {TOTAL_ITEMS} spremno • {percent}%
            </div>
            <button
              type="button"
              onClick={handleResetAll}
              disabled={doneCount === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-terracotta/40 hover:bg-terracotta-tint hover:text-terracotta disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Poništi sve</span>
            </button>
          </div>
        </div>

        {/* Coastal Teal progress bar */}
        <div className="mt-5">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE3D9]">
            <motion.div
              initial={false}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="h-full rounded-full bg-[#1E7F7E]"
            />
          </div>
          {doneCount === TOTAL_ITEMS && (
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#146362]">
              <CheckCircle2 className="h-4 w-4 text-[#1E7F7E]" />
              Sve stavke su spremne — sretan put i uspješna sezona!
            </p>
          )}
        </div>
      </div>

      {/* 3 Collapsible Checklist Groups */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {DEPARTURE_GROUPS.map((group) => {
          const GroupIcon = group.icon;
          const isOpen = Boolean(openGroups[group.id]);
          const groupDone = group.items.filter((item) => Boolean(checkedMap[item.id])).length;
          const groupTotal = group.items.length;

          return (
            <div
              key={group.id}
              className="overflow-hidden rounded-2xl border border-[#DFD8CE] bg-white shadow-card"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#FAF8F4] sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4F2F1] text-[#146362]">
                    <GroupIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-bold text-navy">
                      {group.title}
                    </h3>
                    <p className="truncate text-xs text-muted">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                      groupDone === groupTotal
                        ? 'bg-[#1E7F7E] text-white'
                        : 'bg-[#F3EFE8] text-navy'
                    }`}
                  >
                    {groupDone}/{groupTotal}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-navy' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 border-t border-[#EAE3D9] p-4 sm:p-5">
                      {group.items.map((item) => {
                        const checked = Boolean(checkedMap[item.id]);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleItem(item.id)}
                            className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${
                              checked
                                ? 'border-[#BDDEDD] bg-[#E4F2F1]/75 text-navy'
                                : 'border-[#DFD8CE] bg-[#FAF8F4] text-navy hover:border-navy/30 hover:bg-white'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                checked
                                  ? 'border-[#1E7F7E] bg-[#1E7F7E] text-white'
                                  : 'border-[#C9C1B6] bg-white'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                            </span>
                            <span
                              className={`leading-snug ${
                                checked ? 'text-navy/65 line-through' : 'font-medium text-navy'
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
