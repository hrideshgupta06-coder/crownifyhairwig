"use client";

import { useEffect, useRef } from "react";
import { RichText } from "@/components/ui/RichText";
import { consent } from "@/data/consent";
import type { ConsentChoices } from "@/data/types";
import { answerAll } from "@/lib/consent-store";

const choiceButton =
  "rounded-xl bg-gold-gradient px-5 py-3 text-sm font-bold text-obsidian";

export function CookieBanner({ onSave, onManage }: { onSave: (choices: ConsentChoices) => void; onManage: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { banner } = consent;

  useEffect(() => {
    const root = document.documentElement;
    const element = ref.current;
    if (!element) return;
    root.dataset.consentOpen = "";
    const observer = new ResizeObserver(() =>
      root.style.setProperty("--consent-height", `${element.offsetHeight + 24}px`),
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete root.dataset.consentOpen;
      root.style.removeProperty("--consent-height");
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-label={banner.label}
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-4xl rounded-2xl border border-gold/50 bg-charcoal p-4 shadow-2xl sm:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <div className="flex-1">
          <h2 className="font-cinzel text-base font-bold text-gold-light">{banner.title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-gray-300 sm:text-sm">
            <RichText text={banner.text} />
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 md:w-72">
          <button type="button" className={choiceButton} onClick={() => onSave(answerAll(true))}>
            {banner.accept}
          </button>
          <button type="button" className={choiceButton} onClick={() => onSave(answerAll(false))}>
            {banner.reject}
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            className="col-span-2 rounded-xl border border-gold/55 bg-obsidian px-5 py-2.5 text-sm font-semibold text-gold-light hover:border-gold-light"
            onClick={onManage}
          >
            {banner.manage}
          </button>
        </div>
      </div>
    </section>
  );
}
