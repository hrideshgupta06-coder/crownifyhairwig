"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up once when scrolled into view. The final value is in the HTML from the start. */
export function StatCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const step = Math.max(1, Math.ceil(value / 40));
      let current = 0;
      timer = setInterval(() => {
        current = Math.min(value, current + step);
        setShown(current);
        if (current === value) clearInterval(timer);
      }, 28);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}
