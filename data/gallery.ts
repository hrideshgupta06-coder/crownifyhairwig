import type { BeforeAfter, ImageData, SectionHeadingData } from "./types";

export const galleryHeading: SectionHeadingData = {
  eyebrow: "Transformations",
  title: "Before & After Studio Gallery",
  intro: "Real looks from the Crownify team — drag the slider to see the difference a natural hair wig makes.",
};

export const galleryLabels = { before: "Before", after: "After" };

export const beforeAfter: BeforeAfter[] = [
  {
    name: "Dr. Chetan Kumar Gupta",
    role: "Owner",
    caption: "Hair Wig Solution",
    position: "center",
    sliderLabel: "Before and after comparison – Dr. Chetan Kumar Gupta",
    before: {
      src: "/images/ba-chetan-before.webp",
      alt: "Before: Dr. Chetan Kumar Gupta with hair loss",
      width: 800,
      height: 776,
    },
    after: {
      src: "/images/ba-chetan-after.webp",
      alt: "After: Dr. Chetan Kumar Gupta with Crownify hair wig solution",
      width: 800,
      height: 776,
    },
  },
  {
    name: "Dr. Satish Chand",
    role: "MD Acupuncturist",
    caption: "Hair Wig Solution",
    position: "top",
    sliderLabel: "Before and after comparison – Dr. Satish Chand",
    before: {
      src: "/images/ba-satish-before.webp",
      alt: "Before: Dr. Satish Chand with hair loss",
      width: 800,
      height: 1072,
    },
    after: {
      src: "/images/ba-satish-after.webp",
      alt: "After: Dr. Satish Chand with Crownify hair wig solution",
      width: 800,
      height: 1072,
    },
  },
];

export const sliderNote =
  "Drag the gold line on each photo to compare. Results vary from person to person — see more transformations during your private consultation.";

export const showcase: { title: string; note: string; wide: ImageData; narrow: ImageData } = {
  title: "Transformation Showcase",
  note: "Showcase visuals above are illustrations. Individual results vary.",
  wide: {
    src: "/images/crownify-transformations.webp",
    alt: "Before and after: natural hair patches, wig systems and crown coverage at Crownify Hair Wig Studio",
    width: 680,
    height: 456,
  },
  narrow: {
    src: "/images/crownify-natural-volume.webp",
    alt: "Before and after natural volume with 100% natural human hair system",
    width: 381,
    height: 510,
  },
};

export const cases = [
  {
    tag: "Front Hairline",
    title: "Receding Hairline Restoration",
    description:
      "Ultra-thin Swiss lace front patch blended with natural side hair for a completely invisible hairline in 60 minutes.",
  },
  {
    tag: "Crown Area",
    title: "Crown Coverage System",
    description:
      "100% human hair crown patch restoring full back and top density with natural swirl direction.",
  },
  {
    tag: "Full Volume",
    title: "Full Volume Men's Wig",
    description:
      "Custom-styled full coverage men's wig engineered for breathable daily comfort and active routines.",
  },
];

export const studioHeading: SectionHeadingData = {
  eyebrow: "Our Studio",
  title: "Visit Crownify in Pratap Nagar",
  intro:
    "Find us at 190/233, Sector-19, near Saran Mata Temple. Look for the Crownify glass front — private cabins inside.",
};

export const studioPhotos: { image: ImageData; caption: string }[] = [
  {
    image: {
      src: "/images/crownify-studio-front.webp",
      alt: "Crownify Hair Wig Studio front, Sector-19 Pratap Nagar, Jaipur",
      width: 680,
      height: 380,
    },
    caption: "Studio front • Hair Systems • Wigs • Hair Patches",
  },
  {
    image: {
      src: "/images/crownify-studio-window.webp",
      alt: "Crownify studio window – premium hair services for men in Jaipur",
      width: 680,
      height: 380,
    },
    caption: "Premium services for men • Private consultation",
  },
];
