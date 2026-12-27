import { PageShell } from "@/components/layout/PageShell";
import { BookingForm } from "@/components/booking/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bookingHeading } from "@/data/booking";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.book);

export default function Page() {
  return (
    <PageShell page={pages.book} showCta={false}>
      <section aria-labelledby="book-title" className="royal-bg section-space">
        <div className="px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" id="book-title" {...bookingHeading} />
          <BookingForm />
        </div>
      </section>
    </PageShell>
  );
}
