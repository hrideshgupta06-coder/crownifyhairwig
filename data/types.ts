/**
 * Text fields marked "rich" accept a little markup:
 *   **gold bold**   __white bold__   [link text](/path-or-url)
 */
export type RichString = string;

export type IconName =
  | "pin" | "clock" | "phone" | "mail" | "whatsapp" | "chevron" | "menu" | "close"
  | "bolt" | "lines" | "clip" | "shield" | "check" | "star"
  | "instagram" | "facebook" | "youtube";

export interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface SectionHeadingData {
  eyebrow: string;
  title: string;
  intro?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: ImageData;
  phone: { label: string; href: string };
}

export interface Service {
  /** Used in links, e.g. /services/#hair-bonding. Keep it unique and unchanged. */
  slug: string;
  name: string;
  description: string;
  icon: IconName;
}

export type ProductCategory = "systems" | "patches" | "wigs";

export interface Product {
  /** Used in links, e.g. /products/#classic-side-part-wig. Keep it unique and unchanged. */
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: ImageData;
}

export interface BeforeAfter {
  name: string;
  role: string;
  caption: string;
  before: ImageData;
  after: ImageData;
  /** Which part of the photo stays visible when it is cropped. */
  position: "center" | "top";
  sliderLabel: string;
}

export interface PageSeo {
  title: string;
  description: string;
  /** Path with leading and trailing slash, e.g. "/privacy-policy/". */
  path: string;
  /** Short page name for the breadcrumb. */
  label: string;
}

export type LegalBlock = RichString | { list: RichString[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  seo: PageSeo;
  title: string;
  intro: RichString;
  sections: LegalSection[];
}

export type OptionalConsentId = "analytics" | "maps";
export type ConsentCategoryId = "necessary" | OptionalConsentId;
export type ConsentChoices = Partial<Record<OptionalConsentId, boolean>>;

export interface ConsentCategory {
  id: ConsentCategoryId;
  name: string;
  description: string;
  required: boolean;
}
