import { useCallback, useEffect, useState } from 'react';
import { savedService } from '../services';

const SAVED_EVENT = 'pro-ai:saved-changed';

export function useSavedItems() {
  const [savedIds, setSavedIds] = useState<string[]>(() => savedService.getIds());

  useEffect(() => {
    const sync = () => setSavedIds(savedService.getIds());
    window.addEventListener(SAVED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SAVED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleSaved = useCallback((publicationId: string) => {
    const next = savedService.toggle(publicationId);
    setSavedIds(next);
    window.dispatchEvent(new Event(SAVED_EVENT));
  }, []);

  const clearSaved = useCallback(() => {
    savedService.clear();
    setSavedIds([]);
    window.dispatchEvent(new Event(SAVED_EVENT));
  }, []);

  const isSaved = useCallback(
    (publicationId: string) => savedIds.includes(publicationId),
    [savedIds]
  );

  return { savedIds, isSaved, toggleSaved, clearSaved };
}
