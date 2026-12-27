import { ui } from "@/data/ui";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-[60] rounded-xl bg-gold-light px-5 py-3 font-bold text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5 focus:py-3"
    >
      {ui.skipLink}
    </a>
  );
}
