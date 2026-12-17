import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck2,
  Globe,
  Lock,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { CustomSelect } from '../components/CustomSelect';
import { PositionDrawer } from '../components/PositionDrawer';
import { WorkerCard } from '../components/WorkerCard';
import { useAppData } from '../context/AppDataContext';
import { REGIONS } from '../data/regions';
import type {
  CountryCode,
  ExperienceLevel,
  PositionName,
  RegionSlug,
  WorkerPermitStatus,
  WorkerProfile,
} from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';

const LANGUAGE_CHOICES = [
  'Engleski (A2/B1)',
  'Engleski (B2/C1)',
  'Njemački',
  'Italijanski',
  'Ruski',
];

const SKILL_CHOICES = [
  'B kategorija',
  'POS kasa',
  'Kokteli i kafa',
  'À la carte posluživanje',
  'Roštilj & topla linija',
  'Booking / recepcija',
  'Spasilačka licenca',
];

const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  none: 'Bez iskustva (prva sezona)',
  '1-2': '1–2 sezone iskustva',
  '3+': '3+ sezone iskustva',
};

export const CreateProfilePage: React.FC = () => {
  useDocumentTitle('Kreiraj brzi profil radnika');
  const { addWorker } = useAppData();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [age, setAge] = useState('25');
  const [country, setCountry] = useState<CountryCode>('bih');
  const [city, setCity] = useState('');
  const [desiredPositions, setDesiredPositions] = useState<PositionName[]>(['Konobar']);
  const [experience, setExperience] = useState<ExperienceLevel>('1-2');
  const [permitStatus, setPermitStatus] = useState<WorkerPermitStatus>('needs_permit');
  const [availableFrom, setAvailableFrom] = useState('01.05.2027.');
  const [availableTo, setAvailableTo] = useState('15.10.2027.');
  const [preferredRegions, setPreferredRegions] = useState<RegionSlug[]>([
    'srednja-dalmacija',
    'juzna-dalmacija',
  ]);
  const [minNetSalary, setMinNetSalary] = useState('1350');
  const [languages, setLanguages] = useState<string[]>(['Engleski (B2/C1)']);
  const [skills, setSkills] = useState<string[]>(['POS kasa']);
  const [bio, setBio] = useState('');
  const [phone, setPhone] = useState('');
  const [hidePhoneForUnverified, setHidePhoneForUnverified] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedWorker, setSubmittedWorker] = useState<WorkerProfile | null>(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const toggleItem = <T extends string>(
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    item: T
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const previewWorker: WorkerProfile = useMemo(
    () => ({
      id: 'preview-worker',
      name: name.trim() || 'Amir K.',
      age: Number(age) || 25,
      country,
      city: city.trim() || 'Mostar',
      desiredPositions,
      experience,
      experienceSeasonsLabel: EXPERIENCE_LABELS[experience],
      permitStatus,
      availableFrom: availableFrom.trim() || '01.05.2027.',
      availableTo: availableTo.trim() || '15.10.2027.',
      preferredRegions,
      minNetSalary: Number(minNetSalary) || 1200,
      languages,
      skills,
      bio:
        bio.trim() ||
        'Komunikativan i odgovoran radnik spreman za cijelu ljetnu sezonu uz more.',
      phone: phone.trim() || '+387 61 000 000',
      hidePhoneForUnverified,
      createdAt: '2026-12-17',
    }),
    [
      name,
      age,
      country,
      city,
      desiredPositions,
      experience,
      permitStatus,
      availableFrom,
      availableTo,
      preferredRegions,
      minNetSalary,
      languages,
      skills,
      bio,
      phone,
      hidePhoneForUnverified,
    ]
  );

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Unesite ime ili inicijale (npr. Emir H.).';
    const ageNum = Number(age);
    if (!ageNum || ageNum < 18 || ageNum > 70) {
      next.age = 'Godine moraju biti između 18 i 70.';
    }
    if (city.trim().length < 2) next.city = 'Unesite grad iz kojeg dolazite.';
    if (desiredPositions.length === 0) {
      next.desiredPositions = 'Odaberite najmanje jednu željenu poziciju.';
    }
    if (preferredRegions.length === 0) {
      next.preferredRegions = 'Odaberite najmanje jednu željenu regiju.';
    }
    const salaryNum = Number(minNetSalary);
    if (!salaryNum || salaryNum < 700) {
      next.minNetSalary = 'Unesite realnu minimalnu neto platu u EUR (min. 700 €).';
    }
    if (bio.trim().length < 15) {
      next.bio = 'Napišite barem jednu do dvije rečenice o svom iskustvu.';
    }
    if (phone.replace(/[^\d]/g, '').length < 8) {
      next.phone = 'Unesite ispravan WhatsApp / Viber broj s pozivnim (+387, +381, +389...).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast({
        title: 'Provjerite označena polja',
        description: 'Molimo dopunite obavezne podatke prije objave kartice.',
        variant: 'warning',
      });
      return;
    }

    const created: WorkerProfile = {
      ...previewWorker,
      id: `radnik-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addWorker(created);
    setSubmittedWorker(created);
    showToast({
      title: 'Profil objavljen u Bazi radnika!',
      description: 'Vaša kartica je odmah vidljiva poslodavcima na platformi.',
      variant: 'success',
    });
  };

  if (submittedWorker) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="rounded-2xl border border-teal-border bg-white p-6 text-center shadow-card sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-tint text-teal">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
            Vaša kartica je aktivna u Bazi radnika!
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Poslodavci iz Hrvatske već mogu vidjeti vaš profil i javiti vam se direktno na broj{' '}
            <strong className="text-navy tabular-nums">{submittedWorker.phone}</strong>.
          </p>

          <div className="mx-auto mt-8 max-w-md text-left">
            <WorkerCard worker={submittedWorker} previewMode />
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/radnici"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              <span>Pogledaj Bazu radnika</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/poslovi"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-sand bg-limestone px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
            >
              Pretraži otvorene poslove
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-border bg-teal-tint px-3 py-1 text-xs font-semibold text-teal">
          <Sparkles className="h-3.5 w-3.5" />
          Gotovo za 60 sekundi • Bez lozinke i PDF CV-a
        </span>
        <h1 className="mt-2.5 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
          Kreiraj brzu karticu radnika
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Ostavi osnovne podatke o iskustvu, papirima i željenoj plati kako bi ti se provjereni
          poslodavci javili direktno na WhatsApp ili Viber.
        </p>
      </div>

      {/* Mobile live preview toggle */}
      <div className="mt-5 lg:hidden">
        <button
          type="button"
          onClick={() => setShowMobilePreview((v) => !v)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2 text-sm font-semibold text-navy"
        >
          <Eye className="h-4 w-4 text-terracotta" />
          <span>{showMobilePreview ? 'Sakrij pregled kartice' : 'Pogledaj kako kartica izgleda'}</span>
        </button>
        {showMobilePreview && (
          <div className="mt-4">
            <WorkerCard worker={previewWorker} previewMode />
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border border-sand bg-white p-5 shadow-card sm:p-8 lg:col-span-7"
        >
          {/* Osnovni podaci */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="w-name" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Ime ili inicijali *
              </label>
              <input
                id="w-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="npr. Emir H."
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-terracotta">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="w-age" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Godine *
              </label>
              <input
                id="w-age"
                type="number"
                min={18}
                max={70}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
              />
              {errors.age && <p className="mt-1 text-xs font-medium text-terracotta">{errors.age}</p>}
            </div>

            <div>
              <label htmlFor="w-country" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Zemlja *
              </label>
              <div className="mt-1.5">
                <CustomSelect
                  id="w-country"
                  ariaLabel="Zemlja"
                  value={country}
                  onChange={(val) => setCountry(val)}
                  leftIcon={<Globe className="h-4 w-4" />}
                  options={[
                    { value: 'bih', label: 'Bosna i Hercegovina' },
                    { value: 'srb', label: 'Srbija' },
                    { value: 'mk', label: 'Sjeverna Makedonija' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label htmlFor="w-city" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Grad *
              </label>
              <input
                id="w-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="npr. Banja Luka, Niš, Skoplje..."
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
              />
              {errors.city && <p className="mt-1 text-xs font-medium text-terracotta">{errors.city}</p>}
            </div>
          </div>

          {/* Željene pozicije */}
          <div>
            <label
              htmlFor="w-positions"
              className="block text-xs font-semibold uppercase tracking-wider text-muted"
            >
              Željene pozicije (možete odabrati više) *
            </label>
            <div className="mt-1.5">
              <PositionDrawer
                id="w-positions"
                ariaLabel="Izaberi željene pozicije"
                selected={desiredPositions}
                onChange={setDesiredPositions}
                placeholder="Izaberi željene pozicije..."
                applyLabel="Potvrdi pozicije"
              />
            </div>
            {desiredPositions.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {desiredPositions.map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() =>
                      setDesiredPositions((prev) => prev.filter((item) => item !== pos))
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362] transition-colors hover:border-terracotta hover:bg-terracotta-tint hover:text-terracotta"
                  >
                    <span>{pos}</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            )}
            {errors.desiredPositions && (
              <p className="mt-1.5 text-xs font-medium text-terracotta">
                {errors.desiredPositions}
              </p>
            )}
          </div>

          {/* Iskustvo & Papiri */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="w-exp" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Sezonsko iskustvo *
              </label>
              <div className="mt-1.5">
                <CustomSelect
                  id="w-exp"
                  ariaLabel="Sezonsko iskustvo"
                  value={experience}
                  onChange={(val) => setExperience(val)}
                  leftIcon={<Sparkles className="h-4 w-4" />}
                  options={[
                    { value: 'none', label: 'Bez iskustva (prva sezona)' },
                    { value: '1-2', label: '1–2 sezone iskustva' },
                    { value: '3+', label: '3+ sezone iskustva' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label htmlFor="w-permit" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Status papira *
              </label>
              <div className="mt-1.5">
                <CustomSelect
                  id="w-permit"
                  ariaLabel="Status papira"
                  value={permitStatus}
                  onChange={(val) => setPermitStatus(val)}
                  leftIcon={<FileCheck2 className="h-4 w-4" />}
                  options={[
                    { value: 'needs_permit', label: 'Potrebna radna dozvola' },
                    { value: 'eu_passport', label: 'Imam EU pasoš' },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Dostupnost i minimalna plata */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="w-from" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Dostupan od
              </label>
              <input
                id="w-from"
                type="text"
                value={availableFrom}
                onChange={(e) => setAvailableFrom(e.target.value)}
                placeholder="01.05.2027."
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="w-to" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Dostupan do
              </label>
              <input
                id="w-to"
                type="text"
                value={availableTo}
                onChange={(e) => setAvailableTo(e.target.value)}
                placeholder="15.10.2027."
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="w-salary" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Min. neto plata (€) *
              </label>
              <input
                id="w-salary"
                type="number"
                min={700}
                step={50}
                value={minNetSalary}
                onChange={(e) => setMinNetSalary(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
              />
              {errors.minNetSalary && (
                <p className="mt-1 text-xs font-medium text-terracotta">{errors.minNetSalary}</p>
              )}
            </div>
          </div>

          {/* Željene regije */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Željene regije u Hrvatskoj *
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {REGIONS.map((reg) => {
                const selected = preferredRegions.includes(reg.slug);
                return (
                  <button
                    key={reg.slug}
                    type="button"
                    onClick={() => toggleItem(setPreferredRegions, reg.slug)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-teal bg-teal-tint text-teal'
                        : 'border-sand bg-limestone text-navy hover:border-navy/35'
                    }`}
                  >
                    {reg.shortName}
                  </button>
                );
              })}
            </div>
            {errors.preferredRegions && (
              <p className="mt-1.5 text-xs font-medium text-terracotta">
                {errors.preferredRegions}
              </p>
            )}
          </div>

          {/* Jezici & vještine */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Strani jezici
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {LANGUAGE_CHOICES.map((lang) => {
                  const selected = languages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleItem(setLanguages, lang)}
                      className={`min-h-[38px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-navy bg-navy text-white'
                          : 'border-sand bg-limestone text-navy'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Dodatne vještine
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {SKILL_CHOICES.map((skill) => {
                  const selected = skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleItem(setSkills, skill)}
                      className={`min-h-[38px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-navy bg-navy text-white'
                          : 'border-sand bg-limestone text-navy'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kratak opis */}
          <div>
            <label htmlFor="w-bio" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Kratak opis (2–3 rečenice) *
            </label>
            <textarea
              id="w-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Gdje ste radili do sada, šta najbolje znate i kakav smještaj ili smjenu tražite..."
              className="mt-1.5 w-full rounded-xl border border-sand bg-limestone p-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
            />
            {errors.bio && <p className="mt-1 text-xs font-medium text-terracotta">{errors.bio}</p>}
          </div>

          {/* Telefon i privatnost */}
          <div className="space-y-3 border-t border-sand pt-5">
            <div>
              <label htmlFor="w-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                WhatsApp / Viber broj *
              </label>
              <input
                id="w-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="npr. +387 61 234 567 ili +381 64..."
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-terracotta">{errors.phone}</p>
              )}
            </div>

            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-teal-border bg-teal-tint p-3.5">
              <input
                type="checkbox"
                checked={hidePhoneForUnverified}
                onChange={(e) => setHidePhoneForUnverified(e.target.checked)}
                className="mt-0.5 h-5 w-5 rounded border-teal text-teal accent-teal"
              />
              <div>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                  <Lock className="h-4 w-4 text-teal" />
                  Prikaži broj samo provjerenim poslodavcima
                </span>
                <p className="mt-0.5 text-xs text-navy/80">
                  Preporučeno: poslodavac mora unijeti naziv firme prije nego što mu se prikaže vaš
                  broj.
                </p>
              </div>
            </label>
          </div>

          <button
            type="submit"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
          >
            <UserCheck className="h-4 w-4" />
            <span>Objavi moj profil u Bazu radnika</span>
          </button>
        </form>

        {/* Sticky Live Preview (desktop) */}
        <aside className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Pregled uživo
            </span>
            <span className="text-xs font-medium text-teal">Ovako vas vide poslodavci</span>
          </div>
          <WorkerCard worker={previewWorker} previewMode />
        </aside>
      </div>
    </div>
  );
};
