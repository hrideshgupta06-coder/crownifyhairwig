"use client";

import { useId, useState } from "react";

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="space-y-3.5">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="rounded-2xl border border-gold/25 bg-obsidian">
            <h2>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left"
              >
                <span className="text-sm font-semibold text-gold-light sm:text-base">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`text-xl transition-transform duration-300 ${open ? "rotate-45 text-gold-light" : "text-gold"}`}
                >
                  +
                </span>
              </button>
            </h2>
            <div id={`${id}-a${index}`} className="faq-panel" data-open={open}>
              <div className="overflow-hidden px-6 text-xs leading-relaxed text-gray-300 sm:text-sm">
                <p className="pb-4">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
