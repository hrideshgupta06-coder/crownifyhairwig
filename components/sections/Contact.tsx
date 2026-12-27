import { BookingLink } from "@/components/booking/BookingLink";
import { MapEmbed } from "@/components/consent/MapEmbed";
import { GmailLink } from "@/components/ui/GmailLink";
import { Icon } from "@/components/ui/Icon";
import { booking } from "@/data/booking";
import { contact } from "@/data/home";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/messages";

const termClass = "text-[11px] font-semibold uppercase tracking-wider text-gold-light";
const buttonClass = "w-full rounded-xl px-6 py-3.5 text-center text-sm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-gold/35 bg-charcoal p-5 shadow-2xl sm:p-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-jaipur-text">{contact.eyebrow}</p>
            <h1 id="contact-title" className="mt-2 font-cinzel text-3xl font-bold text-gold-gradient sm:text-4xl">
              {contact.title}
            </h1>
            <address className="mt-3 text-sm not-italic leading-relaxed text-gray-300">{site.address.full}</address>
            <dl className="mt-5 flex flex-wrap gap-6 text-sm">
              <div>
                <dt className={termClass}>{contact.phoneLabel}</dt>
                <dd>
                  <a href={site.phone.href} className="inline-block py-0.5 font-bold text-white hover:text-gold-light">
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={termClass}>{contact.emailLabel}</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-block break-all py-0.5 font-bold text-white hover:text-gold-light"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={termClass}>{contact.hoursLabel}</dt>
                <dd className="py-0.5 text-gray-200">{site.hours.long}</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <a
              href={site.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} border border-gold/50 bg-obsidian font-semibold text-gold-light transition-colors hover:bg-gold/10`}
            >
              {contact.mapsLabel}
            </a>
            <a
              href={whatsappLink(booking.messages.whatsappDirections)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} bg-whatsapp font-bold text-obsidian hover:opacity-95`}
            >
              {contact.whatsappLabel}
            </a>
            <GmailLink
              className={`${buttonClass} inline-flex items-center justify-center gap-2 bg-white font-bold text-gmail hover:bg-gray-100`}
            >
              <Icon name="mail" className="h-5 w-5" />
              {contact.gmailLabel}
            </GmailLink>
            <BookingLink className={`${buttonClass} bg-gold-gradient font-bold text-obsidian shadow-lg`}>
              {contact.bookLabel}
            </BookingLink>
          </div>
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
