import { site } from "./site";
import type { IconName } from "./types";

interface SocialLink {
  label: string;
  icon: IconName;
  /** Full address, e.g. "https://www.instagram.com/yourname/". Leave it empty to hide the icon. */
  href: string;
  /** true for profiles that belong to the business; Google reads these from the structured data. */
  isProfile: boolean;
}

/** Social icons in the footer. */
export const socialLinks: SocialLink[] = [
  { label: "Instagram", icon: "instagram", href: "", isProfile: true },
  { label: "Facebook", icon: "facebook", href: "", isProfile: true },
  { label: "YouTube", icon: "youtube", href: "", isProfile: true },
  { label: "WhatsApp", icon: "whatsapp", href: `https://wa.me/${site.whatsappNumber}`, isProfile: false },
  { label: "Google Maps", icon: "pin", href: site.maps.link, isProfile: false },
];
