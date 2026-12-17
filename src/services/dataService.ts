/**
 * Supabase-ready sloj za pristup podacima (sezonac.app).
 *
 * Trenutno koristi localStorage adapter (uz inicijalni seed iz src/data/) kako bi demo
 * radio potpuno samostalno bez vanjskog servera.
 *
 * Za prelazak na Supabase u produkciji:
 * 1. Pokrenite supabase/schema.sql u Supabase SQL Editoru.
 * 2. Postavite VITE_SUPABASE_URL i VITE_SUPABASE_ANON_KEY u .env fajl.
 * 3. Zamijenite implementaciju unutar `dataService` objekta pozivima prema
 *    `@supabase/supabase-js` klijentu bez mijenjanja UI komponenti.
 */

import { BRAND } from '../config/brand';
import { SEED_JOBS } from '../data/seedJobs';
import { SEED_WORKERS } from '../data/seedWorkers';
import type {
  AccommodationType,
  ContactMessage,
  CountryCode,
  Job,
  JobAlertSubscription,
  JobReport,
  JobReportReason,
  PermitStatus,
  RegistrationType,
  WorkerPermitStatus,
  WorkerProfile,
} from '../data/types';

export interface DataService {
  listJobs(): Promise<Job[]>;
  createJob(job: Job): Promise<Job[]>;
  updateJob(id: string, patch: Partial<Job>): Promise<Job[]>;
  deleteJob(id: string): Promise<Job[]>;

  listWorkers(): Promise<WorkerProfile[]>;
  createWorker(worker: WorkerProfile): Promise<WorkerProfile[]>;
  updateWorker(id: string, patch: Partial<WorkerProfile>): Promise<WorkerProfile[]>;
  deleteWorker(id: string): Promise<WorkerProfile[]>;

  listReports(): Promise<JobReport[]>;
  createReport(report: JobReport): Promise<JobReport[]>;
  updateReportStatus(
    id: string,
    status: JobReport['status']
  ): Promise<JobReport[]>;

  listAlerts(): Promise<JobAlertSubscription[]>;
  createAlert(alert: JobAlertSubscription): Promise<JobAlertSubscription[]>;
  deleteAlert(id: string): Promise<JobAlertSubscription[]>;

  submitContactMessage(msg: ContactMessage): Promise<ContactMessage[]>;

  getSavedJobIds(): string[];
  setSavedJobIds(ids: string[]): void;
  getInstallDismissed(): boolean;
  setInstallDismissed(val: boolean): void;
  getGuideChecklist(): Record<string, boolean>;
  setGuideChecklist(map: Record<string, boolean>): void;
  getDepartureChecklist(): Record<string, boolean>;
  setDepartureChecklist(map: Record<string, boolean>): void;
  getEmployerNudgeDismissed(): boolean;
  setEmployerNudgeDismissed(val: boolean): void;
}

