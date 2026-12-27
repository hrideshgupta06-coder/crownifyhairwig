import { LegalPage } from "@/components/legal/LegalPage";
import { disclaimer } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(disclaimer.seo);

export default function Page() {
  return <LegalPage document={disclaimer} />;
}
