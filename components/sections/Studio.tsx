import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { studioHeading, studioPhotos } from "@/data/gallery";

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section-space bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" id="studio-title" {...studioHeading} />
        <SwipeRow label={studioHeading.title} className="md:grid-cols-2 md:gap-6">
          {studioPhotos.map((photo) => (
            <figure key={photo.image.src} className="gold-card overflow-hidden rounded-3xl bg-charcoal">
              <Photo image={photo.image} className="h-auto w-full" />
              <figcaption className="px-5 py-3 text-xs text-gray-400">{photo.caption}</figcaption>
            </figure>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
