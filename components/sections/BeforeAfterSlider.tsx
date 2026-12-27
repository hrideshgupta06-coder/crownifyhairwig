"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { galleryLabels } from "@/data/gallery";
import type { BeforeAfter } from "@/data/types";
import { ui } from "@/data/ui";
import { fill } from "@/lib/fill";

const tagClass =
  "pointer-events-none absolute top-2 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider sm:px-4 sm:py-1.5 sm:text-xs md:top-4";

export function BeforeAfterSlider({ item }: { item: BeforeAfter }) {
  const [value, setValue] = useState(50);
  const imageClass = `absolute inset-0 h-full w-full object-cover ${
    item.position === "top" ? "object-top" : "object-center"
  }`;

  return (
    <div className="comparison relative aspect-4/5 select-none overflow-hidden rounded-3xl border-2 border-gold/45 bg-obsidian shadow-2xl">
      <Photo image={item.after} draggable={false} className={imageClass} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <Photo image={item.before} draggable={false} className={imageClass} />
      </div>
      <span
        aria-hidden="true"
        className={`${tagClass} left-2 border border-gray-500 bg-obsidian/85 text-gray-200 md:left-4`}
      >
        {galleryLabels.before}
      </span>
      <span aria-hidden="true" className={`${tagClass} right-2 bg-gold-gradient text-obsidian md:right-4`}>
        {galleryLabels.after}
      </span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-gold-light shadow-[0_0_12px_var(--color-gold-light)]"
        style={{ left: `${value}%` }}
      >
        <div className="absolute bottom-5 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-obsidian bg-gold-gradient text-xs font-bold text-obsidian shadow-[0_0_18px_rgb(212_175_55/0.9)] md:h-11 md:w-11 md:text-sm">
          {ui.sliderHandle}
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        aria-label={item.sliderLabel}
        aria-valuetext={fill(ui.sliderValue, { value: String(value) })}
        className="comparison-slider absolute inset-0 z-20 h-full w-full"
      />
    </div>
  );
}
