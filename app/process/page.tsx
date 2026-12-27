import { PageShell } from "@/components/layout/PageShell";
import { Process } from "@/components/sections/Process";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.process);

export default function Page() {
  return (
    <PageShell page={pages.process}>
      <Process />
    </PageShell>
  );
}
