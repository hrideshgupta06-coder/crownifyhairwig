import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { beforeAfter, cases, galleryHeading, showcase, sliderNote } from "@/data/gallery";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

const figureClass = "overflow-hidden rounded-3xl border border-gold/35 bg-obsidian";
const figureImageClass = "h-auto w-full object-cover md:h-full";

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="section-space border-y border-gold/20 bg-charcoal/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="gallery-title" {...galleryHeading} />
        <div className="mx-auto mb-4 grid max-w-3xl grid-cols-2 gap-3 md:gap-8">
          {beforeAfter.map((item) => (
            <div key={item.name}>
              <BeforeAfterSlider item={item} />
              <div className="mt-4 text-center">
                <h2 className="font-cinzel text-sm font-bold text-gold-light sm:text-xl">{item.name}</h2>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                  <span className="font-semibold uppercase tracking-wider text-jaipur-text">{item.role}</span> •{" "}
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mb-8 text-center text-[11px] text-gray-500 md:mb-14">{sliderNote}</p>

        <h2 className="mb-4 text-center font-cinzel text-lg font-bold text-gold-light sm:text-left sm:text-2xl md:mb-6">
          {showcase.title}
        </h2>
        <div className="mx-auto mb-4 max-w-4xl">
          <SwipeRow label={showcase.title} className="items-start md:grid-cols-12 md:items-stretch md:gap-6">
            <figure className={`${figureClass} md:col-span-8`}>
              <Photo image={showcase.wide} className={figureImageClass} />
            </figure>
            <figure className={`${figureClass} md:col-span-4`}>
              <Photo image={showcase.narrow} className={figureImageClass} />
            </figure>
          </SwipeRow>
        </div>
        <p className="mb-6 text-center text-[11px] text-gray-500 md:mb-10">{showcase.note}</p>

        <SwipeRow label={galleryHeading.title} className="swipe-row-sm md:grid-cols-3 md:gap-6">
          {cases.map((item) => (
            <article key={item.title} className="gold-card rounded-3xl bg-obsidian p-6">
              <p className="inline-block rounded-full bg-jaipur/20 px-3 py-1 text-[11px] font-semibold text-jaipur-text">
                {item.tag}
              </p>
              <h3 className="mt-3 font-cinzel text-lg font-bold text-gold-light">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400">{item.description}</p>
            </article>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
