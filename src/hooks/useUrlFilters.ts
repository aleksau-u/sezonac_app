import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { positionToSlug, resolvePositionParam } from '../data/positions';
import { REGION_MAP } from '../data/regions';
import type {
  AccommodationType,
  JobFilters,
  JobSortOption,
  PermitStatus,
  PositionName,
  RegionSlug,
} from '../data/types';
import { getAccommodationLabel, getPermitShortLabel } from '../services/dataService';

export interface ActiveFilterChip {
  id: string;
  key: keyof JobFilters;
  value?: PositionName;
  label: string;
}

function parsePositionsFromParams(searchParams: URLSearchParams): PositionName[] {
  const rawMulti = searchParams.get('pozicije');
  const rawSingle = searchParams.get('pozicija');
  const raw = rawMulti || rawSingle || '';
  if (!raw.trim()) return [];

  const resolved: PositionName[] = [];
  for (const token of raw.split(',')) {
    const match = resolvePositionParam(token);
    if (match && !resolved.includes(match)) {
      resolved.push(match);
    }
  }
  return resolved;
}

export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: JobFilters = useMemo(() => {
    const plataRaw = searchParams.get('plataMin');
    const plataParsed = plataRaw ? Number(plataRaw) : null;
    const rawDozvola = searchParams.get('dozvola');
    const normalizedDozvola =
      rawDozvola === 'poslodavac'
        ? 'employer_handles'
        : ((rawDozvola as PermitStatus) || '');
    return {
      q: searchParams.get('q') ?? '',
      regija: (searchParams.get('regija') as RegionSlug) || '',
      pozicije: parsePositionsFromParams(searchParams),
      dozvola: normalizedDozvola,
      smjestaj: (searchParams.get('smjestaj') as AccommodationType) || '',
      obrok: searchParams.get('obrok') === '1',
      slobodanDan: searchParams.get('slobodanDan') === '1',
      plataMin: plataParsed && !Number.isNaN(plataParsed) ? plataParsed : null,
    };
  }, [searchParams]);

  const sort: JobSortOption = useMemo(() => {
    const raw = searchParams.get('sort');
    if (raw === 'newest' || raw === 'salary_desc') return raw;
    return 'recommended';
  }, [searchParams]);

  const setFilter = useCallback(
    <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (key === 'pozicije') {
            next.delete('pozicija');
            const list = value as PositionName[];
            if (!list || list.length === 0) {
              next.delete('pozicije');
            } else {
              next.set('pozicije', list.map(positionToSlug).join(','));
            }
            return next;
          }
          if (
            value === '' ||
            value === false ||
            value === null ||
            value === undefined
          ) {
            next.delete(key);
          } else if (value === true) {
            next.set(key, '1');
          } else {
            next.set(key, String(value));
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setSort = useCallback(
    (nextSort: JobSortOption) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (nextSort === 'recommended') {
            next.delete('sort');
          } else {
            next.set('sort', nextSort);
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const removePosition = useCallback(
    (posToRemove: PositionName) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const current = parsePositionsFromParams(prev);
          const remaining = current.filter((item) => item !== posToRemove);
          next.delete('pozicija');
          if (remaining.length === 0) {
            next.delete('pozicije');
          } else {
            next.set('pozicije', remaining.map(positionToSlug).join(','));
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const removeFilter = useCallback(
    (key: keyof JobFilters) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(key);
          if (key === 'pozicije') {
            next.delete('pozicija');
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams();
        const currentSort = prev.get('sort');
        if (currentSort) next.set('sort', currentSort);
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  const activeChips: ActiveFilterChip[] = useMemo(() => {
    const chips: ActiveFilterChip[] = [];
    if (filters.q.trim()) {
      chips.push({ id: 'q', key: 'q', label: `Pretraga: "${filters.q.trim()}"` });
    }
    if (filters.regija) {
      chips.push({
        id: 'regija',
        key: 'regija',
        label: REGION_MAP[filters.regija]?.shortName || filters.regija,
      });
    }
    for (const pos of filters.pozicije) {
      chips.push({
        id: `pos-${pos}`,
        key: 'pozicije',
        value: pos,
        label: pos,
      });
    }
    if (filters.dozvola) {
      chips.push({
        id: 'dozvola',
        key: 'dozvola',
        label: getPermitShortLabel(filters.dozvola),
      });
    }
    if (filters.smjestaj) {
      chips.push({
        id: 'smjestaj',
        key: 'smjestaj',
        label: getAccommodationLabel(filters.smjestaj),
      });
    }
    if (filters.obrok) {
      chips.push({ id: 'obrok', key: 'obrok', label: 'Obrok uključen' });
    }
    if (filters.slobodanDan) {
      chips.push({
        id: 'slobodanDan',
        key: 'slobodanDan',
        label: 'Slobodan dan sedmično',
      });
    }
    if (filters.plataMin) {
      chips.push({
        id: 'plataMin',
        key: 'plataMin',
        label: `Plata ${new Intl.NumberFormat('de-DE').format(filters.plataMin)}+ €`,
      });
    }
    return chips;
  }, [filters]);

  return {
    filters,
    sort,
    setFilter,
    setSort,
    removeFilter,
    removePosition,
    resetFilters,
    activeChips,
    activeFilterCount: activeChips.length,
  };
}
