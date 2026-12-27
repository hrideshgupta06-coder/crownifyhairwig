import type { Metadata } from "next";
import Link from "next/link";
import { notFoundSeo } from "@/data/seo";
import { notFoundPage } from "@/data/ui";

export const metadata: Metadata = notFoundSeo;

export default function NotFound() {
  return (
    <div className="royal-bg px-4 py-24 text-center md:py-36">
      <p aria-hidden="true" className="font-cinzel text-7xl font-extrabold text-gold-gradient">
        {notFoundPage.code}
      </p>
      <h1 className="mt-4 font-cinzel text-3xl font-bold text-gold-light">{notFoundPage.title}</h1>
      <p className="mt-3 text-gray-300">{notFoundPage.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-bold text-obsidian">
          {notFoundPage.homeLabel}
        </Link>
        <Link
          href="/contact/"
          className="rounded-full border border-gold/50 bg-charcoal px-7 py-3.5 text-sm font-semibold text-gold-light hover:bg-gold/10"
        >
          {notFoundPage.contactLabel}
        </Link>
      </div>
    </div>
  );
}
