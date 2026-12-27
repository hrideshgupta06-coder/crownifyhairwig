import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { team, teamHeading } from "@/data/team";
import { TeamPhoto } from "./TeamPhoto";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="royal-bg section-space border-y border-gold/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="team-title" {...teamHeading} />
        <SwipeRow label={teamHeading.title} className="md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="gold-card flex flex-col rounded-3xl bg-charcoal/90 p-3 md:p-4">
              <TeamPhoto image={member.image} />
              <div className="flex flex-1 flex-col px-2 pb-1 pt-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-jaipur-text">{member.role}</p>
                <h2 className="mt-1 font-cinzel text-xl font-bold text-gold-light">{member.name}</h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-gray-400">{member.bio}</p>
                <a
                  href={member.phone.href}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient py-3 text-xs font-bold uppercase tracking-wider text-obsidian"
                >
                  <Icon name="phone" className="h-4 w-4" strokeWidth={2.2} />
                  {member.phone.label}
                </a>
              </div>
            </article>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
