import { Photo } from "@/components/ui/Photo";
import { RichText } from "@/components/ui/RichText";
import { about } from "@/data/home";
import { site } from "@/data/site";
import { ui } from "@/data/ui";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-charcoal p-5 text-center shadow-2xl md:p-8">
              <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-jaipur/10 blur-3xl" />
              <Photo
                image={site.logo}
                className="relative mx-auto mb-4 w-full max-w-[180px] rounded-2xl border border-gold/30 md:max-w-[320px]"
              />
              <p className="font-cinzel text-xl font-bold text-gold-light">{about.card.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-gray-400">{about.card.text}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-jaipur-text">{about.eyebrow}</p>
            <h1
              id="about-title"
              className="mt-2 font-cinzel text-3xl font-bold leading-tight text-gold-gradient sm:text-4xl"
            >
              {about.title}
            </h1>
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`text-sm leading-relaxed sm:text-base ${index === 0 ? "mt-4 text-gray-300" : "mt-3 text-gray-400"}`}
              >
                <RichText text={paragraph} />
              </p>
            ))}
            <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-gray-200 sm:grid-cols-2">
              {about.points.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-gold">
                    {ui.bullet}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.phone.href}
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-bold text-obsidian transition-transform hover:scale-105"
              >
                {about.callLabel}
              </a>
              <a
                href={site.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-charcoal px-6 py-3.5 text-sm font-semibold text-gold-light transition-colors hover:bg-gold/10"
              >
                {about.directionsLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
