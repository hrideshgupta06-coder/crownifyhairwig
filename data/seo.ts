import { site } from "./site";
import type { PageSeo } from "./types";

/** Browser title, search description, address and short name of every main page. */
export const pages = {
  home: {
    title: "Hair Patch & Men's Hair Wig in Pratap Nagar, Jaipur | Crownify Hair Wig Studio",
    description:
      `Crownify Hair Wig Studio, Sector-19 Pratap Nagar, Jaipur: non-surgical men's hair patches, hair wigs, hair bonding, weaving, clipping & taping with 100% natural human hair. Private studio, open 10 AM – 10 PM all days. Call ${site.phone.display}.`,
    path: "/",
    label: "Home",
  },
  about: {
    title: "About Our Men's Hair Studio in Jaipur | Crownify",
    description:
      "Crownify is a men's exclusive hair fixing and wig studio near Saran Mata Temple, Sector-19, Pratap Nagar, Jaipur, with private consultation cabins.",
    path: "/about/",
    label: "About",
  },
  team: {
    title: "Meet Our Hair Replacement Experts | Crownify Jaipur",
    description:
      "Meet the Crownify team who guide your consultation, hair matching and fitting at our men's hair studio in Pratap Nagar, Jaipur.",
    path: "/team/",
    label: "Team",
  },
  services: {
    title: "Hair Bonding, Weaving, Clipping & Taping in Jaipur | Crownify",
    description:
      "Non-surgical men's hair fixing in Jaipur: hair bonding, weaving, clipping, taping, natural hair patches and full hair replacement. Book a free consultation.",
    path: "/services/",
    label: "Services",
  },
  products: {
    title: "Men's Hair Systems, Patches & Custom Wigs in Jaipur | Crownify",
    description:
      "See Crownify's men's hair systems, hair patches and custom wigs, including Swiss lace, thin skin and front hairline styles, cut and matched in Jaipur.",
    path: "/products/",
    label: "Products",
  },
  process: {
    title: "Our 4-Step Hair Fixing Process | Crownify Jaipur",
    description:
      "How it works at Crownify Jaipur: private consultation, custom hair matching, non-surgical fixing, then styling and a home care guide.",
    path: "/process/",
    label: "Process",
  },
  gallery: {
    title: "Hair Patch Before & After Photos | Crownify Jaipur",
    description:
      "Compare before and after photos of the Crownify team and see hairline, crown and full-volume hair system examples. Individual results vary.",
    path: "/gallery/",
    label: "Gallery",
  },
  studio: {
    title: "Visit Our Hair Studio in Pratap Nagar, Jaipur | Crownify",
    description:
      "See the Crownify studio at 190/233, Sector-19, near Saran Mata Temple, Pratap Nagar, Jaipur. Private cabins, open 10 AM – 10 PM all days.",
    path: "/studio/",
    label: "Studio",
  },
  faqs: {
    title: "Hair Patch & Wig FAQs: Cost, Care and Comfort | Crownify Jaipur",
    description:
      "Answers about hair patch cost in Jaipur, comfort, sleeping, swimming, maintenance and how long a hair system lasts.",
    path: "/faqs/",
    label: "FAQs",
  },
  reviews: {
    title: "Review Crownify Hair Wig Studio on Google | Jaipur",
    description:
      "Visited Crownify Hair Wig Studio in Pratap Nagar, Jaipur? Share your honest review on Google or find us on Google Maps.",
    path: "/reviews/",
    label: "Reviews",
  },
  contact: {
    title: "Contact & Directions | Crownify Hair Wig Studio, Jaipur",
    description:
      `Call ${site.phone.display}, message us on WhatsApp, email us, or visit 190/233, Sector-19, Pratap Nagar, Jaipur 302033. Open 10 AM – 10 PM all days.`,
    path: "/contact/",
    label: "Contact",
  },
  book: {
    title: "Book a Free Hair Consultation in Jaipur | Crownify",
    description:
      "Choose a service, date and time, then send your appointment request to Crownify Hair Wig Studio, Jaipur on WhatsApp.",
    path: "/book-appointment/",
    label: "Book Appointment",
  },
} satisfies Record<string, PageSeo>;

/** Shown when the home page is shared on WhatsApp, Facebook or X. */
export const homeSocial = {
  title: "Crownify Hair Wig Studio | Hair Patch & Men's Wigs, Pratap Nagar, Jaipur",
  description:
    "Non-surgical men's hair patches & wigs with 100% natural human hair. Private studio in Sector-19, Pratap Nagar, Jaipur.",
};

export const socialImage = site.logo;

export const icons = { icon: "/images/favicon.png", apple: "/images/apple-touch-icon.png" };

/** Schema.org business type used in the structured data. */
export const businessType = "HairSalon";
export const businessImage = "/images/crownify-studio-front.webp";

export const notFoundSeo = {
  title: "Page Not Found | Crownify Hair Wig Studio",
  description: "The page you are looking for could not be found.",
};
