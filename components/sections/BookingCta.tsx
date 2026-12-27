import { BookingLink } from "@/components/booking/BookingLink";
import { bookingCta } from "@/data/home";

export function BookingCta() {
  return (
    <section aria-labelledby="cta-title" className="royal-bg border-t border-gold/20 px-4 py-12 text-center md:py-16">
      <h2 id="cta-title" className="font-cinzel text-2xl font-bold text-gold-gradient sm:text-4xl">
        {bookingCta.title}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">{bookingCta.text}</p>
      <BookingLink className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-4 text-sm font-bold text-obsidian shadow-xl shadow-gold/20 transition-transform hover:scale-105">
        {bookingCta.button}
      </BookingLink>
    </section>
  );
}
