import { PageShell } from "@/components/layout/PageShell";
import { Reviews } from "@/components/sections/Reviews";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.reviews);

export default function Page() {
  return (
    <PageShell page={pages.reviews}>
      <Reviews />
    </PageShell>
  );
}
