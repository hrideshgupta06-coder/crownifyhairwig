import { Icon } from "@/components/ui/Icon";
import { topStrip } from "@/data/home";
import { site } from "@/data/site";

export function TopStrip() {
  return (
    <section
      aria-label={topStrip.label}
      className="border-b border-gold/20 bg-charcoal text-[11px] text-gray-300 sm:text-xs"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="pin" className="h-3.5 w-3.5 text-gold" />
            {site.address.short}
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Icon name="clock" className="h-3.5 w-3.5 text-gold" />
            {site.hours.short}
          </span>
          <a
            href={site.phone.href}
            className="inline-flex min-h-6 items-center gap-1.5 font-semibold text-gold-light hover:underline"
          >
            <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
            {site.phone.display}
          </a>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-jaipur/40 bg-jaipur/15 px-3 py-0.5 font-medium text-gold-light">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-jaipur-bright" />
          {topStrip.privacyNote}
        </div>
      </div>
    </section>
  );
}
