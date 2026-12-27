import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { whyHeading, whyPoints } from "@/data/home";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h2" id="why-title" {...whyHeading} className="mb-8 md:mb-14" />
        <SwipeRow label={whyHeading.title} className="swipe-row-sm md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {whyPoints.map((point) => (
            <div
              key={point.title}
              className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-obsidian p-5 md:p-6"
            >
              <span aria-hidden="true" className="text-2xl text-gold">
                {point.icon}
              </span>
              <div>
                <h3 className="font-cinzel text-base font-bold text-gold-light">{point.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-400">{point.description}</p>
              </div>
            </div>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
