"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface Props {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

/** Menu link that highlights itself on its own page. */
export function NavLink({ href, className = "", onClick, children }: Props) {
  const current = withSlash(usePathname()) === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={`${className} aria-[current=page]:font-semibold aria-[current=page]:text-gold-light`}
    >
      {children}
    </Link>
  );
}
