import { site } from "./site";
import type { IconName, RichString, SectionHeadingData } from "./types";

export const topStrip = { label: "Studio information", privacyNote: "100% Private & Confidential Men's Studio" };

export const hero = {
  badge: "Jaipur's Royal Men's Hair Studio",
  title: "Confidence, Crowned.",
  subtitle: "Natural Look. Perfect Fit.",
  text: "Experience painless, non-surgical men's hair wigs, custom hair patches, and invisible hairline fixing at **Crownify Hair Wig Studio** in Sector-19, Pratap Nagar, Jaipur. Walk in with hair thinning and walk out with natural, full-volume confidence in just 60 minutes." as RichString,
  features: ["100% Natural Human Hair", "Invisible Hairline", "Ultra Lightweight", "Non-Surgical & Painless"],
  callLabel: `Call Now ${site.phone.display}`,
  whatsappLabel: "WhatsApp Now",
  /** The steps listed in this card come from data/process.ts. */
  bookingCard: {
    eyebrow: "Private 1-on-1 Session",
    title: "Book Your Free Consultation",
    button: "Book Free Trial Now",
  },
  trust: [
    { icon: "🔒", label: "Safe & Secure" },
    { icon: "🛡️", label: "100% Confidential" },
    { icon: "⚡", label: "Quick Response" },
  ],
};

export const statsLabel = "Crownify at a glance";
export const stats = [
  { value: 100, suffix: "%", label: "Natural Human Hair" },
  { value: 60, suffix: " Min", label: "Instant Transformation" },
  { value: 100, suffix: "%", label: "Private Cabins" },
  { value: 7, suffix: " Days", label: "Open 10 AM – 10 PM" },
];

export const exploreHeading: SectionHeadingData = {
  eyebrow: "Explore Crownify",
  title: "Everything You Need to Know",
};

/** Cards on the home page, one for each main page. */
export const exploreCards: { icon: IconName; title: string; text: string; href: string }[] = [
  {
    icon: "bolt",
    title: "Our Specialized Services",
    text: "Precision men's hair fixing methods tailored to your lifestyle, scalp comfort, and styling goals.",
    href: "/services/",
  },
  {
    icon: "star",
    title: "Our Products & Signature Styles",
    text: "Custom-made men's hair systems, patches and wigs — every piece cut, matched and styled for you.",
    href: "/products/",
  },
  {
    icon: "check",
    title: "Before & After Gallery",
    text: "Real looks from the Crownify team — drag the slider to see the difference a natural hair wig makes.",
    href: "/gallery/",
  },
  {
    icon: "shield",
    title: "About Crownify",
    text: "Our men's exclusive studio delivers undetectable, natural hair replacement with royal Jaipur hospitality.",
    href: "/about/",
  },
  {
    icon: "phone",
    title: "Meet Our Experts",
    text: "Meet the team who will personally guide your consultation, hair matching and fitting.",
    href: "/team/",
  },
  {
    icon: "lines",
    title: "4-Step Process",
    text: "Simple steps to get your perfect hair system, from private consultation to care guide.",
    href: "/process/",
  },
  {
    icon: "pin",
    title: "Our Studio",
    text: "Find us at 190/233, Sector-19, near Saran Mata Temple. Look for the Crownify glass front.",
    href: "/studio/",
  },
  {
    icon: "clock",
    title: "Frequently Asked Questions",
    text: "Answers on cost, comfort, maintenance and daily life with a hair patch.",
    href: "/faqs/",
  },
  {
    icon: "mail",
    title: "Client Reviews",
    text: "Your honest review helps other men in Jaipur find a private, trusted studio.",
    href: "/reviews/",
  },
];

/** Call to action at the bottom of most pages. */
export const bookingCta = {
  title: "Book Your Free Consultation",
  text: "The first private consultation is free. Walk-ins are welcome from 10 AM to 10 PM on all days.",
  button: "Book Appointment",
};

export const about = {
  eyebrow: "About Crownify",
  title: "Trusted Men's Hair Fixing & Wig Studio in Pratap Nagar, Jaipur",
  card: {
    title: "Crownify Royal Standard",
    text: "100% hygienic private cabins • Custom scalp measurements • Zero surgical pain or side effects.",
  },
  paragraphs: [
    "At **Crownify Hair Wig Studio**, we understand that hair loss affects more than just appearance—it impacts your everyday confidence. Located conveniently near Saran Mata Temple in Sector-19, Pratap Nagar, our men's exclusive studio delivers undetectable, natural hair replacement with royal Jaipur hospitality.",
    "Every hair patch and wig is matched to your exact hair color, texture, wave pattern, and density inside a 100% private, sanitized consultation cabin. No surgery, no medicines, and zero side effects.",
  ] as RichString[],
  points: [
    "100% Private Consultation Cabins",
    "Custom Color & Density Matching",
    "Skin-Safe Medical-Grade Adhesives",
    "Zero Surgery & Zero Side Effects",
  ],
  callLabel: "Call Now",
  directionsLabel: "Get Directions",
};

export const whyHeading: SectionHeadingData = {
  eyebrow: "The Crownify Promise",
  title: "Why Choose Crownify?",
};

export const whyPoints = [
  {
    icon: "👑",
    title: "Experienced In-House Experts",
    description: "Trained men's hair replacement specialists dedicated to natural hairline artistry.",
  },
  {
    icon: "✨",
    title: "100% Natural Human Hair",
    description: "Soft, tangle-free Remy human hair that you can wash, comb, oil, and style naturally.",
  },
  {
    icon: "⭐",
    title: "See It Before You Finalize",
    description: "You inspect your look from every angle in our studio before finalizing your style.",
  },
  {
    icon: "💎",
    title: "Competitive & Transparent Pricing",
    description: "Honest Jaipur studio pricing with zero hidden charges and flexible system options.",
  },
  {
    icon: "🛡️",
    title: "Zero Side-Effects (Non-Invasive)",
    description: "No surgical scars, no oral medication, and dermatologist-safe adhesives.",
  },
  {
    icon: "🏋️",
    title: "Active-Lifestyle Friendly",
    description: "Sleep, shower, hit the gym, ride with a helmet, and swim with complete confidence.",
  },
];

export const reviews = {
  eyebrow: "Client Stories",
  title: "Visited Crownify? Tell Jaipur About It",
  text: "Your honest review helps other men in Jaipur find a private, trusted studio. It takes less than a minute on Google — your name only shows the way you choose on your Google account.",
  stars: "★★★★★",
  prompt: "Rate your Crownify experience on Google",
  writeLabel: "Write a Google Review",
  viewLabel: "See Us on Google Maps",
};

export const contact = {
  eyebrow: "Location & Timings",
  title: "Crownify Hair Wig Studio",
  phoneLabel: site.whatsappIsPhone ? "Phone / WhatsApp" : "Phone",
  emailLabel: "Email",
  hoursLabel: "Studio Timings",
  mapsLabel: "Open in Google Maps",
  whatsappLabel: "Ask Directions on WhatsApp",
  gmailLabel: "Email Us on Gmail",
  bookLabel: "Book Free Consultation",
};

export const footer = {
  text: "Confidence, Crowned. | Natural Look. Perfect Fit. Jaipur's trusted men's exclusive non-surgical hair wig & hair patch studio.",
  contactTitle: "Contact Us",
  mapsLabel: "View on Google Maps →",
  socialTitle: "Follow and Find Us",
  legalLabel: "Legal",
  cookieSettingsLabel: "Cookie Settings",
  copyright: "© 2026 Crownify Hair Wig Studio, Pratap Nagar, Jaipur. All rights reserved.",
};
