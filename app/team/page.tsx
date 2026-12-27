import { PageShell } from "@/components/layout/PageShell";
import { Team } from "@/components/sections/Team";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.team);

export default function Page() {
  return (
    <PageShell page={pages.team}>
      <Team />
    </PageShell>
  );
}
