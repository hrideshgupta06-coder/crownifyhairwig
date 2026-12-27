import { PageShell } from "@/components/layout/PageShell";
import { Services } from "@/components/sections/Services";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.services);

export default function Page() {
  return (
    <PageShell page={pages.services}>
      <Services />
    </PageShell>
  );
}
