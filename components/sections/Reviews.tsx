import { reviews } from "@/data/home";
import { site } from "@/data/site";

const linkClass = "inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:w-auto";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-jaipur-text">{reviews.eyebrow}</p>
        <h1
          id="reviews-title"
          className="mb-6 mt-2 font-cinzel text-2xl font-bold text-gold-gradient sm:text-4xl lg:text-5xl"
        >
          {reviews.title}
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">{reviews.text}</p>
        <div className="mt-6 rounded-3xl border border-gold/35 bg-charcoal p-6 shadow-2xl sm:p-10 md:mt-8">
          <p aria-hidden="true" className="mb-3 text-2xl tracking-widest text-gold">
            {reviews.stars}
          </p>
          <p className="font-playfair text-lg italic text-gray-100 sm:text-xl">{reviews.prompt}</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={site.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} bg-gold-gradient font-bold text-obsidian transition-transform hover:scale-105`}
            >
              {reviews.writeLabel}
            </a>
            <a
              href={site.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} border border-gold/50 bg-obsidian font-semibold text-gold-light transition-colors hover:bg-gold/10`}
            >
              {reviews.viewLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
