import { LegalPage } from "@/components/legal/LegalPage";
import { termsAndConditions } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(termsAndConditions.seo);

export default function Page() {
  return <LegalPage document={termsAndConditions} />;
}
