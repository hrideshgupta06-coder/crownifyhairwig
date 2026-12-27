import { consent } from "@/data/consent";

export interface ConsentChoice {
  version: number;
  maps: boolean;
  savedAt: string;
}

const listeners = new Set<() => void>();
/** Used when the browser blocks storage, so the choice still holds for this visit. */
let memory: string | null = null;

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readConsent(): string | null {
  try {
    return localStorage.getItem(consent.storageKey);
  } catch {
    return memory;
  }
}

export function parseConsent(raw: string | null): ConsentChoice | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<ConsentChoice> | null;
    if (value?.version !== consent.version || typeof value.maps !== "boolean") return null;
    return value as ConsentChoice;
  } catch {
    return null;
  }
}

export function saveConsent(maps: boolean): void {
  const choice: ConsentChoice = { version: consent.version, maps, savedAt: new Date().toISOString() };
  memory = JSON.stringify(choice);
  try {
    localStorage.setItem(consent.storageKey, memory);
  } catch {
    // Storage is blocked; the in-memory copy is used instead.
  }
  listeners.forEach((listener) => listener());
}
