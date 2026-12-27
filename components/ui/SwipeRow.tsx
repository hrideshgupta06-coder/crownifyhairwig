"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ui } from "@/data/ui";
import { fill } from "@/lib/fill";

interface Props {
  label: string;
  className?: string;
  /** Change this when the cards change, so the dots are counted again. */
  resetKey?: string;
  children: ReactNode;
}

/** Swipeable row with position dots on phones; the className sets the grid used from 768px up. */
export function SwipeRow({ label, className = "", resetKey, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ count: 0, active: 0, scrollable: false });

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    row.scrollLeft = 0;

    const measure = () => {
      const items = Array.from(row.children) as HTMLElement[];
      const center = row.scrollLeft + row.clientWidth / 2;
      let active = 0;
      let closest = Infinity;
      items.forEach((item, index) => {
        const distance = Math.abs(item.offsetLeft - row.offsetLeft + item.offsetWidth / 2 - center);
        if (distance < closest) {
          closest = distance;
          active = index;
        }
      });
      const scrollable =
        getComputedStyle(row).overflowX === "auto" && row.scrollWidth > row.clientWidth + 1;
      setState((previous) =>
        previous.count === items.length && previous.active === active && previous.scrollable === scrollable
          ? previous
          : { count: items.length, active, scrollable },
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    row.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", measure);
    };
  }, [resetKey]);

  return (
    <>
      <div
        ref={ref}
        className={`swipe-row ${className}`}
        {...(state.scrollable && {
          tabIndex: 0,
          role: "group",
          "aria-label": fill(ui.scrollRow, { label }),
        })}
      >
        {children}
      </div>
      <div className="mt-2 flex h-[7px] justify-center gap-1.5 md:hidden" aria-hidden="true">
        {Array.from({ length: state.count }, (_, index) => (
          <span
            key={index}
            className={`h-[7px] rounded-full transition-all ${
              index === state.active ? "w-5 bg-gold" : "w-[7px] bg-gold/30"
            }`}
          />
        ))}
      </div>
    </>
  );
}
