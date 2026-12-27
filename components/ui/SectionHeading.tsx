import type { SectionHeadingData } from "@/data/types";

interface Props extends SectionHeadingData {
  id: string;
  /** "h1" for the main title of a page, "h2" for a section within one. */
  as: "h1" | "h2";
  className?: string;
}

export function SectionHeading({ id, as: Heading, eyebrow, title, intro, className = "mb-8 md:mb-12" }: Props) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-jaipur-text">{eyebrow}</p>
      <Heading
        id={id}
        className="mt-2 font-cinzel text-2xl font-bold text-gold-gradient sm:text-4xl lg:text-5xl"
      >
        {title}
      </Heading>
      {intro && <p className="mt-3 text-sm text-gray-400 sm:text-base">{intro}</p>}
    </div>
  );
}
