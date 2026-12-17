import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CustomSelect } from '../components/CustomSelect';
import { JobCard } from '../components/JobCard';
import { BRAND } from '../config/brand';
import { useAppData } from '../context/AppDataContext';
import { POSITION_CATEGORY_MAP, POSITIONS } from '../data/positions';
import { REGIONS } from '../data/regions';
import type {
  AccommodationType,
  CountryCode,
  Job,
  JobPackageType,
  PermitStatus,
  PositionName,
  RegionSlug,
  RegistrationType,
} from '../data/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';

const STEPS = [
  { id: 1, title: 'Firma i kontakt' },
  { id: 2, title: 'Posao i satnica' },
  { id: 3, title: 'Plata, smještaj i papiri' },
  { id: 4, title: 'Paket i pregled' },
];

const PACKAGES: {
  id: JobPackageType;
  name: string;
  price: string;
  badge: string;
  desc: string;
}[] = [
  {
    id: 'basic',
    name: 'Osnovni oglas',
    price: 'Besplatno',
    badge: 'Standard',
    desc: 'Standardna objava na listi poslova sa svim transparentnim detaljima i WhatsApp/Viber prijavom.',
  },
  {
    id: 'featured',
    name: 'Istaknuti 30 dana',
    price: 'Promo 0 €',
    badge: 'Preporučeno',
    desc: 'Značka "Istaknuti", prioritet na vrhu pretrage i prikaz na početnoj stranici tokom promo perioda.',
  },
  {
    id: 'urgent',
    name: 'Hitno / Vrh liste',
    price: 'Promo 0 €',
    badge: 'Najbrži odziv',
    desc: 'Crvena značka "Hitno tražimo" + istaknuto mjesto za objekte kojima radnik treba odmah.',
  },
];