const DEMO_PENDING_JOBS: Job[] = [
  {
    id: 'posao-pending-makarska-konobar',
    title: 'Konobar za ljetnu baštu i koktel terasu (na čekanju)',
    position: 'Konobar',
    category: 'Ugostiteljstvo i bar',
    employerName: 'Caffe & Bistro Kačić',
    employerType: 'Gradski bistro',
    employerOib: '59281736450',
    region: 'srednja-dalmacija',
    city: 'Makarska',
    salaryMin: 1400,
    salaryMax: 1650,
    tipsInfo: 'Dnevni bakšiš zadržava smjena.',
    hasTips: true,
    registrationType: 'full',
    registrationNote: 'Puna prijava od prvog dana.',
    dailyHours: 8,
    weeklyDayOff: true,
    hoursNote: 'Smjenski rad 08–16h ili 16–24h, 1 slobodan dan.',
    accommodationType: 'free',
    personsPerRoom: 2,
    distanceToWork: '8 min pješke',
    hasAcAndWifi: true,
    accommodationNote: 'Uređen stan u centru Makarske s klimom i Wi-Fi mrežom.',
    mealsIncluded: true,
    mealsPerDay: 2,
    permitStatus: 'employer_handles',
    visaMedicalCostCovered: true,
    visaMedicalNote: 'Poslodavac plaća radnu dozvolu i sanitarnu.',
    travelCostCovered: true,
    travelCostNote: 'Plaćena autobuska karta iz BiH i Srbije.',
    contractPeriod: '1. maj – 30. septembar 2027',
    extensionPossible: false,
    targetCountries: ['bih', 'srb', 'mk'],
    description:
      'Novi oglas poslan putem obrasca koji čeka ručnu potvrdu administratora prije javne objave.',
    requirements: [
      'Iskustvo s tacnom i espresso kafom',
      'Komunikativnost na engleskom jeziku',
    ],
    contactPerson: 'Petar Barišić',
    phone: '+385 91 334 9910',
    whatsapp: '+385913349910',
    viber: '+385913349910',
    verified: false,
    featured: false,
    urgent: false,
    postedAt: '2026-12-17',
    responseTime: 'Odgovor unutar 24h',
    packageType: 'basic',
    isUserSubmitted: true,
    status: 'pending',
  },
  {
    id: 'posao-pending-zadar-kuvar',
    title: 'Grill kuvar za sezonu u konobi (na čekanju)',
    position: 'Kuvar',
    category: 'Ugostiteljstvo i bar',
    employerName: 'Konoba Puntamika',
    employerType: 'Dalmatinska konoba',
    region: 'sjeverna-dalmacija',
    city: 'Zadar',
    salaryMin: 1750,
    salaryMax: 2050,
    tipsInfo: 'Udio u zajedničkoj kasici + bonus na kraju sezone.',
    hasTips: true,
    registrationType: 'full',
    registrationNote: 'Puna prijava na račun.',
    dailyHours: 8.5,
    weeklyDayOff: true,
    hoursNote: 'Jedna smjena (14–22:30h), 1 slobodan dan sedmično.',
    accommodationType: 'free',
    personsPerRoom: 1,
    distanceToWork: '5 min hoda',
    hasAcAndWifi: true,
    accommodationNote: 'Jednokrevetna soba s klimom i internetom.',
    mealsIncluded: true,
    mealsPerDay: 2,
    permitStatus: 'employer_handles',
    visaMedicalCostCovered: true,
    visaMedicalNote: 'Poslodavac snosi troškove radne dozvole.',
    travelCostCovered: true,
    travelCostNote: 'Refundacija putne karte nakon prvog mjeseca.',
    contractPeriod: '15. april – 15. oktobar 2027',
    extensionPossible: true,
    targetCountries: ['bih', 'srb', 'mk'],
    description:
      'Tražimo iskusnog grill majstora za ribu i meso na ugljenu. Oglas je na provjeri podataka.',
    requirements: [
      'Najmanje 2 sezone na roštilju',
      'Poznavanje pripreme svježe ribe',
    ],
    contactPerson: 'Stipe Šarić',
    phone: '+385 98 812 3405',
    whatsapp: '+385988123405',
    viber: '+385988123405',
    verified: false,
    featured: true,
    urgent: false,
    postedAt: '2026-12-17',
    responseTime: 'Odgovor isti dan',
    packageType: 'featured',
    isUserSubmitted: true,
    status: 'pending',
  },
];

