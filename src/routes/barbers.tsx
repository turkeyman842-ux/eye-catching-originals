import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { BARBERS } from "@/lib/shop";

export const Route = createFileRoute("/barbers")({
  head: () => ({
    meta: [
      { title: "The Barbers — Crown & Co." },
      { name: "description", content: "Meet the four barbers behind the chairs at Crown & Co. and book with the one who suits you." },
      { property: "og:title", content: "The Barbers — Crown & Co." },
      { property: "og:description", content: "Meet the four barbers behind the chairs at Crown & Co. and book with the one who suits you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BarbersPage,
});

function BarbersPage() {
  return (
    <>
      <PageHero
        label="The barbers"
        title={<>Steady hands, <em className="text-primary">strong opinions.</em></>}
        intro="Four barbers, each with their own chair and their own specialities. Choose yours when you book."
      />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {BARBERS.map((b, i) => (
          <Reveal key={b.id} className="grid items-center gap-10 border-b border-border py-16 md:grid-cols-2 md:gap-20">
            <img src={b.image} alt={b.name} loading="lazy" width={1000} height={1500} className={"aspect-[4/5] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0 " + (i % 2 === 1 ? "md:order-2" : "")} />
            <div>
              <p className="eyebrow">{b.role} · {b.years} years</p>
              <h2 className="mt-5 text-5xl md:text-6xl">{b.name}</h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{b.bio}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {b.specialties.map((s) => (
                  <li key={s} className="border border-border px-3 py-1.5 text-xs tracking-wide">{s}</li>
                ))}
              </ul>
              <Button asChild variant="bronze" size="xl" className="mt-9">
                <Link to="/book" search={{ barber: b.id }}>Book with {b.firstName}</Link>
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
