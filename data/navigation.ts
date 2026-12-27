import { products } from "./products";
import { services } from "./services";
import type { NavItem, NavLink } from "./types";

const productLinks: NavLink[] = products.map(({ name, slug }) => ({ label: name, href: `/products/#${slug}` }));
const serviceLinks: NavLink[] = services.map(({ name, slug }) => ({ label: name, href: `/services/#${slug}` }));

/** Header menu. The phone menu shows the same pages. */
export const headerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/", children: serviceLinks },
  { label: "Products", href: "/products/", children: productLinks },
  { label: "Process", href: "/process/" },
];

interface FooterColumn {
  title: string;
  links: NavLink[];
  /** Hide on phones when the same pages are already in the phone menu. */
  hideOnPhones?: boolean;
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Meet Our Experts", href: "/team/" },
      { label: "Before & After Gallery", href: "/gallery/" },
      { label: "Our Studio", href: "/studio/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "Reviews", href: "/reviews/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  { title: "Products", links: productLinks, hideOnPhones: true },
  { title: "Services", links: serviceLinks, hideOnPhones: true },
];

/** Links in the bottom row of the footer. */
export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms and Conditions", href: "/terms-and-conditions/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Disclaimer", href: "/disclaimer/" },
];

/** Old one-page links such as /#services are sent to the new pages. */
export const oldSectionLinks: Record<string, string> = {
  "#about": "/about/",
  "#team": "/team/",
  "#services": "/services/",
  "#products": "/products/",
  "#process": "/process/",
  "#gallery": "/gallery/",
  "#studio": "/studio/",
  "#faqs": "/faqs/",
  "#reviews": "/reviews/",
  "#contact": "/contact/",
};
