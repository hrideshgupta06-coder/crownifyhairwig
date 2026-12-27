import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs, faqsHeading, faqsNote } from "@/data/faqs";
import { FaqAccordion } from "./FaqAccordion";

export function Faqs() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="section-space border-y border-gold/20 bg-charcoal/70">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="faqs-title" {...faqsHeading} />
        <FaqAccordion items={faqs} />
        <p className="mt-8 text-center text-[11px] leading-relaxed text-gray-500">{faqsNote}</p>
      </div>
    </section>
  );
}