const DEMO_SEED_REPORTS: JobReport[] = [
  {
    id: 'report-demo-1',
    jobId: 'posao-korcula-sanker-solis',
    jobTitle: 'Šanker / Barmen za koktele i dnevni beach bar',
    employerName: 'Beach Bar Solis',
    reason: 'other',
    comment: 'Provjeriti da li su smjene u julu i augustu podijeljene ili dvokratne.',
    status: 'open',
    createdAt: '2026-12-17T09:45:00.000Z',
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function initJobsStore(): Job[] {
  const existing = readStorage<Job[] | null>(BRAND.storageKeys.jobsStore, null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  const legacyCustom = readStorage<Job[]>(BRAND.storageKeys.customJobs, []);
  const seedNormalized: Job[] = SEED_JOBS.map((j) => ({
    ...j,
    status: j.status ?? 'active',
  }));
  const initial = [...legacyCustom, ...DEMO_PENDING_JOBS, ...seedNormalized];
  writeStorage(BRAND.storageKeys.jobsStore, initial);
  return initial;
}

function initWorkersStore(): WorkerProfile[] {
  const existing = readStorage<WorkerProfile[] | null>(
    BRAND.storageKeys.workersStore,
    null
  );
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  const legacyCustom = readStorage<WorkerProfile[]>(
    BRAND.storageKeys.customWorkers,
    []
  );
  const seedNormalized: WorkerProfile[] = SEED_WORKERS.map((w) => ({
    ...w,
    status: w.status ?? 'active',
  }));
  const initial = [...legacyCustom, ...seedNormalized];
  writeStorage(BRAND.storageKeys.workersStore, initial);
  return initial;
}

function initReportsStore(): JobReport[] {
  const existing = readStorage<JobReport[] | null>(
    BRAND.storageKeys.jobReports,
    null
  );
  if (existing && Array.isArray(existing)) {
    return existing;
  }
  writeStorage(BRAND.storageKeys.jobReports, DEMO_SEED_REPORTS);
  return DEMO_SEED_REPORTS;
}

export const dataService: DataService = {
  async listJobs(): Promise<Job[]> {
    return initJobsStore();
  },
  async createJob(job: Job): Promise<Job[]> {
    const current = initJobsStore();
    const updated = [{ ...job, status: job.status ?? 'pending' }, ...current];
    writeStorage(BRAND.storageKeys.jobsStore, updated);
    return updated;
  },
  async updateJob(id: string, patch: Partial<Job>): Promise<Job[]> {
    const current = initJobsStore();
    const updated = current.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    writeStorage(BRAND.storageKeys.jobsStore, updated);
    return updated;
  },
  async deleteJob(id: string): Promise<Job[]> {
    const current = initJobsStore();
    const updated = current.filter((item) => item.id !== id);
    writeStorage(BRAND.storageKeys.jobsStore, updated);
    return updated;
  },

  async listWorkers(): Promise<WorkerProfile[]> {
    return initWorkersStore();
  },
  async createWorker(worker: WorkerProfile): Promise<WorkerProfile[]> {
    const current = initWorkersStore();
    const updated = [{ ...worker, status: worker.status ?? 'active' }, ...current];
    writeStorage(BRAND.storageKeys.workersStore, updated);
    return updated;
  },
  async updateWorker(
    id: string,
    patch: Partial<WorkerProfile>
  ): Promise<WorkerProfile[]> {
    const current = initWorkersStore();
    const updated = current.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    writeStorage(BRAND.storageKeys.workersStore, updated);
    return updated;
  },
  async deleteWorker(id: string): Promise<WorkerProfile[]> {
    const current = initWorkersStore();
    const updated = current.filter((item) => item.id !== id);
    writeStorage(BRAND.storageKeys.workersStore, updated);
    return updated;
  },

  async listReports(): Promise<JobReport[]> {
    return initReportsStore();
  },
  async createReport(report: JobReport): Promise<JobReport[]> {
    const current = initReportsStore();
    const updated = [report, ...current];
    writeStorage(BRAND.storageKeys.jobReports, updated);
    return updated;
  },
  async updateReportStatus(
    id: string,
    status: JobReport['status']
  ): Promise<JobReport[]> {
    const current = initReportsStore();
    const updated = current.map((rep) =>
      rep.id === id ? { ...rep, status } : rep
    );
    writeStorage(BRAND.storageKeys.jobReports, updated);
    return updated;
  },

  async listAlerts(): Promise<JobAlertSubscription[]> {
    return readStorage<JobAlertSubscription[]>(BRAND.storageKeys.jobAlerts, []);
  },
  async createAlert(
    alert: JobAlertSubscription
  ): Promise<JobAlertSubscription[]> {
    const current = readStorage<JobAlertSubscription[]>(
      BRAND.storageKeys.jobAlerts,
      []
    );
    const updated = [alert, ...current];
    writeStorage(BRAND.storageKeys.jobAlerts, updated);
    return updated;
  },
  async deleteAlert(id: string): Promise<JobAlertSubscription[]> {
    const current = readStorage<JobAlertSubscription[]>(
      BRAND.storageKeys.jobAlerts,
      []
    );
    const updated = current.filter((a) => a.id !== id);
    writeStorage(BRAND.storageKeys.jobAlerts, updated);
    return updated;
  },

  async submitContactMessage(msg: ContactMessage): Promise<ContactMessage[]> {
    const current = readStorage<ContactMessage[]>(
      BRAND.storageKeys.contactMessages,
      []
    );
    const updated = [msg, ...current];
    writeStorage(BRAND.storageKeys.contactMessages, updated);
    return updated;
  },

  getSavedJobIds(): string[] {
    return readStorage<string[]>(BRAND.storageKeys.savedJobs, []);
  },
  setSavedJobIds(ids: string[]): void {
    writeStorage(BRAND.storageKeys.savedJobs, ids);
  },

  getInstallDismissed(): boolean {
    return readStorage<boolean>(BRAND.storageKeys.installDismissed, false);
  },
  setInstallDismissed(val: boolean): void {
    writeStorage(BRAND.storageKeys.installDismissed, val);
  },

  getGuideChecklist(): Record<string, boolean> {
    return readStorage<Record<string, boolean>>(
      BRAND.storageKeys.guideChecklist,
      {}
    );
  },
  setGuideChecklist(map: Record<string, boolean>): void {
    writeStorage(BRAND.storageKeys.guideChecklist, map);
  },

  getDepartureChecklist(): Record<string, boolean> {
    return readStorage<Record<string, boolean>>(
      BRAND.storageKeys.departureChecklist,
      {}
    );
  },
  setDepartureChecklist(map: Record<string, boolean>): void {
    writeStorage(BRAND.storageKeys.departureChecklist, map);
  },

  getEmployerNudgeDismissed(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      const raw = window.localStorage.getItem(
        BRAND.storageKeys.employerNudgeDismissed
      );
      return raw === '1' || raw === 'true';
    } catch {
      return false;
    }
  },
  setEmployerNudgeDismissed(val: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      if (val) {
        window.localStorage.setItem(
          BRAND.storageKeys.employerNudgeDismissed,
          '1'
        );
      } else {
        window.localStorage.removeItem(
          BRAND.storageKeys.employerNudgeDismissed
        );
      }
    } catch {
      // Ignore storage failures
    }
  },
};

export function getJobsSync(): Job[] {
  return initJobsStore();
}

export function getWorkersSync(): WorkerProfile[] {
  return initWorkersStore();
}

export function getReportsSync(): JobReport[] {
  return initReportsStore();
}

export function getAlertsSync(): JobAlertSubscription[] {
  return readStorage<JobAlertSubscription[]>(BRAND.storageKeys.jobAlerts, []);
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/č/g, 'c')
    .replace(/ć/g, 'c')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
    .replace(/đ/g, 'd')
    .replace(/dž/g, 'dz');
}

