import { BookingLink } from "@/components/booking/BookingLink";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { serviceButtonLabel, services, servicesHeading } from "@/data/services";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-space border-y border-gold/20 bg-charcoal/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="services-title" {...servicesHeading} className="mb-8 md:mb-14" />
        <SwipeRow label={servicesHeading.title} className="swipe-row-sm md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="gold-card flex flex-col justify-between rounded-3xl bg-obsidian p-5 md:p-7"
            >
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-charcoal text-gold-light md:mb-5 md:h-14 md:w-14">
                  <Icon name={service.icon} className="h-7 w-7" strokeWidth={1.7} />
                </div>
                <h2 className="mb-2 font-cinzel text-xl font-bold text-gold-light">{service.name}</h2>
                <p className="mb-6 text-xs leading-relaxed text-gray-400 sm:text-sm">{service.description}</p>
              </div>
              <BookingLink
                service={service.slug}
                context={service.name}
                className="block w-full rounded-xl border border-gold/45 bg-charcoal py-3 text-center text-xs font-bold uppercase tracking-wider text-gold-light transition-all hover:bg-gold hover:text-obsidian"
              >
                {serviceButtonLabel}
              </BookingLink>
            </article>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
