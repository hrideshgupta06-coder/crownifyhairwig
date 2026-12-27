import type { ReactNode } from "react";
import { BookingCta } from "@/components/sections/BookingCta";
import type { PageSeo } from "@/data/types";
import { Breadcrumb } from "./Breadcrumb";

interface Props {
  page: PageSeo;
  /** Hide the booking call to action on pages that already have one. */
  showCta?: boolean;
  children: ReactNode;
}

/** Breadcrumb, page content and a booking call to action. */
export function PageShell({ page, showCta = true, children }: Props) {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8 [&>nav]:mb-5">
        <Breadcrumb page={page} />
      </div>
      {children}
      {showCta && <BookingCta />}
    </>
  );
}
