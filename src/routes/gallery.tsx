import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { GALLERY } from "@/lib/shop";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Crown & Co." },
      { name: "description", content: "Fades, shaves, beard work and the shop itself: a look inside Crown & Co." },
      { property: "og:title", content: "Gallery — Crown & Co." },
      { property: "og:description", content: "Fades, shaves, beard work and the shop itself: a look inside Crown & Co." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        title={<>The work, <em className="text-primary">and the room.</em></>}
        intro="Recent cuts, shaves and quiet moments from the shop floor."
      />
      <div className="mx-auto max-w-7xl columns-1 gap-4 px-6 py-16 sm:columns-2 md:px-10 lg:columns-3">
        {GALLERY.map((g) => (
          <figure key={g.src} className="group relative mb-4 break-inside-avoid overflow-hidden">
            <img src={g.src} alt={g.alt} loading="lazy" className={(g.tall ? "aspect-[3/4]" : "aspect-[4/3]") + " w-full object-cover transition-transform duration-700 group-hover:scale-105"} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-5 pt-12 pb-4 font-display text-lg italic">
              {g.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
