export type RegionSlug =
  | 'juzna-dalmacija'
  | 'srednja-dalmacija'
  | 'sjeverna-dalmacija'
  | 'kvarner-otoci'
  | 'istra'
  | 'kontinent-zimska';

export type PositionName =
  | 'Konobar'
  | 'Šanker'
  | 'Kuvar'
  | 'Pomoćni radnik u kuhinji'
  | 'Sobarica'
  | 'Recepcioner'
  | 'Nosač prtljaga'
  | 'Kućni majstor'
  | 'Taksi vozač'
  | 'Vozač transfera'
  | 'Vozač autobusa'
  | 'Dostavljač'
  | 'Spasilac'
  | 'Animator'
  | 'Radnik na plaži'
  | 'Skiper / Mornar'
  | 'Prodavac'
  | 'Skladištar'
  | 'Pekar'
  | 'Maser / Wellness';

export type PositionCategory =
  | 'Ugostiteljstvo i bar'
  | 'Hoteli i smještaj'
  | 'Prevoz i dostava'
  | 'Turizam, plaža i more'
  | 'Trgovina i logistika'
  | 'Wellness';

export type PositionIconKey =
  | 'UtensilsCrossed'
  | 'BedDouble'
  | 'Car'
  | 'Waves'
  | 'ShoppingBag'
  | 'Sparkles';

export type PermitStatus = 'employer_handles' | 'eu_required' | 'student';

export type AccommodationType = 'free' | 'subsidized' | 'none';

export type RegistrationType = 'full' | 'base_plus_bonus';

export type CountryCode = 'bih' | 'srb' | 'mk';

export type WorkerPermitStatus = 'needs_permit' | 'eu_passport';

export type ExperienceLevel = 'none' | '1-2' | '3+';

export type JobPackageType = 'basic' | 'featured' | 'urgent';

export type JobModerationStatus = 'active' | 'pending' | 'rejected';

export type WorkerModerationStatus = 'active' | 'pending' | 'hidden';

export type JobReportReason =
  | 'fake_salary_scam'
  | 'expired'
  | 'inappropriate'
  | 'other';

export interface JobReport {
  id: string;
  jobId: string;
  jobTitle: string;
  employerName: string;
  reason: JobReportReason;
  comment?: string;
  status: 'open' | 'dismissed' | 'resolved';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  position: PositionName;
  category: PositionCategory;
  employerName: string;
  employerType: string;
  employerOib?: string;
  region: RegionSlug;
  city: string;
  salaryMin: number;
  salaryMax: number;
  tipsInfo: string;
  hasTips: boolean;
  registrationType: RegistrationType;
  registrationNote: string;
  dailyHours: number;
  weeklyDayOff: boolean;
  hoursNote: string;
  accommodationType: AccommodationType;
  accommodationDeduction?: number;
  personsPerRoom: number;
  distanceToWork: string;
  hasAcAndWifi: boolean;
  accommodationNote: string;
  mealsIncluded: boolean;
  mealsPerDay: number;
  permitStatus: PermitStatus;
  visaMedicalCostCovered: boolean;
  visaMedicalNote: string;
  travelCostCovered: boolean;
  travelCostNote: string;
  contractPeriod: string;
  extensionPossible: boolean;
  targetCountries: CountryCode[];
  description: string;
  requirements: string[];
  contactPerson: string;
  phone: string;
  whatsapp: string;
  viber: string;
  email?: string;
  verified: boolean;
  featured: boolean;
  urgent: boolean;
  postedAt: string;
  responseTime: string;
  packageType?: JobPackageType;
  isUserSubmitted?: boolean;
  status?: JobModerationStatus;
}

export interface WorkerProfile {
  id: string;
  name: string;
  age: number;
  country: CountryCode;
  city: string;
  desiredPositions: PositionName[];
  experience: ExperienceLevel;
  experienceSeasonsLabel: string;
  permitStatus: WorkerPermitStatus;
  availableFrom: string;
  availableTo: string;
  preferredRegions: RegionSlug[];
  minNetSalary: number;
  languages: string[];
  skills: string[];
  bio: string;
  phone: string;
  hidePhoneForUnverified: boolean;
  createdAt: string;
  status?: WorkerModerationStatus;
}

export interface JobFilters {
  q: string;
  regija: RegionSlug | '';
  pozicije: PositionName[];
  dozvola: PermitStatus | '';
  smjestaj: AccommodationType | '';
  obrok: boolean;
  slobodanDan: boolean;
  plataMin: number | null;
}

export type JobSortOption = 'recommended' | 'newest' | 'salary_desc';

export interface WorkerFilters {
  q: string;
  pozicije: PositionName[];
  zemlja: CountryCode | '';
  papiri: WorkerPermitStatus | '';
  iskustvo: ExperienceLevel | '';
  regija: RegionSlug | '';
  jezik: string;
}

export interface JobAlertSubscription {
  id: string;
  region: RegionSlug | 'sve';
  position: PositionName | 'sve';
  channel: 'whatsapp' | 'viber' | 'email';
  contact: string;
  createdAt: string;
}

export interface RegionInfo {
  slug: RegionSlug;
  name: string;
  shortName: string;
  cities: string;
  description: string;
  motif: 'dubrovnik' | 'split' | 'zadar' | 'kvarner' | 'istra' | 'kontinent';
  image: string;
  fallbackGradient: string;
}

export interface GuideStep {
  title: string;
  duration: string;
  detail: string;
}

export interface CountryGuide {
  code: CountryCode;
  name: string;
  shortLabel: string;
  summary: string;
  avgTimeline: string;
  consulateNote: string;
  documents: string[];
  steps: GuideStep[];
  contractTips: string[];
  redFlags: string[];
  packingList: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
