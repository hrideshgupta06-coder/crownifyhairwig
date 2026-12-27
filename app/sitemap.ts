import type { MetadataRoute } from "next";
import { cookiePolicy, disclaimer, privacyPolicy, termsAndConditions } from "@/data/legal";
import { pages } from "@/data/seo";
import { site } from "@/data/site";

export const dynamic = "force-static";

const legalPages = [privacyPolicy, termsAndConditions, cookiePolicy, disclaimer].map((document) => document.seo);

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(pages), ...legalPages].map(({ path }) => ({ url: new URL(path, site.url).toString() }));
}
