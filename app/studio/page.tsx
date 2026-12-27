import { PageShell } from "@/components/layout/PageShell";
import { Studio } from "@/components/sections/Studio";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.studio);

export default function Page() {
  return (
    <PageShell page={pages.studio}>
      <Studio />
    </PageShell>
  );
}
