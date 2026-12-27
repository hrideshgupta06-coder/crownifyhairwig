import { PageShell } from "@/components/layout/PageShell";
import { Contact } from "@/components/sections/Contact";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.contact);

export default function Page() {
  return (
    <PageShell page={pages.contact} showCta={false}>
      <Contact />
    </PageShell>
  );
}
