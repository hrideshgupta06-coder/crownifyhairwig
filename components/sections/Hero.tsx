import { BookingLink } from "@/components/booking/BookingLink";
import { Icon } from "@/components/ui/Icon";
import { RichText } from "@/components/ui/RichText";
import { booking } from "@/data/booking";
import { hero } from "@/data/home";
import { processSteps } from "@/data/process";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { whatsappLink } from "@/lib/messages";

function JharokhaArch() {
  return (
    <svg
      className="pointer-events-none absolute left-1/2 top-0 w-[900px] max-w-none -translate-x-1/2 opacity-15"
      viewBox="0 0 900 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 210 C120 210, 170 140, 240 140 C300 140, 330 80, 390 80 C425 80, 440 20, 450 20 C460 20, 475 80, 510 80 C570 80, 600 140, 660 140 C730 140, 780 210, 880 210"
        stroke="url(#jharokha-gradient)"
        strokeWidth="2.5"
      />
      <path
        d="M60 210 C150 210, 195 155, 255 155 C310 155, 340 100, 395 100 C425 100, 440 45, 450 45 C460 45, 475 100, 505 100 C560 100, 590 155, 645 155 C705 155, 750 210, 840 210"
        stroke="url(#jharokha-gradient)"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <defs>
        <linearGradient id="jharokha-gradient" x1="20" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.1" />
          <stop offset="50%" stopColor="var(--color-gold-light)" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="royal-bg relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16"
    >
      <JharokhaArch />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-jaipur/50 bg-charcoal px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-jaipur-bright" />
              {hero.badge}
            </p>
            <h1
              id="hero-title"
              className="font-cinzel text-3xl font-extrabold leading-[1.15] tracking-tight text-gold-gradient sm:text-5xl lg:text-[54px] lg:leading-[1.15]"
            >
              {hero.title}
              <br />
              <span className="font-playfair text-2xl font-semibold italic sm:text-4xl lg:text-[42px]">
                {hero.subtitle}
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base lg:mx-0">
              <RichText text={hero.text} />
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              {hero.features.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-charcoal px-3.5 py-2 text-xs text-gray-200"
                >
                  <span aria-hidden="true" className="text-gold">
                    {ui.tick}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href={site.phone.href}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-7 py-4 text-sm font-bold text-obsidian shadow-xl shadow-gold/20 transition-transform hover:scale-105 sm:w-auto sm:text-base"
              >
                <Icon name="phone" className="h-5 w-5" strokeWidth={2.2} />
                {hero.callLabel}
              </a>
              <a
                href={whatsappLink(booking.messages.whatsappGeneral)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/50 bg-charcoal px-7 py-4 text-sm font-semibold text-gold-light transition-all hover:bg-gold/10 sm:w-auto sm:text-base"
              >
                <Icon name="whatsapp" className="h-5 w-5 text-whatsapp" />
                {hero.whatsappLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-gold/40 bg-charcoal/90 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="mb-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-jaipur-text">
                  {hero.bookingCard.eyebrow}
                </p>
                <h2 className="mt-1 font-cinzel text-xl font-bold text-gold-light sm:text-2xl">{hero.bookingCard.title}</h2>
              </div>
              <ol className="space-y-3">
                {processSteps.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-center gap-4 rounded-xl border border-gold/30 bg-obsidian px-4 py-3 text-sm text-gray-200"
                  >
                    <span aria-hidden="true" className="font-cinzel text-lg font-extrabold text-gold">
                      {step.number}
                    </span>
                    {step.title}
                  </li>
                ))}
              </ol>
              <BookingLink className="mt-5 block w-full rounded-xl bg-gold-gradient py-3.5 text-center text-sm font-bold text-obsidian shadow-lg shadow-gold/20 transition-transform hover:scale-[1.01]">
                {hero.bookingCard.button}
              </BookingLink>
              <ul className="mt-5 grid grid-cols-3 gap-2 border-t border-gold/20 pt-4 text-center text-[11px] text-gray-300">
                {hero.trust.map((item) => (
                  <li key={item.label} className="flex flex-col items-center gap-1">
                    <span aria-hidden="true">{item.icon}</span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
