"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "@/data/types";
import { ui } from "@/data/ui";
import { fill } from "@/lib/fill";
import { NavLink } from "./NavLink";

const itemClass = "block w-full rounded-xl px-3.5 py-2 text-left text-xs hover:bg-obsidian hover:text-gold-light";

/** Opens on hover, or with the arrow button for keyboard and touch users. */
export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <li
      className="nav-dropdown relative py-2"
      data-open={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <span className="inline-flex items-center">
        <NavLink href={item.href} className="transition-colors hover:text-gold-light">
          {item.label}
        </NavLink>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={fill(ui.showSubmenu, { label: item.label })}
          onClick={() => setOpen(!open)}
          className="-mr-1.5 flex h-6 w-6 items-center justify-center rounded hover:text-gold-light"
        >
          <Icon name="chevron" className="h-3.5 w-3.5" />
        </button>
      </span>
      <ul
        id={menuId}
        className="nav-dropdown-menu absolute left-0 top-full w-60 space-y-1 rounded-2xl border border-gold/35 bg-charcoal p-2 shadow-2xl"
      >
        {item.children?.map((child) => (
          <li key={child.label}>
            <Link href={child.href} className={itemClass} onClick={() => setOpen(false)}>
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
