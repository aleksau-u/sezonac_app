import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BellRing, Bookmark, Briefcase, MapPin, Search, Trash2 } from 'lucide-react';
import { CustomSelect } from '../components/CustomSelect';
import { JobCard } from '../components/JobCard';
import { useAppData } from '../context/AppDataContext';
import { POSITIONS } from '../data/positions';
import { REGIONS, REGION_MAP } from '../data/regions';
import type { JobAlertSubscription, PositionName, RegionSlug } from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useToast } from '../hooks/useToast';

export const SavedJobsPage: React.FC = () => {
  useDocumentTitle('Sačuvani oglasi i dojava');
  const { jobs, alerts, addAlert, removeAlert } = useAppData();
  const { savedIds, removeSaved } = useSavedJobs();
  const { showToast } = useToast();

  const [alertRegion, setAlertRegion] = useState<RegionSlug | 'sve'>('sve');
  const [alertPosition, setAlertPosition] = useState<PositionName | 'sve'>('sve');
  const [alertChannel, setAlertChannel] = useState<'whatsapp' | 'viber' | 'email'>('whatsapp');
  const [alertContact, setAlertContact] = useState('');
  const [alertError, setAlertError] = useState('');

  const savedJobs = useMemo(
    () => jobs.filter((job) => savedIds.includes(job.id)),
    [jobs, savedIds]
  );

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = alertContact.trim();
    if (alertChannel === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
        setAlertError('Unesite ispravnu email adresu.');
        return;
      }
    } else if (cleaned.replace(/[^\d]/g, '').length < 8) {
      setAlertError('Unesite ispravan WhatsApp ili Viber broj telefona.');
      return;
    }

    setAlertError('');
    const newAlert: JobAlertSubscription = {
      id: `alert-${Date.now()}`,
      region: alertRegion,
      position: alertPosition,
      channel: alertChannel,
      contact: cleaned,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addAlert(newAlert);
    setAlertContact('');
    showToast({
      title: 'Dojava aktivirana!',
      description: 'Javićemo vam čim stigne novi provjereni oglas po vašoj mjeri.',
      variant: 'success',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Saved Jobs Column */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DFD8CE] pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                Vaša lista favorita
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
                Sačuvani oglasi ({savedJobs.length})
              </h1>
            </div>
            <Link
              to="/poslovi"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-terracotta"
            >
              <span>Istraži sve poslove</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {savedJobs.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {savedJobs.map((job) => (
                <div key={job.id} className="space-y-2">
                  <JobCard job={job} />
                  <button
                    type="button"
                    onClick={() => {
                      removeSaved(job.id);
                      showToast({
                        title: 'Oglas uklonjen',
                        description: `${job.position} (${job.city}) je uklonjen iz sačuvanih.`,
                        variant: 'info',
                      });
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:bg-terracotta-tint hover:text-terracotta"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Ukloni sa liste
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-sand bg-white p-8 text-center shadow-card sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-limestone-inset text-navy">
                <Bookmark className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-navy">
                Nemate još sačuvanih oglasa
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                Kliknite ikonu za čuvanje na bilo kojem oglasu kako biste ih kasnije uporedili i
                odabrali najbolju ponudu za sezonu.
              </p>
              <Link
                to="/poslovi"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                <Search className="h-4 w-4" />
                <span>Pretraži poslove</span>
              </Link>
            </div>
          )}
        </div>

        {/* Dojava za nove oglase card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-card">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta-tint text-terracotta">
                <BellRing className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy">
                  Dojava za nove oglase
                </h2>
                <p className="text-xs text-muted">Bez naloga i bez spama</p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              Odaberite regiju i poziciju, a mi ćemo vam poslati obavijest čim provjeren poslodavac
              objavi novu ponudu.
            </p>

            <form onSubmit={handleAlertSubmit} noValidate className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="al-reg" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Regija
                </label>
                <div className="mt-1.5">
                  <CustomSelect
                    id="al-reg"
                    ariaLabel="Regija za dojavu"
                    value={alertRegion}
                    onChange={(val) => setAlertRegion(val)}
                    leftIcon={<MapPin className="h-4 w-4" />}
                    options={[
                      { value: 'sve' as RegionSlug | 'sve', label: 'Sve regije u Hrvatskoj' },
                      ...REGIONS.map((item) => ({ value: item.slug, label: item.shortName })),
                    ]}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="al-pos" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Pozicija
                </label>
                <div className="mt-1.5">
                  <CustomSelect
                    id="al-pos"
                    ariaLabel="Pozicija za dojavu"
                    value={alertPosition}
                    onChange={(val) => setAlertPosition(val)}
                    leftIcon={<Briefcase className="h-4 w-4" />}
                    options={[
                      { value: 'sve' as PositionName | 'sve', label: 'Sve pozicije' },
                      ...POSITIONS.map((pos) => ({ value: pos.name, label: pos.label })),
                    ]}
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Kanal dojave
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'whatsapp', label: 'WhatsApp' },
                      { id: 'viber', label: 'Viber' },
                      { id: 'email', label: 'Email' },
                    ] as const
                  ).map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setAlertChannel(ch.id)}
                      className={`min-h-[40px] rounded-xl border text-xs font-semibold transition-colors ${
                        alertChannel === ch.id
                          ? 'border-navy bg-navy text-white'
                          : 'border-sand bg-limestone text-navy'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="al-contact" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  {alertChannel === 'email' ? 'Vaša email adresa' : 'Vaš broj telefona'}
                </label>
                <input
                  id="al-contact"
                  type={alertChannel === 'email' ? 'email' : 'tel'}
                  value={alertContact}
                  onChange={(e) => setAlertContact(e.target.value)}
                  placeholder={
                    alertChannel === 'email' ? 'ime@email.com' : '+387 61 234 567'
                  }
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                />
                {alertError && (
                  <p className="mt-1 text-xs font-medium text-terracotta">{alertError}</p>
                )}
              </div>

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                Aktiviraj besplatnu dojavu
              </button>
            </form>

            {alerts.length > 0 && (
              <div className="mt-5 border-t border-sand pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Aktivne dojave ({alerts.length})
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {alerts.map((al) => (
                    <li
                      key={al.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-sand bg-limestone p-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-navy">
                          {al.position === 'sve' ? 'Sve pozicije' : al.position} •{' '}
                          {al.region === 'sve'
                            ? 'Sve regije'
                            : REGION_MAP[al.region]?.shortName ?? al.region}
                        </p>
                        <p className="truncate text-muted tabular-nums">
                          {al.channel.toUpperCase()}: {al.contact}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          removeAlert(al.id);
                          showToast({
                            title: 'Dojava uklonjena',
                            variant: 'info',
                          });
                        }}
                        aria-label="Obriši dojavu"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-terracotta-tint hover:text-terracotta"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
