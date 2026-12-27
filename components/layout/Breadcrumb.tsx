import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { pages } from "@/data/seo";
import type { PageSeo } from "@/data/types";
import { ui } from "@/data/ui";
import { breadcrumbSchema } from "@/lib/structured-data";

export function Breadcrumb({ page }: { page: PageSeo }) {
  return (
    <nav aria-label={ui.breadcrumb} className="mb-6 text-xs text-gray-400">
      <JsonLd data={breadcrumbSchema([pages.home, page])} />
      <ol className="flex gap-2">
        <li>
          <Link href={pages.home.path} className="py-1 text-gold-light underline underline-offset-2">
            {pages.home.label}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{page.label}</li>
      </ol>
    </nav>
  );
}
