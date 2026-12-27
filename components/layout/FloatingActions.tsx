import { GmailLink } from "@/components/ui/GmailLink";
import { Icon } from "@/components/ui/Icon";
import { booking } from "@/data/booking";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { whatsappLink } from "@/lib/messages";

const buttonClass =
  "flex items-center justify-center rounded-full p-3.5 shadow-2xl transition-transform hover:scale-110";

export function FloatingActions() {
  return (
    <aside aria-label={ui.quickContact} className="floating-actions fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      <GmailLink label={ui.emailAction} className={`${buttonClass} bg-white text-gmail hover:bg-gray-100`}>
        <Icon name="mail" className="h-6 w-6" strokeWidth={2.2} />
      </GmailLink>
      <a href={site.phone.href} aria-label={ui.callAction} className={`${buttonClass} bg-gold-gradient text-obsidian`}>
        <Icon name="phone" className="h-6 w-6" strokeWidth={2.2} />
      </a>
      <a
        href={whatsappLink(booking.messages.whatsappGeneral)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.whatsappAction}
        className={`${buttonClass} bg-whatsapp text-obsidian`}
      >
        <Icon name="whatsapp" className="h-6 w-6" />
      </a>
    </aside>
  );
}
