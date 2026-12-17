import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { dataService } from '../services/dataService';

interface SavedJobsContextValue {
  savedIds: string[];
  savedCount: number;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => boolean;
  removeSaved: (id: string) => void;
}

const SavedJobsContext = createContext<SavedJobsContextValue | null>(null);

export const SavedJobsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>(() => dataService.getSavedJobIds());

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleSaved = useCallback((id: string) => {
    let added = false;
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      added = !exists;
      dataService.setSavedJobIds(next);
      return next;
    });
    return added;
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.filter((item) => item !== id);
      dataService.setSavedJobIds(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      savedIds,
      savedCount: savedIds.length,
      isSaved,
      toggleSaved,
      removeSaved,
    }),
    [savedIds, isSaved, toggleSaved, removeSaved]
  );

  return <SavedJobsContext.Provider value={value}>{children}</SavedJobsContext.Provider>;
};

export function useSavedJobs(): SavedJobsContextValue {
  const ctx = useContext(SavedJobsContext);
  if (!ctx) {
    throw new Error('useSavedJobs mora biti korišten unutar SavedJobsProvider-a.');
  }
  return ctx;
}
