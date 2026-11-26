import { useCallback, useSyncExternalStore } from 'react';
import { defaultCardDetails } from './details';
import type { CardDetails } from './types';

const KEY = 'svs.card-details';
const listeners = new Set<() => void>();
let cache: CardDetails | null = null;

function read(): CardDetails {
  if (cache) return cache;
  try {
    const saved = localStorage.getItem(KEY);
    cache = saved ? { ...defaultCardDetails, ...JSON.parse(saved) } : defaultCardDetails;
  } catch {
    cache = defaultCardDetails;
  }
  return cache!;
}

function write(next: CardDetails | null) {
  cache = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch { /* storage unavailable - keep in-memory only */ }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The guest-facing card text, shared by the gallery and the studio and kept across visits. */
export function useCardDetails() {
  const details = useSyncExternalStore(subscribe, read, () => defaultCardDetails);
  const update = useCallback((patch: Partial<CardDetails>) => write({ ...read(), ...patch }), []);
  const reset = useCallback(() => write(null), []);
  return { details, update, reset };
}
