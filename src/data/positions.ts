import { normalizeText } from '../services/dataService';
import type { PositionCategory, PositionIconKey, PositionName } from './types';

export interface PositionItem {
  slug: string;
  name: PositionName;
  label: string;
  category: PositionCategory;
}

export interface PositionCategoryGroup {
  id: string;
  name: PositionCategory;
  iconKey: PositionIconKey;
  positions: PositionItem[];
}

export const POSITION_CATEGORIES: PositionCategoryGroup[] = [
  {
    id: 'ugostiteljstvo-bar',
    name: 'Ugostiteljstvo i bar',
    iconKey: 'UtensilsCrossed',
    positions: [
      {
        slug: 'konobar',
        name: 'Konobar',
        label: 'Konobar / Servir',
        category: 'Ugostiteljstvo i bar',
      },
      {
        slug: 'sanker',
        name: 'Šanker',
        label: 'Šanker / Barmen',
        category: 'Ugostiteljstvo i bar',
      },
      {
        slug: 'kuvar',
        name: 'Kuvar',
        label: 'Kuvar / Pizza majstor',
        category: 'Ugostiteljstvo i bar',
      },
      {
        slug: 'pomocni-kuhar',
        name: 'Pomoćni radnik u kuhinji',
        label: 'Pomoćni radnik u kuhinji / Perač suđa',
        category: 'Ugostiteljstvo i bar',
      },
    ],
  },
  {
    id: 'hoteli-smjestaj',
    name: 'Hoteli i smještaj',
    iconKey: 'BedDouble',
    positions: [
      {
        slug: 'sobarica',
        name: 'Sobarica',
        label: 'Sobarica / Čistačica',
        category: 'Hoteli i smještaj',
      },
      {
        slug: 'recepcioner',
        name: 'Recepcioner',
        label: 'Recepcioner',
        category: 'Hoteli i smještaj',
      },
      {
        slug: 'nosac-prtljaga',
        name: 'Nosač prtljaga',
        label: 'Nosač prtljaga (Bellboy)',
        category: 'Hoteli i smještaj',
      },
      {
        slug: 'kucni-majstor',
        name: 'Kućni majstor',
        label: 'Kućni majstor / Održavanje',
        category: 'Hoteli i smještaj',
      },
    ],
  },
  {
    id: 'prevoz-dostava',
    name: 'Prevoz i dostava',
    iconKey: 'Car',
    positions: [
      {
        slug: 'taksi-vozac',
        name: 'Taksi vozač',
        label: 'Taksi vozač (Uber / Bolt / lokalni taksi)',
        category: 'Prevoz i dostava',
      },
      {
        slug: 'vozac-transfera',
        name: 'Vozač transfera',
        label: 'Vozač transfera / Kombi (B kat.)',
        category: 'Prevoz i dostava',
      },
      {
        slug: 'vozac-autobusa',
        name: 'Vozač autobusa',
        label: 'Vozač autobusa / Izleti (D kat.)',
        category: 'Prevoz i dostava',
      },
      {
        slug: 'dostavljac',
        name: 'Dostavljač',
        label: 'Dostavljač (hrana / paketi)',
        category: 'Prevoz i dostava',
      },
    ],
  },
  {
    id: 'turizam-plaza-more',
    name: 'Turizam, plaža i more',
    iconKey: 'Waves',
    positions: [
      {
        slug: 'spasilac',
        name: 'Spasilac',
        label: 'Spasilac',
        category: 'Turizam, plaža i more',
      },
      {
        slug: 'animator',
        name: 'Animator',
        label: 'Animator',
        category: 'Turizam, plaža i more',
      },
      {
        slug: 'radnik-na-plazi',
        name: 'Radnik na plaži',
        label: 'Radnik na plaži / Rent-a-boat',
        category: 'Turizam, plaža i more',
      },
      {
        slug: 'skiper',
        name: 'Skiper / Mornar',
        label: 'Skiper / Mornar',
        category: 'Turizam, plaža i more',
      },
    ],
  },
  {
    id: 'trgovina-logistika',
    name: 'Trgovina i logistika',
    iconKey: 'ShoppingBag',
    positions: [
      {
        slug: 'prodavac',
        name: 'Prodavac',
        label: 'Prodavac / Blagajnik',
        category: 'Trgovina i logistika',
      },
      {
        slug: 'skladistar',
        name: 'Skladištar',
        label: 'Skladištar / Radnik u marketu',
        category: 'Trgovina i logistika',
      },
      {
        slug: 'pekar',
        name: 'Pekar',
        label: 'Pekar / Prodavac u pekari',
        category: 'Trgovina i logistika',
      },
    ],
  },
  {
    id: 'wellness',
    name: 'Wellness',
    iconKey: 'Sparkles',
    positions: [
      {
        slug: 'maser',
        name: 'Maser / Wellness',
        label: 'Maser / Wellness terapeut',
        category: 'Wellness',
      },
    ],
  },
];

export const POSITIONS: PositionItem[] = POSITION_CATEGORIES.flatMap((cat) => cat.positions);

export const POSITION_NAMES: PositionName[] = POSITIONS.map((p) => p.name);

export const POSITION_CATEGORY_MAP: Record<PositionName, PositionCategory> = POSITIONS.reduce(
  (acc, item) => {
    acc[item.name] = item.category;
    return acc;
  },
  {} as Record<PositionName, PositionCategory>
);

export const POSITION_BY_NAME: Record<PositionName, PositionItem> = POSITIONS.reduce(
  (acc, item) => {
    acc[item.name] = item;
    return acc;
  },
  {} as Record<PositionName, PositionItem>
);

export const POSITION_BY_SLUG: Record<string, PositionItem> = POSITIONS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<string, PositionItem>
);

export function positionToSlug(name: PositionName): string {
  return POSITION_BY_NAME[name]?.slug ?? normalizeText(name).replace(/[^a-z0-9]+/g, '-');
}

export function resolvePositionParam(rawToken: string): PositionName | null {
  const trimmed = rawToken.trim();
  if (!trimmed) return null;

  const normalizedSlug = normalizeText(trimmed).toLowerCase();
  if (POSITION_BY_SLUG[normalizedSlug]) {
    return POSITION_BY_SLUG[normalizedSlug].name;
  }

  const byName = POSITIONS.find(
    (item) => normalizeText(item.name) === normalizedSlug
  );
  return byName ? byName.name : null;
}
