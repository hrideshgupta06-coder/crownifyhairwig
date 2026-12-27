import { env } from "./env";
import { site } from "./site";
import type { IconName } from "./types";

interface SocialLink {
  label: string;
  icon: IconName;
  /** The env file is used first, then the default after ??. An empty default hides the icon. */
  href: string;
  /** true for profiles that belong to the business; Google reads these from the structured data. */
  isProfile: boolean;
}

/**
 * Social icons in the footer.
 * TODO: the Instagram, Facebook and YouTube defaults only open each platform's home page.
 * Replace them with the studio's own profile addresses, here or in the env file.
 */
export const socialLinks: SocialLink[] = [
  { label: "Instagram", icon: "instagram", href: env.instagram ?? "https://www.instagram.com/", isProfile: true },
  { label: "Facebook", icon: "facebook", href: env.facebook ?? "https://www.facebook.com/", isProfile: true },
  { label: "YouTube", icon: "youtube", href: env.youtube ?? "https://www.youtube.com/", isProfile: true },
  { label: "WhatsApp", icon: "whatsapp", href: `https://wa.me/${site.whatsappNumber}`, isProfile: false },
  { label: "Google Maps", icon: "pin", href: site.maps.link, isProfile: false },
];
