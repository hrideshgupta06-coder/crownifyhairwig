"use client";

import { useRef } from "react";
import { consent } from "@/data/consent";
import { site } from "@/data/site";
import { answerAll } from "@/lib/consent-store";
import { useConsent } from "./ConsentProvider";

/** The Google map is added to the page only after the visitor allows it. */
export function MapEmbed() {
  const { choices, save } = useConsent();
  const container = useRef<HTMLDivElement>(null);
  const { map } = consent;

  return (
    <div
      ref={container}
      tabIndex={-1}
      className="min-h-[240px] overflow-hidden rounded-2xl border border-gold/30 bg-obsidian sm:min-h-[380px] lg:col-span-12"
    >
      {choices.maps ? (
        <iframe
          title={map.title}
          src={site.maps.embed}
          className="block h-[240px] w-full border-0 sm:h-[380px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="flex min-h-[inherit] flex-col items-center justify-center gap-3 p-6 text-center">
          <h2 className="font-cinzel text-lg font-bold text-gold-light">{map.placeholderTitle}</h2>
          <p className="text-sm text-gray-200">{site.address.full}</p>
          <p className="max-w-lg text-xs leading-relaxed text-gray-400">{map.placeholderText}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="rounded-xl bg-gold-gradient px-6 py-3 text-sm font-bold text-obsidian"
              onClick={() => {
                // Allows the map only; anything not chosen yet stays off.
                save({ ...answerAll(false), ...choices, maps: true });
                container.current?.focus();
              }}
            >
              {map.load}
            </button>
            <a
              href={site.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-gold/55 px-6 py-3 text-sm font-semibold text-gold-light hover:bg-gold/10"
            >
              {map.open}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
