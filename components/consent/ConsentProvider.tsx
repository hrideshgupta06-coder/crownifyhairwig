"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import type { ConsentChoices } from "@/data/types";
import { parseConsent, readConsent, saveConsent, subscribeConsent } from "@/lib/consent-store";
import { Analytics } from "./Analytics";
import { CookieBanner } from "./CookieBanner";
import { PreferencesDialog } from "./PreferencesDialog";

interface ConsentContextValue {
  /** Empty until the visitor has chosen, so nothing optional loads by default. */
  choices: ConsentChoices;
  save: (choices: ConsentChoices) => void;
  openPreferences: () => void;
}

const noChoices: ConsentChoices = {};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used inside ConsentProvider");
  return context;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  // undefined means "not known yet" (while the static HTML loads), so the banner does not flash.
  const raw = useSyncExternalStore<string | null | undefined>(subscribeConsent, readConsent, () => undefined);
  const saved = useMemo(() => parseConsent(raw ?? null), [raw]);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);
  const choices = saved ?? noChoices;
  const value = useMemo(() => ({ choices, save: saveConsent, openPreferences }), [choices, openPreferences]);

  return (
    <ConsentContext.Provider value={value}>
      {raw !== undefined && !saved && <CookieBanner onSave={saveConsent} onManage={openPreferences} />}
      {children}
      <Analytics />
      <PreferencesDialog
        open={preferencesOpen}
        choices={choices}
        onSave={saveConsent}
        onClose={closePreferences}
      />
    </ConsentContext.Provider>
  );
}
