import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { footer } from "@/data/home";
import { footerColumns, legalLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

const titleClass = "mb-3 font-cinzel text-sm font-bold uppercase tracking-wider text-gold-light";
const legalClass = "inline-block py-1 hover:text-gold-light hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-charcoal pb-24 pt-10 md:pb-10 md:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-gold/20 pb-8 md:grid-cols-2 md:gap-10 md:pb-10 lg:grid-cols-[1.3fr_1fr_1.1fr_1.1fr_1.3fr] lg:gap-8">
          <div>
            <p className="font-cinzel text-xl font-extrabold tracking-widest text-gold-gradient">{site.brand}</p>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.25em] text-gold-light">{site.brandSubtitle}</p>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">{footer.text}</p>
            <SocialLinks />
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className={column.hideOnPhones ? "hidden md:block" : ""}>
              <h2 className={titleClass}>{column.title}</h2>
              <ul className="grid grid-cols-2 gap-x-4 text-xs text-gray-400 md:block">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="inline-block py-1 hover:text-gold-light">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className={titleClass}>{footer.contactTitle}</h2>
            <address className="text-xs not-italic leading-relaxed text-gray-400">{site.address.full}</address>
            <a
              href={site.phone.href}
              className="mt-2 block w-fit py-1 text-sm font-bold text-gold-light hover:underline"
            >
              {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="block w-fit break-all py-1 text-xs text-gray-300 hover:text-gold-light"
            >
              {site.email}
            </a>
            <a
              href={site.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-xs text-gold-light/80 hover:underline"
            >
              {footer.mapsLabel}
            </a>
            <p className="mt-1 text-xs text-gray-500">{site.hours.long}</p>
          </div>
        </div>
        <nav aria-label={footer.legalLabel} className="pt-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-gray-400">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={legalClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={legalClass} />
            </li>
          </ul>
        </nav>
        <p className="pt-4 text-center text-xs text-gray-500">{footer.copyright}</p>
      </div>
    </footer>
  );
}
