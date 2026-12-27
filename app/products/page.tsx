import { PageShell } from "@/components/layout/PageShell";
import { Products } from "@/components/sections/Products";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pages.products);

export default function Page() {
  return (
    <PageShell page={pages.products}>
      <Products />
    </PageShell>
  );
}
