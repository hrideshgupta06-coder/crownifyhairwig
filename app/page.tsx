import { OldLinkRedirect } from "@/components/layout/OldLinkRedirect";
import { Areas } from "@/components/sections/Areas";
import { BookingCta } from "@/components/sections/BookingCta";
import { Explore } from "@/components/sections/Explore";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeSocial, pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/structured-data";

export const metadata = pageMetadata(pages.home, homeSocial);

export default function HomePage() {
  return (
    <>
      <OldLinkRedirect />
      <JsonLd data={businessSchema()} />
      <Hero />
      <Stats />
      <Explore />
      <Areas />
      <BookingCta />
    </>
  );
}
