import { Icon } from "@/components/ui/Icon";
import { footer } from "@/data/home";
import { socialLinks } from "@/data/social";

/** Shows only the profiles that have an address in data/social.ts. */
export function SocialLinks() {
  const links = socialLinks.filter((link) => link.href);
  if (links.length === 0) return null;
  return (
    <div className="mt-5">
      <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">{footer.socialTitle}</h2>
      <ul className="mt-2 flex flex-wrap gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-obsidian text-gold-light transition-colors hover:bg-gold hover:text-obsidian"
            >
              <Icon name={link.icon} className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
