import { consent, optionalCategories } from "@/data/consent";
import type { ConsentChoices } from "@/data/types";

interface SavedConsent {
  version: number;
  choices: ConsentChoices;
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

/** Returns null, so the banner is shown, when any category on offer has not been answered yet. */
export function parseConsent(raw: string | null): ConsentChoices | null {
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw) as Partial<SavedConsent> | null;
    if (saved?.version !== consent.version) return null;
    const answered = optionalCategories.every(({ id }) => typeof saved.choices?.[id] === "boolean");
    return answered ? (saved.choices ?? null) : null;
  } catch {
    return null;
  }
}

export function saveConsent(choices: ConsentChoices): void {
  const saved: SavedConsent = { version: consent.version, choices, savedAt: new Date().toISOString() };
  memory = JSON.stringify(saved);
  try {
    localStorage.setItem(consent.storageKey, memory);
  } catch {
    // Storage is blocked; the in-memory copy is used instead.
  }
  listeners.forEach((listener) => listener());
}

/** The same answer for every optional category: "Accept all" or "Reject all". */
export function answerAll(allowed: boolean): ConsentChoices {
  return Object.fromEntries(optionalCategories.map(({ id }) => [id, allowed]));
}
