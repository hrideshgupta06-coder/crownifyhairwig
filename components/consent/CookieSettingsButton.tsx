"use client";

import { footer } from "@/data/home";
import { useConsent } from "./ConsentProvider";

export function CookieSettingsButton({ className }: { className?: string }) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" aria-haspopup="dialog" className={className} onClick={openPreferences}>
      {footer.cookieSettingsLabel}
    </button>
  );
}
