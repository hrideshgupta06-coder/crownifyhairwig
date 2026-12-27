"use client";

import { useEffect } from "react";
import { env } from "@/data/env";
import { disableAnalytics, enableAnalytics, trackEvent } from "@/lib/analytics";
import { useConsent } from "./ConsentProvider";

const contactEvents: [prefix: string, event: string][] = [
  ["tel:", "phone_click"],
  ["mailto:", "email_click"],
  ["https://mail.google.com/", "email_click"],
  ["https://wa.me/", "whatsapp_click"],
];

/** Starts Google Analytics when allowed, and counts taps on the call, email and WhatsApp links. */
export function Analytics() {
  const allowed = useConsent().choices.analytics === true;

  useEffect(() => {
    if (!env.gaId) return;
    if (!allowed) {
      disableAnalytics(env.gaId);
      return;
    }
    enableAnalytics(env.gaId);
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      const match = contactEvents.find(([prefix]) => href.startsWith(prefix));
      if (match) trackEvent(match[1]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [allowed]);

  return null;
}
