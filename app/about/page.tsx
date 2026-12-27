import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.about);

export default function Page() {
  return (
    <PageShell page={pages.about}>
      <About />
      <WhyChooseUs />
    </PageShell>
  );
}
