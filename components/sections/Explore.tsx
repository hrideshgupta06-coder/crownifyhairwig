import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { exploreCards, exploreHeading } from "@/data/home";

export function Explore() {
  return (
    <section aria-labelledby="explore-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h2" id="explore-title" {...exploreHeading} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {exploreCards.map((card) => (
            <li key={card.href} className="gold-card relative flex gap-4 rounded-3xl bg-charcoal p-5 md:p-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-obsidian text-gold-light">
                <Icon name={card.icon} className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-gold-light">
                  {/* The link covers the whole card. */}
                  <Link href={card.href} className="after:absolute after:inset-0 after:rounded-3xl">
                    {card.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">{card.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
