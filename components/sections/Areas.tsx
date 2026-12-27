import { areas, areasHeading } from "@/data/areas";

export function Areas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="border-y border-gold/20 bg-charcoal/70 py-10 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-jaipur-text">{areasHeading.eyebrow}</p>
        <h2 id="areas-title" className="mt-2 font-cinzel text-2xl font-bold text-gold-gradient sm:text-4xl">
          {areasHeading.title}
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-gray-400">{areasHeading.intro}</p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          {areas.map((area) => (
            <li key={area} className="rounded-full border border-gold/30 bg-obsidian px-4 py-2 text-gray-200">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