export function formatEur(amount: number): string {
  return `${new Intl.NumberFormat('de-DE').format(Math.round(amount))} €`;
}

export function formatSalaryRange(min: number, max: number): string {
  if (min === max) return formatEur(min);
  return `${new Intl.NumberFormat('de-DE').format(min)} – ${new Intl.NumberFormat('de-DE').format(max)} €`;
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Nedavno';
  const now = new Date('2026-12-17T12:00:00');
  const diffDays = Math.max(
    0,
    Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  );
  if (diffDays === 0) return 'Danas';
  if (diffDays === 1) return 'Jučer';
  if (diffDays < 7) return `Prije ${diffDays} dana`;
  return date.toLocaleDateString('hr-HR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = normalizePhoneDigits(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildViberUrl(phone: string): string {
  const digits = normalizePhoneDigits(phone);
  return `viber://chat?number=%2B${digits}`;
}

export function buildTelUrl(phone: string): string {
  const digits = normalizePhoneDigits(phone);
  return `tel:+${digits}`;
}

export function getPermitLabel(status: PermitStatus): string {
  switch (status) {
    case 'employer_handles':
      return 'Poslodavac sređuje radnu dozvolu';
    case 'eu_required':
      return 'Potrebni EU papiri';
    case 'student':
      return 'Student servis / sezonski ugovor';
  }
}

export function getPermitShortLabel(status: PermitStatus): string {
  switch (status) {
    case 'employer_handles':
      return 'Sređuju radnu dozvolu';
    case 'eu_required':
      return 'Potrebni EU papiri';
    case 'student':
      return 'Student servis';
  }
}

export function getAccommodationLabel(
  type: AccommodationType,
  deduction?: number
): string {
  switch (type) {
    case 'free':
      return 'Besplatan smještaj';
    case 'subsidized':
      return deduction
        ? `Subvencionisan smještaj (${deduction} €/mj)`
        : 'Subvencionisan smještaj';
    case 'none':
      return 'Bez smještaja';
  }
}

export function getRegistrationLabel(type: RegistrationType): string {
  return type === 'full' ? 'Puna prijava' : 'Osnovica + dodatak';
}

export function getCountryName(code: CountryCode): string {
  switch (code) {
    case 'bih':
      return 'Bosna i Hercegovina';
    case 'srb':
      return 'Srbija';
    case 'mk':
      return 'Sjeverna Makedonija';
  }
}

export function getCountryBadge(code: CountryCode): string {
  switch (code) {
    case 'bih':
      return 'BiH';
    case 'srb':
      return 'Srbija';
    case 'mk':
      return 'S. Makedonija';
  }
}

export function getWorkerPermitLabel(status: WorkerPermitStatus): string {
  return status === 'eu_passport' ? 'Imam EU pasoš' : 'Trebam radnu dozvolu';
}

export function getReportReasonLabel(reason: JobReportReason): string {
  switch (reason) {
    case 'fake_salary_scam':
      return 'Lažna plata / prevara';
    case 'expired':
      return 'Oglas je istekao';
    case 'inappropriate':
      return 'Neprikladan sadržaj';
    case 'other':
      return 'Ostalo';
  }
}
