"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { parseConsent, readConsent, saveConsent, subscribeConsent } from "@/lib/consent-store";
import { CookieBanner } from "./CookieBanner";
import { PreferencesDialog } from "./PreferencesDialog";

interface ConsentContextValue {
  mapsAllowed: boolean;
  save: (maps: boolean) => void;
  openPreferences: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used inside ConsentProvider");
  return context;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  // undefined means "not known yet" (while the static HTML loads), so the banner does not flash.
  const raw = useSyncExternalStore<string | null | undefined>(subscribeConsent, readConsent, () => undefined);
  const choice = useMemo(() => parseConsent(raw ?? null), [raw]);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);
  const mapsAllowed = choice?.maps ?? false;
  const value = useMemo(() => ({ mapsAllowed, save: saveConsent, openPreferences }), [mapsAllowed, openPreferences]);

  return (
    <ConsentContext.Provider value={value}>
      {raw !== undefined && !choice && <CookieBanner onSave={saveConsent} onManage={openPreferences} />}
      {children}
      <PreferencesDialog
        open={preferencesOpen}
        mapsAllowed={mapsAllowed}
        onSave={saveConsent}
        onClose={closePreferences}
      />
    </ConsentContext.Provider>
  );
}