export const PostJobPage: React.FC = () => {
  useDocumentTitle('Objavi oglas za poslodavce');
  const { addJob } = useAppData();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedJob, setSubmittedJob] = useState<Job | null>(null);

  // Step 1
  const [employerName, setEmployerName] = useState('');
  const [employerType, setEmployerType] = useState('Restoran / Konoba');
  const [city, setCity] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [employerOib, setEmployerOib] = useState('');

  // Step 2
  const [position, setPosition] = useState<PositionName>('Konobar');
  const [title, setTitle] = useState('');
  const [region, setRegion] = useState<RegionSlug>('srednja-dalmacija');
  const [contractPeriod, setContractPeriod] = useState('1. maj – 15. oktobar 2027');
  const [extensionPossible, setExtensionPossible] = useState(true);
  const [dailyHours, setDailyHours] = useState('8');
  const [weeklyDayOff, setWeeklyDayOff] = useState(true);
  const [description, setDescription] = useState('');
  const [requirementsText, setRequirementsText] = useState(
    'Najmanje 1 sezona iskustva\nOsnovno znanje engleskog jezika\nOdgovornost i timski rad'
  );

  // Step 3
  const [salaryMin, setSalaryMin] = useState('1400');
  const [salaryMax, setSalaryMax] = useState('1700');
  const [hasTips, setHasTips] = useState(true);
  const [tipsInfo, setTipsInfo] = useState('Bakšiš ostaje osoblju u smjeni.');
  const [registrationType, setRegistrationType] = useState<RegistrationType>('full');
  const [permitStatus, setPermitStatus] = useState<PermitStatus>('employer_handles');
  const [visaMedicalCostCovered, setVisaMedicalCostCovered] = useState(true);
  const [travelCostCovered, setTravelCostCovered] = useState(true);
  const [accommodationType, setAccommodationType] = useState<AccommodationType>('free');
  const [accommodationDeduction, setAccommodationDeduction] = useState('120');
  const [personsPerRoom, setPersonsPerRoom] = useState('2');
  const [distanceToWork, setDistanceToWork] = useState('10 min pješke');
  const [hasAcAndWifi, setHasAcAndWifi] = useState(true);
  const [mealsIncluded, setMealsIncluded] = useState(true);
  const [mealsPerDay, setMealsPerDay] = useState('2');
  const [targetCountries, setTargetCountries] = useState<CountryCode[]>(['bih', 'srb', 'mk']);

  // Step 4
  const [packageType, setPackageType] = useState<JobPackageType>('featured');

  const toggleCountry = (code: CountryCode) => {
    setTargetCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const previewJob: Job = useMemo(() => {
    const minVal = Number(salaryMin) || 1200;
    const maxVal = Math.max(minVal, Number(salaryMax) || minVal);
    return {
      id: 'preview-job',
      title: title.trim() || `${position} za sezonu ${BRAND.seasonYear}`,
      position,
      category: POSITION_CATEGORY_MAP[position],
      employerName: employerName.trim() || 'Vaš ugostiteljski objekt',
      employerType: employerType.trim() || 'Restoran / Hotel',
      employerOib: employerOib.trim() || undefined,
      region,
      city: city.trim() || 'Split',
      salaryMin: minVal,
      salaryMax: maxVal,
      tipsInfo: tipsInfo.trim() || 'Po dogovoru u objektu.',
      hasTips,
      registrationType,
      registrationNote:
        registrationType === 'full'
          ? 'Puna prijava na cijeli iznos plate.'
          : 'Prijava na osnovicu + garantovani dodatak.',
      dailyHours: Number(dailyHours) || 8,
      weeklyDayOff,
      hoursNote: weeklyDayOff
        ? `${dailyHours || 8} sati dnevno uz 1 slobodan dan sedmično.`
        : `${dailyHours || 8} sati dnevno po dogovoru.`,
      accommodationType,
      accommodationDeduction:
        accommodationType === 'subsidized' ? Number(accommodationDeduction) || 100 : undefined,
      personsPerRoom: accommodationType === 'none' ? 0 : Number(personsPerRoom) || 2,
      distanceToWork:
        accommodationType === 'none'
          ? 'Bez smještaja'
          : distanceToWork.trim() || 'Blizu objekta',
      hasAcAndWifi,
      accommodationNote:
        accommodationType === 'none'
          ? 'Smještaj nije obezbijeđen.'
          : `Soba za ${personsPerRoom || 2} osobe, ${
              hasAcAndWifi ? 'klima i Wi-Fi uključeni' : 'osnovna oprema'
            }.`,
      mealsIncluded,
      mealsPerDay: mealsIncluded ? Number(mealsPerDay) || 2 : 0,
      permitStatus,
      visaMedicalCostCovered,
      visaMedicalNote: visaMedicalCostCovered
        ? 'Poslodavac snosi troškove radne dozvole i sanitarne.'
        : 'Troškovi pregleda po dogovoru.',
      travelCostCovered,
      travelCostNote: travelCostCovered
        ? 'Poslodavac pokriva ili refundira putni trošak dolaska.'
        : 'Putni trošak dolaska snosi radnik.',
      contractPeriod: contractPeriod.trim() || '1. maj – 15. oktobar 2027',
      extensionPossible,
      targetCountries,
      description:
        description.trim() ||
        'Tražimo pouzdane i motivisane kandidate za rad u ugodnom timu tokom cijele sezone.',
      requirements: requirementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      contactPerson: contactPerson.trim() || 'Voditelj objekta',
      phone: phone.trim() || '+385 91 000 0000',
      whatsapp: phone.trim() || '+385910000000',
      viber: phone.trim() || '+385910000000',
      email: email.trim() || undefined,
      verified: Boolean(employerOib.trim()),
      featured: packageType === 'featured' || packageType === 'urgent',
      urgent: packageType === 'urgent',
      postedAt: '2026-12-17',
      responseTime: 'Odgovor unutar 24h',
      packageType,
      isUserSubmitted: true,
    };
  }, [
    employerName,
    employerType,
    city,
    contactPerson,
    phone,
    email,
    employerOib,
    position,
    title,
    region,
    contractPeriod,
    extensionPossible,
    dailyHours,
    weeklyDayOff,
    description,
    requirementsText,
    salaryMin,
    salaryMax,
    hasTips,
    tipsInfo,
    registrationType,
    permitStatus,
    visaMedicalCostCovered,
    travelCostCovered,
    accommodationType,
    accommodationDeduction,
    personsPerRoom,
    distanceToWork,
    hasAcAndWifi,
    mealsIncluded,
    mealsPerDay,
    targetCountries,
    packageType,
  ]);

  const validateStep = (currentStep: number): boolean => {
    const next: Record<string, string> = {};
    if (currentStep === 1) {
      if (employerName.trim().length < 2) next.employerName = 'Unesite naziv firme ili objekta.';
      if (city.trim().length < 2) next.city = 'Unesite grad ili mjesto rada.';
      if (contactPerson.trim().length < 2) next.contactPerson = 'Unesite ime kontakt osobe.';
      if (phone.replace(/[^\d]/g, '').length < 8) {
        next.phone = 'Unesite ispravan WhatsApp / Viber / telefon broj.';
      }
    }
    if (currentStep === 2) {
      if (title.trim().length < 5) next.title = 'Unesite jasan naslov oglasa (min. 5 znakova).';
      if (contractPeriod.trim().length < 4) next.contractPeriod = 'Navedite okvirni period rada.';
      if (description.trim().length < 20) {
        next.description = 'Napišite kratak opis posla (najmanje 20 znakova).';
      }
    }
    if (currentStep === 3) {
      const minNum = Number(salaryMin);
      const maxNum = Number(salaryMax);
      if (!minNum || minNum < 700) next.salaryMin = 'Minimalna neto plata mora biti najmanje 700 €.';
      if (!maxNum || maxNum < minNum) {
        next.salaryMax = 'Maksimalna plata ne može biti manja od minimalne.';
      }
      if (targetCountries.length === 0) {
        next.targetCountries = 'Odaberite najmanje jednu zemlju za kandidate.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;
    const newJob: Job = {
      ...previewJob,
      id: `oglas-${Date.now()}`,
      postedAt: new Date().toISOString().slice(0, 10),
      status: 'pending',
    };
    await addJob(newJob);
    setSubmittedJob(newJob);
    showToast({
      title: 'Oglas je poslan na provjeru!',
      description: 'Pregledat ćemo podatke firme prije objave u pretrazi (testno u /admin).',
      variant: 'success',
    });
  };

  if (submittedJob) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="rounded-2xl border border-teal-border bg-white p-6 text-center shadow-card sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-tint text-teal">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
            Vaš oglas je poslan na brzu provjeru!
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Kako bismo spriječili lažne oglase i održali puno povjerenje radnika, naš tim ručno
            provjerava podatke firme prije javnog prikaza u pretrazi (u demo režimu možete ga odmah
            odobriti putem <Link to="/admin" className="font-semibold text-terracotta underline">/admin</Link> panela).
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-sand bg-limestone px-4 py-2.5 text-xs font-semibold text-navy">
            <ShieldCheck className="h-4 w-4 text-teal" />
            <span>Kandidati će vam se javljati direktno na: {submittedJob.phone}</span>
          </div>

          <div className="mx-auto mt-8 max-w-md text-left">
            <JobCard job={submittedJob} />
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={`/poslovi/${submittedJob.id}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
            >
              <span>Otvori objavljeni oglas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/radnici"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-sand bg-limestone px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
            >
              Pogledaj Bazu radnika
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = (step / STEPS.length) * 100;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-tint px-3 py-1 text-xs font-semibold text-terracotta">
          <Sparkles className="h-3.5 w-3.5" />
          Besplatna promo objava za sezonu {BRAND.seasonYear}
        </span>
        <h1 className="mt-2.5 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
          Objavi oglas za sezonske radnike
        </h1>
        <p className="mt-2 text-sm text-muted">
          Popunite 4 kratka koraka s jasnim uslovima. Transparentni oglasi dobijaju do 3× više
          ozbiljnih prijava.
        </p>
      </div>

      {/* Stepper & Progress */}
      <div className="mt-8 rounded-2xl border border-sand bg-white p-4 shadow-card sm:p-5">
        <div className="flex items-center justify-between text-xs font-semibold text-muted tabular-nums">
          <span>
            Korak {step} od {STEPS.length}:{' '}
            <strong className="text-navy">{STEPS[step - 1].title}</strong>
          </span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-limestone-inset">
          <motion.div
            className="h-full rounded-full bg-terracotta"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.25 }}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((item) => {
            const active = step === item.id;
            const done = step > item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id < step) setStep(item.id);
                }}
                disabled={item.id > step}
                className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-navy bg-navy text-white'
                    : done
                    ? 'border-teal-border bg-teal-tint text-teal'
                    : 'border-sand bg-limestone text-muted'
                }`}
              >
                <span className="tabular-nums">{item.id}.</span>
                <span className="truncate">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Steps */}
      <form onSubmit={handlePublish} noValidate className="mt-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5 rounded-2xl border border-sand bg-white p-5 shadow-card sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-navy">
                1. Podaci o firmi i kontaktu
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-emp" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Naziv firme ili objekta *
                  </label>
                  <input
                    id="p-emp"
                    type="text"
                    value={employerName}
                    onChange={(e) => setEmployerName(e.target.value)}
                    placeholder="npr. Konoba Lanterna"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.employerName && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.employerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-type" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Tip objekta
                  </label>
                  <input
                    id="p-type"
                    type="text"
                    value={employerType}
                    onChange={(e) => setEmployerType(e.target.value)}
                    placeholder="npr. Boutique hotel 4*, Beach bar..."
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="p-city" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Grad / Mjesto rada *
                  </label>
                  <input
                    id="p-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="npr. Makarska, Rovinj, Dubrovnik..."
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-contact" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Kontakt osoba *
                  </label>
                  <input
                    id="p-contact"
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Ime i prezime"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.contactPerson && (
                    <p className="mt-1 text-xs font-medium text-terracotta">
                      {errors.contactPerson}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    WhatsApp / Viber / Telefon *
                  </label>
                  <input
                    id="p-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+385 91 000 0000"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-email" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Email (opcionalno)
                  </label>
                  <input
                    id="p-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="posao@objekt.hr"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="p-oib" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    OIB firme (opcionalno — donosi značku Provjeren poslodavac)
                  </label>
                  <input
                    id="p-oib"
                    type="text"
                    inputMode="numeric"
                    value={employerOib}
                    onChange={(e) => setEmployerOib(e.target.value)}
                    placeholder="11 cifara (npr. 12345678901)"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  <span>Dalje: Detalji posla</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5 rounded-2xl border border-sand bg-white p-5 shadow-card sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-navy">
                2. Detalji posla i radnog vremena
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-pos" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Pozicija *
                  </label>
                  <div className="mt-1.5">
                    <CustomSelect
                      id="p-pos"
                      ariaLabel="Pozicija"
                      value={position}
                      onChange={(val) => setPosition(val)}
                      leftIcon={<Briefcase className="h-4 w-4" />}
                      options={POSITIONS.map((pos) => ({ value: pos.name, label: pos.label }))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-reg" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Regija *
                  </label>
                  <div className="mt-1.5">
                    <CustomSelect
                      id="p-reg"
                      ariaLabel="Regija"
                      value={region}
                      onChange={(val) => setRegion(val)}
                      leftIcon={<MapPin className="h-4 w-4" />}
                      options={REGIONS.map((item) => ({ value: item.slug, label: item.name }))}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="p-title" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Naslov oglasa *
                  </label>
                  <input
                    id="p-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="npr. Konobar / Konobarica s iskustvom na terasi uz more"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-period" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Period rada *
                  </label>
                  <input
                    id="p-period"
                    type="text"
                    value={contractPeriod}
                    onChange={(e) => setContractPeriod(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.contractPeriod && (
                    <p className="mt-1 text-xs font-medium text-terracotta">
                      {errors.contractPeriod}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-hours" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Radni sati dnevno
                  </label>
                  <input
                    id="p-hours"
                    type="number"
                    min={4}
                    max={12}
                    step={0.5}
                    value={dailyHours}
                    onChange={(e) => setDailyHours(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2.5 text-sm font-medium text-navy">
                  <span>1 slobodan dan sedmično</span>
                  <input
                    type="checkbox"
                    checked={weeklyDayOff}
                    onChange={(e) => setWeeklyDayOff(e.target.checked)}
                    className="h-5 w-5 rounded border-sand accent-terracotta"
                  />
                </label>

                <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2.5 text-sm font-medium text-navy">
                  <span>Mogućnost produženja ugovora</span>
                  <input
                    type="checkbox"
                    checked={extensionPossible}
                    onChange={(e) => setExtensionPossible(e.target.checked)}
                    className="h-5 w-5 rounded border-sand accent-terracotta"
                  />
                </label>
              </div>

              <div>
                <label htmlFor="p-desc" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Opis posla i radne atmosfere *
                </label>
                <textarea
                  id="p-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Opišite vrstu objekta, broj mjesta, tim i glavne zadatke..."
                  className="mt-1.5 w-full rounded-xl border border-sand bg-limestone p-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                />
                {errors.description && (
                  <p className="mt-1 text-xs font-medium text-terracotta">{errors.description}</p>
                )}
              </div>

              <div>
                <label htmlFor="p-req" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Zahtjevi (jedan po liniji)
                </label>
                <textarea
                  id="p-req"
                  rows={3}
                  value={requirementsText}
                  onChange={(e) => setRequirementsText(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sand bg-limestone p-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sand bg-limestone px-4 py-2.5 text-sm font-semibold text-navy"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Nazad
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  <span>Dalje: Plata i smještaj</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5 rounded-2xl border border-sand bg-white p-5 shadow-card sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-navy">
                3. Plata, smještaj i radne dozvole
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="p-smin" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Neto plata od (€) *
                  </label>
                  <input
                    id="p-smin"
                    type="number"
                    min={700}
                    step={50}
                    value={salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.salaryMin && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.salaryMin}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-smax" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Neto plata do (€) *
                  </label>
                  <input
                    id="p-smax"
                    type="number"
                    min={700}
                    step={50}
                    value={salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                  />
                  {errors.salaryMax && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.salaryMax}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="p-regtype" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Tip prijave
                  </label>
                  <div className="mt-1.5">
                    <CustomSelect
                      id="p-regtype"
                      ariaLabel="Tip prijave"
                      value={registrationType}
                      onChange={(val) => setRegistrationType(val)}
                      leftIcon={<ShieldCheck className="h-4 w-4" />}
                      options={[
                        { value: 'full', label: 'Puna prijava' },
                        { value: 'base_plus_bonus', label: 'Osnovica + dodatak' },
                      ]}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-tips" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Informacija o bakšišu / stimulaciji
                  </label>
                  <input
                    id="p-tips"
                    type="text"
                    value={tipsInfo}
                    onChange={(e) => setTipsInfo(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>

                <label className="mt-auto flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2 text-sm font-medium text-navy">
                  <span>Bakšiš / stimulacija postoje</span>
                  <input
                    type="checkbox"
                    checked={hasTips}
                    onChange={(e) => setHasTips(e.target.checked)}
                    className="h-5 w-5 rounded border-sand accent-terracotta"
                  />
                </label>
              </div>

              {/* Smještaj i hrana */}
              <div className="grid grid-cols-1 gap-4 border-t border-sand pt-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-acc" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Smještaj
                  </label>
                  <div className="mt-1.5">
                    <CustomSelect
                      id="p-acc"
                      ariaLabel="Smještaj"
                      value={accommodationType}
                      onChange={(val) => setAccommodationType(val)}
                      leftIcon={<BedDouble className="h-4 w-4" />}
                      options={[
                        { value: 'free', label: 'Besplatan smještaj' },
                        { value: 'subsidized', label: 'Subvencionisan smještaj' },
                        { value: 'none', label: 'Bez smještaja' },
                      ]}
                    />
                  </div>
                </div>

                {accommodationType === 'subsidized' && (
                  <div>
                    <label htmlFor="p-ded" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Mjesečni odbitak (€)
                    </label>
                    <input
                      id="p-ded"
                      type="number"
                      value={accommodationDeduction}
                      onChange={(e) => setAccommodationDeduction(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {accommodationType !== 'none' && (
                  <>
                    <div>
                      <label htmlFor="p-ppr" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                        Broj osoba u sobi
                      </label>
                      <input
                        id="p-ppr"
                        type="number"
                        min={1}
                        max={4}
                        value={personsPerRoom}
                        onChange={(e) => setPersonsPerRoom(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy tabular-nums focus:border-navy focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="p-dist" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                        Udaljenost od posla
                      </label>
                      <input
                        id="p-dist"
                        type="text"
                        value={distanceToWork}
                        onChange={(e) => setDistanceToWork(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-sand bg-limestone px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2 text-sm font-medium text-navy">
                  <span>Klima i Wi-Fi u smještaju</span>
                  <input
                    type="checkbox"
                    checked={hasAcAndWifi}
                    onChange={(e) => setHasAcAndWifi(e.target.checked)}
                    className="h-5 w-5 rounded border-sand accent-terracotta"
                  />
                </label>

                <div className="flex items-center gap-3">
                  <label className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2 text-sm font-medium text-navy">
                    <span>Hrana uključena</span>
                    <input
                      type="checkbox"
                      checked={mealsIncluded}
                      onChange={(e) => setMealsIncluded(e.target.checked)}
                      className="h-5 w-5 rounded border-sand accent-terracotta"
                    />
                  </label>
                  {mealsIncluded && (
                    <input
                      type="number"
                      min={1}
                      max={3}
                      aria-label="Broj obroka dnevno"
                      value={mealsPerDay}
                      onChange={(e) => setMealsPerDay(e.target.value)}
                      className="min-h-[44px] w-20 rounded-xl border border-sand bg-limestone px-3 text-center text-sm font-semibold text-navy tabular-nums"
                    />
                  )}
                </div>
              </div>

              {/* Papiri i ciljane zemlje */}
              <div className="space-y-4 border-t border-sand pt-5">
                <div>
                  <label htmlFor="p-perm" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Status radne dozvole
                  </label>
                  <div className="mt-1.5">
                    <CustomSelect
                      id="p-perm"
                      ariaLabel="Status radne dozvole"
                      value={permitStatus}
                      onChange={(val) => setPermitStatus(val)}
                      leftIcon={<FileCheck2 className="h-4 w-4" />}
                      options={[
                        { value: 'employer_handles', label: 'Poslodavac sređuje radnu dozvolu' },
                        { value: 'eu_required', label: 'Potrebni EU papiri' },
                        { value: 'student', label: 'Student servis / sezonski ugovor' },
                      ]}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2 text-sm font-medium text-navy">
                    <span>Poslodavac snosi trošak papira/liječničkog</span>
                    <input
                      type="checkbox"
                      checked={visaMedicalCostCovered}
                      onChange={(e) => setVisaMedicalCostCovered(e.target.checked)}
                      className="h-5 w-5 rounded border-sand accent-terracotta"
                    />
                  </label>

                  <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-sand bg-limestone px-4 py-2 text-sm font-medium text-navy">
                    <span>Plaćen putni trošak dolaska</span>
                    <input
                      type="checkbox"
                      checked={travelCostCovered}
                      onChange={(e) => setTravelCostCovered(e.target.checked)}
                      className="h-5 w-5 rounded border-sand accent-terracotta"
                    />
                  </label>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Ciljane zemlje za kandidate *
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(
                      [
                        { code: 'bih', label: 'Bosna i Hercegovina' },
                        { code: 'srb', label: 'Srbija' },
                        { code: 'mk', label: 'Sjeverna Makedonija' },
                      ] as const
                    ).map((item) => {
                      const active = targetCountries.includes(item.code);
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => toggleCountry(item.code)}
                          className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-teal bg-teal-tint text-teal'
                              : 'border-sand bg-limestone text-navy'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.targetCountries && (
                    <p className="mt-1.5 text-xs font-medium text-terracotta">
                      {errors.targetCountries}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sand bg-limestone px-4 py-2.5 text-sm font-semibold text-navy"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Nazad
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  <span>Dalje: Paket i pregled</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
            >
              <div className="space-y-4 rounded-2xl border border-sand bg-white p-5 shadow-card sm:p-6 lg:col-span-6">
                <h2 className="font-display text-xl font-bold text-navy">
                  4. Odaberite paket objave
                </h2>

                <div className="space-y-3">
                  {PACKAGES.map((pkg) => {
                    const active = packageType === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setPackageType(pkg.id)}
                        className={`w-full rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-terracotta bg-terracotta-tint/45 ring-1 ring-terracotta'
                            : 'border-sand bg-limestone hover:border-navy/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-display text-base font-bold text-navy">
                            {pkg.id === 'urgent' && <Flame className="h-4 w-4 text-terracotta" />}
                            {pkg.name}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-terracotta tabular-nums border border-sand">
                            {pkg.price}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">{pkg.desc}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-sand bg-limestone px-4 py-2.5 text-sm font-semibold text-navy"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Nazad
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Objavi oglas odmah</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Pregled oglasa uživo
                  </span>
                  <span className="text-xs font-medium text-teal">Ovako ga vide radnici</span>
                </div>
                <JobCard job={previewJob} previewMode />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
};
