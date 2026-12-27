"use client";

import { useEffect, useRef, useState } from "react";
import { BookingLink } from "@/components/booking/BookingLink";
import { GmailLink } from "@/components/ui/GmailLink";
import { Icon } from "@/components/ui/Icon";
import { booking } from "@/data/booking";
import { headerNav } from "@/data/navigation";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { NavLink } from "./NavLink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? ui.closeMenu : ui.openMenu}
        onClick={() => setOpen(!open)}
        className="block rounded-xl border border-gold/55 bg-charcoal p-2.5 text-gold-light"
      >
        <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
      </button>
      <nav
        id="mobile-menu"
        aria-label={ui.mobileNav}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-y border-gold/20 bg-charcoal px-4 pb-6 pt-3"
      >
        <ul className="space-y-1.5">
          {headerNav.map((link) => (
            <li key={link.label}>
              <NavLink
                href={link.href}
                onClick={close}
                className="block rounded-xl px-4 py-2.5 text-sm text-gray-200 hover:bg-obsidian hover:text-gold-light"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <GmailLink className="col-span-2 rounded-full bg-white py-3 text-center text-xs font-bold text-gmail">
            {ui.mobileEmail}
          </GmailLink>
          <a
            href={site.phone.href}
            className="rounded-full border border-gold/50 bg-obsidian py-3 text-center text-xs font-semibold text-gold-light"
          >
            {ui.mobileCall}
          </a>
          <BookingLink
            onClick={close}
            className="rounded-full bg-gold-gradient py-3 text-center text-xs font-bold text-obsidian"
          >
            {booking.headerButton}
          </BookingLink>
        </div>
      </nav>
    </div>
  );
}
