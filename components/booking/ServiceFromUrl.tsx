"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { booking } from "@/data/booking";

/** Reports the service named in the address, e.g. ?service=hair-bonding. onFound must be stable. */
export function ServiceFromUrl({ onFound }: { onFound: (name: string) => void }) {
  const slug = useSearchParams().get("service");
  useEffect(() => {
    const option = booking.options.flatMap((group) => group.items).find((item) => item.slug === slug);
    if (option) onFound(option.name);
  }, [slug, onFound]);
  return null;
}
