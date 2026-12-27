import { LegalPage } from "@/components/legal/LegalPage";
import { cookiePolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(cookiePolicy.seo);

export default function Page() {
  return <LegalPage document={cookiePolicy} />;
}
