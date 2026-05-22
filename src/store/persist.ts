import type { PersistedRootState } from "./types";
import type { RootState } from "./storeTypes";

const STORAGE_KEY = "kia_redux_state";

export function loadPersistedState(): Partial<PersistedRootState> | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as Partial<PersistedRootState>;
  } catch {
    return undefined;
  }
}

export function subscribePersist(store: {
  getState: () => RootState;
  subscribe: (listener: () => void) => () => void;
}) {
  store.subscribe(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
    } catch {
      /* ignore quota errors */
    }
  });
}
