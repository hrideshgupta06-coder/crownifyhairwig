import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { processHeading, processSteps } from "@/data/process";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-space border-y border-gold/20 bg-charcoal/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="process-title" {...processHeading} className="mb-8 md:mb-14" />
        <SwipeRow label={processHeading.title} className="swipe-row-sm md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.number} className="gold-card rounded-3xl bg-charcoal p-5 md:p-7">
              <p className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient font-cinzel text-xl font-extrabold text-obsidian">
                {step.number}
              </p>
              <h2 className="mb-2 font-cinzel text-lg font-bold text-gold-light">{step.title}</h2>
              <p className="text-xs leading-relaxed text-gray-400">{step.description}</p>
            </div>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
