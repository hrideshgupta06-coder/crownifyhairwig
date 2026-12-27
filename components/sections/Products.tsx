"use client";

import { useState } from "react";
import { BookingLink } from "@/components/booking/BookingLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import {
  productButtonLabel,
  productFilterLabel,
  productFilters,
  products,
  productsHeading,
} from "@/data/products";

export function Products() {
  const [filter, setFilter] = useState<(typeof productFilters)[number]["id"]>("all");
  const visible = products.filter((product) => filter === "all" || product.category === filter);
  const categoryLabel = (id: string) => productFilters.find((item) => item.id === id)?.label;

  return (
    <section id="products" aria-labelledby="products-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="products-title" {...productsHeading} className="mb-8 md:mb-10" />
        <div
          role="group"
          aria-label={productFilterLabel}
          className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:mb-12"
        >
          {productFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`rounded-full border px-4 py-2 text-xs transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                filter === item.id
                  ? "border-transparent bg-gold-gradient bg-origin-border! font-bold text-obsidian"
                  : "border-gold/55 bg-charcoal font-medium text-gray-300 hover:border-gold-light"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <SwipeRow label={productsHeading.title} resetKey={filter} className="md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {visible.map((product) => (
            <article
              key={product.slug}
              id={product.slug}
              className="gold-card group flex flex-col justify-between rounded-3xl bg-charcoal p-4 md:p-6"
            >
              <div>
                <div className="mb-4 aspect-4/3 overflow-hidden rounded-2xl border border-gold/25 bg-obsidian">
                  <Photo
                    image={product.image}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-jaipur-text">
                  {categoryLabel(product.category)}
                </p>
                <h2 className="mt-1 font-cinzel text-lg font-bold text-gold-light">{product.name}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-400">{product.description}</p>
              </div>
              <BookingLink
                service={product.slug}
                context={product.name}
                className="mt-5 block w-full text-center rounded-xl bg-gold-gradient py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian"
              >
                {productButtonLabel}
              </BookingLink>
            </article>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
