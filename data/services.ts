import type { SectionHeadingData, Service } from "./types";

export const servicesHeading: SectionHeadingData = {
  eyebrow: "Non-Surgical Solutions",
  title: "Our Specialized Services",
  intro: "Precision men's hair fixing methods tailored to your lifestyle, scalp comfort, and styling goals.",
};

export const serviceButtonLabel = "Book This Service";

export const services: Service[] = [
  {
    slug: "hair-bonding",
    name: "Hair Bonding",
    icon: "bolt",
    description:
      "Secure, skin-friendly medical-grade bonding that holds your hair system firmly for 3–5 weeks. Swim, gym, and sleep worry-free.",
  },
  {
    slug: "hair-weaving",
    name: "Hair Weaving",
    icon: "lines",
    description:
      "100% glue-free, breathable attachment where the hair patch is micro-woven securely with your existing side hair for all-day airflow.",
  },
  {
    slug: "hair-clipping",
    name: "Hair Clipping",
    icon: "clip",
    description:
      "Easy-to-wear, self-removable clip-on hair system ideal for men who prefer removing their patch at home without adhesives.",
  },
  {
    slug: "hair-taping",
    name: "Hair Taping",
    icon: "shield",
    description:
      "Hypoallergenic, waterproof double-sided medical tape offering quick maintenance, clean removal, and strong daily hold.",
  },
  {
    slug: "natural-hair-patches",
    name: "Natural Hair Patches",
    icon: "check",
    description:
      "100% Virgin Human Hair patches custom-cut and blended to cover crown thinning or receding hairlines with an invisible front edge.",
  },
  {
    slug: "full-hair-replacement-mens-wigs",
    name: "Full Hair Replacement / Men's Wigs",
    icon: "star",
    description:
      "Complete full-head coverage crafted with ultra-lightweight breathable bases, styled by expert barbers for a natural royal look.",
  },
];
