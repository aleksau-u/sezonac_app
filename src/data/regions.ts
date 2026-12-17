import type { RegionInfo, RegionSlug } from './types';

export const REGIONS: RegionInfo[] = [
  {
    slug: 'juzna-dalmacija',
    name: 'Južna Dalmacija / Dubrovnik',
    shortName: 'Južna Dalmacija',
    cities: 'Dubrovnik, Cavtat, Korčula',
    description: 'Najviša primanja u ugostiteljstvu i boutique hotelima, duga sezona od aprila do novembra.',
    motif: 'dubrovnik',
    image: '/images/regions/dubrovnik.jpg',
    fallbackGradient: 'from-[#174A67] via-[#1E7F7E] to-[#D95D39]/80',
  },
  {
    slug: 'srednja-dalmacija',
    name: 'Srednja Dalmacija / Split & Makarska',
    shortName: 'Srednja Dalmacija',
    cities: 'Split, Makarska, Hvar, Brač',
    description: 'Najveći broj otvorenih pozicija za konobare, kuvare, šankere i hotelsko osoblje.',
    motif: 'split',
    image: '/images/regions/split.jpg',
    fallbackGradient: 'from-[#0F2A3D] via-[#26647B] to-[#3B8B8A]',
  },
  {
    slug: 'sjeverna-dalmacija',
    name: 'Sjeverna Dalmacija / Zadar & Šibenik',
    shortName: 'Sjeverna Dalmacija',
    cities: 'Zadar, Šibenik, Vodice, Pag',
    description: 'Porodični resorti, marine i restorani s uređenim smještajem i stabilnim smjenama.',
    motif: 'zadar',
    image: '/images/regions/zadar.jpg',
    fallbackGradient: 'from-[#133A52] via-[#1E7F7E] to-[#7AB5B4]',
  },
  {
    slug: 'kvarner-otoci',
    name: 'Kvarner & Otoci',
    shortName: 'Kvarner & Otoci',
    cities: 'Opatija, Krk, Crikvenica, Lošinj',
    description: 'Tradicija cjelogodišnjeg hotelijerstva i mirnije radno okruženje blizu kopna.',
    motif: 'kvarner',
    image: '/images/regions/kvarner.jpg',
    fallbackGradient: 'from-[#0F2A3D] via-[#1D5A68] to-[#5F9EA0]',
  },
  {
    slug: 'istra',
    name: 'Istra',
    shortName: 'Istra',
    cities: 'Rovinj, Pula, Poreč, Umag',
    description: 'Vrhunska gastronomija, vinski podrumi i kampovi sa visokim standardom smještaja za radnike.',
    motif: 'istra',
    image: '/images/regions/istra.jpg',
    fallbackGradient: 'from-[#1A4358] via-[#2A7F78] to-[#C87D55]',
  },
  {
    slug: 'kontinent-zimska',
    name: 'Kontinent & Zimska sezona',
    shortName: 'Kontinent & Zimska',
    cities: 'Zagreb, Plitvice, Samobor',
    description: 'Adventski i cjelogodišnji objekti za radnike koji žele siguran posao i van ljetne špice.',
    motif: 'kontinent',
    image: '/images/regions/kontinent.jpg',
    fallbackGradient: 'from-[#0F2A3D] via-[#294861] to-[#6E8CA0]',
  },
];

export const REGION_MAP: Record<RegionSlug, RegionInfo> = REGIONS.reduce(
  (acc, region) => {
    acc[region.slug] = region;
    return acc;
  },
  {} as Record<RegionSlug, RegionInfo>
);
