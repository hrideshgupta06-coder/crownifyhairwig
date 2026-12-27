import Link from "next/link";
import type { ReactNode } from "react";
import { pages } from "@/data/seo";

interface Props {
  /** Slug of the service or product to select on the booking page. */
  service?: string;
  className?: string;
  onClick?: () => void;
  /** Extra text for screen readers when several links share the same label. */
  context?: string;
  children: ReactNode;
}

export function BookingLink({ service, className, onClick, context, children }: Props) {
  const href = service ? `${pages.book.path}?service=${service}` : pages.book.path;
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
      {context && <span className="sr-only">: {context}</span>}
    </Link>
  );
}
