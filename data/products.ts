import type { Product, ProductCategory, SectionHeadingData } from "./types";

export const productsHeading: SectionHeadingData = {
  eyebrow: "Premium Collection",
  title: "Our Products & Signature Styles",
  intro:
    "Custom-made men's hair systems, patches and wigs — every piece cut, matched and styled for you in our Pratap Nagar studio.",
};

export const productButtonLabel = "Inquire About This Style";
export const productFilterLabel = "Filter products by type";

export const productFilters: { id: "all" | ProductCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "systems", label: "Hair Systems" },
  { id: "patches", label: "Hair Patches" },
  { id: "wigs", label: "Custom Wigs" },
];

const size = { width: 1200, height: 900 };

export const products: Product[] = [
  {
    slug: "classic-side-part-wig",
    name: "Classic Side Part Wig",
    category: "wigs",
    description: "Sharp executive side part with natural tapered sideburns and lightweight breathable cap.",
    image: {
      src: "/images/product-classic-side-part.webp",
      alt: "Classic Side Part Wig – men's custom wig, Crownify Jaipur",
      ...size,
    },
  },
  {
    slug: "natural-messy-style-system",
    name: "Natural Messy Style System",
    category: "systems",
    description: "Effortless modern wavy volume crafted from 100% soft human hair for a youthful everyday look.",
    image: {
      src: "/images/product-natural-messy-style.webp",
      alt: "Natural Messy Style men's hair system – 100% human hair",
      ...size,
    },
  },
  {
    slug: "volume-pompadour-system",
    name: "Volume Pompadour System",
    category: "systems",
    description: "High-density royal lift with an undetectable front lace hairline for slicked-back styling.",
    image: {
      src: "/images/product-volume-pompadour.webp",
      alt: "Volume Pompadour hair system – back view",
      ...size,
    },
  },
  {
    slug: "receding-hairline-front-patch",
    name: "Receding Hairline Front Patch",
    category: "patches",
    description: "Targeted frontal hair patch designed specifically to restore temple recession seamlessly.",
    image: {
      src: "/images/product-front-hairline-patch.webp",
      alt: "Receding hairline front patch – before and after",
      ...size,
    },
  },
  {
    slug: "ultra-thin-skin-poly-base",
    name: "Ultra-Thin Skin / Poly Base",
    category: "patches",
    description: "0.06mm transparent skin-like base that mimics your real scalp for an ultra-realistic close-up look.",
    image: {
      src: "/images/product-skin-poly-base.webp",
      alt: "Ultra-thin 0.06 mm skin / poly base hair patch",
      ...size,
    },
  },
  {
    slug: "breathable-swiss-lace-system",
    name: "Breathable Swiss Lace System",
    category: "systems",
    description: "Feather-light, airy Swiss lace engineered specifically for Jaipur summers and active lifestyles.",
    image: {
      src: "/images/product-swiss-lace-system.webp",
      alt: "Breathable Swiss lace hair system base",
      ...size,
    },
  },
];
