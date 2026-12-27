import { PageShell } from "@/components/layout/PageShell";
import { Gallery } from "@/components/sections/Gallery";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.gallery);

export default function Page() {
  return (
    <PageShell page={pages.gallery}>
      <Gallery />
    </PageShell>
  );
}
