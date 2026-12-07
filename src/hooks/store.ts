import { useSyncExternalStore } from "react";

/** A tiny persisted store shared by every component that reads it. */
export function createStore<T>(key: string, initial: T) {
  let state: T = initial;
  try {
    const raw = localStorage.getItem(key);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch {
    // ignore unreadable storage
  }
  const listeners = new Set<() => void>();

  function set(update: Partial<T> | ((prev: T) => T)) {
    state = typeof update === "function" ? update(state) : { ...state, ...update };
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // storage unavailable — keep in memory only
    }
    listeners.forEach((l) => l());
  }

  function subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  }

  function useStore(): [T, typeof set] {
    const value = useSyncExternalStore(subscribe, () => state);
    return [value, set];
  }

  return { get: () => state, set, subscribe, useStore };
}
