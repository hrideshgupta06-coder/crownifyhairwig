import type { Metadata } from "next";
import { socialImage } from "@/data/seo";
import { site } from "@/data/site";
import type { PageSeo } from "@/data/types";

export function pageMetadata(seo: PageSeo, social?: { title: string; description: string }): Metadata {
  const title = social?.title ?? seo.title;
  const description = social?.description ?? seo.description;
  const image = { url: socialImage.src, width: socialImage.width, height: socialImage.height, alt: socialImage.alt };
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.path },
    openGraph: { type: "website", siteName: site.name, locale: site.locale, url: seo.path, title, description, images: [image] },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
