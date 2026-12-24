import { createFileRoute, Link } from "@tanstack/react-router";

import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { Button } from "@/components/ui/button";
import { BARBERS, IMAGES, SERVICES, SHOP } from "@/lib/shop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crown & Co. — Premium Barbershop in Brooklyn" },
      {
        name: "description",
        content:
          "Precision cuts, skin fades and hot towel shaves in Brooklyn. Book your chair at Crown & Co. — a fictional portfolio demonstration.",
      },
      { property: "og:title", content: "Crown & Co. — Premium Barbershop in Brooklyn" },
      {
        property: "og:description",
        content: "Precision cuts, skin fades and hot towel shaves. Book your chair.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MARQUEE = ["Skin fades", "Hot towel shaves", "Beard sculpting", "Scissor work", "Straight-razor line-ups", "Scalp rituals"];

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-6 pt-40 pb-10 md:px-10">
        <HeroBackdrop />
        <div className="rise mx-auto w-full max-w-7xl">
          <p className="eyebrow">Est. {SHOP.established} — Brooklyn, New York</p>
          <h1 className="mt-6 text-[clamp(3.2rem,11vw,10rem)] leading-[0.88]">
            Wear it
            <br />
            like a <em className="text-primary">crown.</em>
          </h1>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-foreground/80 md:text-lg">
              Four chairs, one hour each, and barbers who never rush the last ten minutes. Precision
              cuts and proper shaves on Mercer Lane.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="bronze" size="xl">
                <Link to="/book">Book your chair</Link>
              </Button>
              <Button asChild variant="line" size="xl">
                <Link to="/services">See services</Link>
              </Button>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-foreground/20 pt-6 pr-14 text-sm">
            {[
              ["Open", "Tuesday – Sunday"],
              ["Every visit", "A full, unshared hour"],
              ["Find us", SHOP.street],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 text-foreground/85">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-y border-border py-5">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl italic text-foreground/70">
              {item} <span className="text-primary not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="px-6 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative pb-16 pr-10">
            <img src={IMAGES.corridor} alt="Barber stations under pendant lights" loading="lazy" width={1000} height={1500} className="aspect-[4/5] w-full object-cover" />
            <img src={IMAGES.shaveBrush} alt="Lather applied with a shaving brush" loading="lazy" width={1400} height={934} className="shadow-deep absolute right-0 bottom-0 aspect-[4/3] w-3/5 border-8 border-background object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <SectionLabel n="01">The House</SectionLabel>
            <h2 className="mt-8 text-4xl leading-tight md:text-6xl">
              A barbershop that still believes in <em className="text-primary">taking its time.</em>
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">
              Crown &amp; Co. opened in {SHOP.established} with a simple rule: one client, one chair, one
              hour. No double-booking, no conveyor belt. Just steady hands, sharp steel and a room
              built for slowing down.
            </p>
            <Button asChild variant="line" size="xl" className="mt-10">
              <Link to="/about">Our story</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel n="02">The Menu</SectionLabel>
              <h2 className="mt-8 text-4xl md:text-6xl">Services, plainly priced.</h2>
            </div>
            <Link to="/services" className="eyebrow hover:text-primary-glow">Full menu →</Link>
          </Reveal>
          <ul className="mt-14 border-t border-border">
            {SERVICES.slice(0, 5).map((s, i) => (
              <li key={s.id}>
                <Link to="/book" search={{ service: s.id }} className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border py-7 transition-colors hover:bg-card md:px-4">
                  <span className="text-xs tracking-[0.2em] text-muted-foreground">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl transition-all duration-300 group-hover:translate-x-2 group-hover:text-primary md:text-4xl">{s.name}</span>
                    <span className="mt-2 block max-w-xl text-sm text-muted-foreground">{s.description}</span>
                  </span>
                  <span className="text-right">
                    <span className="block font-display text-2xl md:text-3xl">${s.price}</span>
                    <span className="text-xs text-muted-foreground">{s.minutes} min</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel n="03">The Chairs</SectionLabel>
            <h2 className="mt-8 text-4xl md:text-6xl">Four barbers. No strangers.</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {BARBERS.map((b, i) => (
              <Reveal key={b.id} delay={i * 90} className={i % 2 === 1 ? "lg:mt-12" : ""}>
                <Link to="/barbers" className="group block">
                  <div className="overflow-hidden">
                    <img src={b.image} alt={b.name} loading="lazy" width={1000} height={1500} className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  </div>
                  <h3 className="mt-5 text-2xl">{b.name}</h3>
                  <p className="mt-1 text-xs tracking-[0.18em] text-muted-foreground uppercase">{b.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <SectionLabel n="04">The Work</SectionLabel>
              <h2 className="mt-8 text-4xl md:text-6xl">Fresh from the chair.</h2>
            </div>
            <Link to="/gallery" className="eyebrow hover:text-primary-glow">Gallery →</Link>
          </Reveal>
          <Reveal className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
            <img src={IMAGES.sideFade} alt="Mid fade with comb finish" loading="lazy" className="col-span-2 aspect-[4/3] size-full object-cover md:row-span-2 md:aspect-auto" />
            <img src={IMAGES.straightRazor} alt="Straight-razor shave" loading="lazy" className="aspect-square size-full object-cover" />
            <img src={IMAGES.chair} alt="Leather barber chair" loading="lazy" className="aspect-square size-full object-cover" />
            <img src={IMAGES.tools} alt="Clippers and shears" loading="lazy" className="aspect-square size-full object-cover" />
            <img src={IMAGES.texturedCrop} alt="Textured crop" loading="lazy" className="aspect-square size-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border px-6 py-28 text-center md:px-10 md:py-40">
        <Reveal className="mx-auto max-w-5xl">
          <p className="eyebrow">Your hour is waiting</p>
          <h2 className="mt-8 text-[clamp(3rem,11vw,9rem)] leading-[0.9]">
            Take <span className="text-outline italic">the chair.</span>
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button asChild variant="bronze" size="xl">
              <Link to="/book">Request an appointment</Link>
            </Button>
            <Button asChild variant="line" size="xl">
              <a href={SHOP.phoneHref}>Call {SHOP.phone}</a>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
