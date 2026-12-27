import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(privacyPolicy.seo);

export default function Page() {
  return <LegalPage document={privacyPolicy} />;
}
