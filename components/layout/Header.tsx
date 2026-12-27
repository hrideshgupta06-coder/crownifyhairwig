import Link from "next/link";
import { BookingLink } from "@/components/booking/BookingLink";
import { booking } from "@/data/booking";
import { headerNav } from "@/data/navigation";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { CrownLogo } from "./CrownLogo";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { NavLink } from "./NavLink";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-obsidian/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-(--header-height) items-center justify-between">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/55 bg-charcoal shadow-lg transition-colors group-hover:border-gold-light">
              <CrownLogo className="h-7 w-7" />
            </span>
            <span className="flex flex-col">
              <span className="font-cinzel text-lg font-extrabold leading-none tracking-widest text-gold-gradient sm:text-xl">
                {site.brand}
              </span>{" "}
              <span className="mt-1 text-[9px] uppercase tracking-[0.26em] text-gold-light/85 sm:text-[10px]">
                {site.brandSubtitle}
              </span>
            </span>
          </Link>

          <nav aria-label={ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
              {headerNav.map((item) =>
                item.children ? (
                  <NavDropdown key={item.label} item={item} />
                ) : (
                  <li key={item.label}>
                    <NavLink href={item.href} className="transition-colors hover:text-gold-light">
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <BookingLink className="hidden items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-bold text-obsidian shadow-lg shadow-gold/20 transition-transform hover:scale-105 sm:inline-flex">
              {booking.headerButton}
            </BookingLink>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
