import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SERVICE_CATEGORIES, SERVICES } from "@/lib/shop";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing — Crown & Co." },
      { name: "description", content: "Cuts, fades, hot towel shaves and beard work at Crown & Co., with clear prices and timings." },
      { property: "og:title", content: "Services & Pricing — Crown & Co." },
      { property: "og:description", content: "Cuts, fades, hot towel shaves and beard work at Crown & Co., with clear prices and timings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services & pricing"
        title={<>The menu, <em className="text-primary">plainly priced.</em></>}
        intro="Every service includes a consultation, a hot-towel finish and a drink from the bar. Pick one to request a time."
      />
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        {SERVICE_CATEGORIES.map((category) => (
          <Reveal key={category} className="grid gap-8 border-b border-border py-14 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <h2 className="text-3xl italic text-primary">{category}</h2>
            <ul>
              {SERVICES.filter((s) => s.category === category).map((s) => (
                <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 border-t border-border py-7 first:border-t-0 first:pt-0">
                  <div>
                    <h3 className="text-2xl md:text-3xl">{s.name}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                    <Link to="/book" search={{ service: s.id }} className="eyebrow mt-4 inline-block hover:text-primary-glow">
                      Book {s.name} →
                    </Link>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl">${s.price}</p>
                    <p className="text-xs text-muted-foreground">{s.minutes} min</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </>
  );
}
