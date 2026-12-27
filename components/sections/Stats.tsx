import { stats, statsLabel } from "@/data/home";
import { StatCounter } from "./StatCounter";

export function Stats() {
  return (
    <section aria-label={statsLabel} className="border-y border-gold/25 bg-charcoal py-10">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <li key={stat.label} className="rounded-2xl border border-gold/20 bg-obsidian/70 p-4">
            <p className="font-cinzel text-3xl font-extrabold text-gold-gradient sm:text-4xl">
              <StatCounter value={stat.value} />
              {stat.suffix}
            </p>
            <p className="mt-1.5 text-xs font-medium text-gray-300 sm:text-sm">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
