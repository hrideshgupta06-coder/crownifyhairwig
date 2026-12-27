"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { oldSectionLinks } from "@/data/navigation";

/** Sends links from the old one-page site, such as /#services, to the matching page. */
export function OldLinkRedirect() {
  const router = useRouter();
  useEffect(() => {
    const target = oldSectionLinks[window.location.hash];
    if (target) router.replace(target);
  }, [router]);
  return null;
}
