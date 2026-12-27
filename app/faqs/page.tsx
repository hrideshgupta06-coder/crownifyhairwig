import { PageShell } from "@/components/layout/PageShell";
import { Faqs } from "@/components/sections/Faqs";
import { JsonLd } from "@/components/ui/JsonLd";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/structured-data";

export const metadata = pageMetadata(pages.faqs);

export default function Page() {
  return (
    <PageShell page={pages.faqs}>
      <JsonLd data={faqSchema()} />
      <Faqs />
    </PageShell>
  );
}
