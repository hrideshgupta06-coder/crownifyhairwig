import { areas } from "@/data/areas";
import { faqs } from "@/data/faqs";
import { businessImage, businessType } from "@/data/seo";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social";
import type { PageSeo } from "@/data/types";

const absolute = (path: string) => new URL(path, site.url).toString();

export function businessSchema() {
  const profiles = socialLinks
    // A platform's home page is only a placeholder, not one of our profiles.
    .filter((link) => link.isProfile && link.href && new URL(link.href).pathname !== "/")
    .map((link) => link.href);
  return {
    "@context": "https://schema.org",
    "@type": businessType,
    "@id": `${site.url}/#business`,
    name: site.name,
    url: absolute("/"),
    logo: absolute(site.logo.src),
    image: absolute(businessImage),
    telephone: site.phone.schema,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.maps.link,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: areas,
    ...(profiles.length > 0 && { sameAs: profiles }),
  };
}

export function breadcrumbSchema(trail: PageSeo[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ label, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: absolute(path),
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
