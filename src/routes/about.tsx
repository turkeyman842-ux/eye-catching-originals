import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { IMAGES, SHOP } from "@/lib/shop";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Crown & Co." },
      { name: "description", content: "The story behind Crown & Co., a fictional Brooklyn barbershop built on one client, one chair, one hour." },
      { property: "og:title", content: "About — Crown & Co." },
      { property: "og:description", content: "The story behind Crown & Co., a fictional Brooklyn barbershop built on one client, one chair, one hour." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  ["One hour, yours", "We never double-book a chair. The time you reserve is the time you get."],
  ["Craft over speed", "Every cut starts with a conversation and ends with a hot towel."],
  ["A room worth sitting in", "Leather, brick, good coffee and music at a volume you can talk over."],
];

function AboutPage() {
  return (
    <>
      <PageHero
        label="About the house"
        title={<>Built on <em className="text-primary">one rule.</em></>}
        intro="One client, one chair, one hour. Everything else at Crown & Co. follows from that."
      />
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:px-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <img src={IMAGES.chair} alt="Tufted leather barber chair" loading="lazy" width={1400} height={934} className="aspect-[4/3] w-full object-cover" />
        </Reveal>
        <Reveal delay={120} className="space-y-6 leading-relaxed text-muted-foreground">
          <h2 className="text-4xl text-foreground md:text-5xl">Since {SHOP.established}, on Mercer Lane.</h2>
          <p>Tomás Reyes opened Crown &amp; Co. with two second-hand chairs and a belief that a haircut should feel like the best hour of your week, not an errand.</p>
          <p>Today there are four chairs and four barbers, and the rule has not changed. We keep the books short so the work stays sharp.</p>
          <p className="text-sm">Crown &amp; Co. is a fictional business, created as a portfolio demonstration.</p>
        </Reveal>
      </div>
      <div className="mx-auto grid max-w-7xl gap-px border-y border-border bg-border md:grid-cols-3">
        {VALUES.map(([title, text], i) => (
          <Reveal key={title} delay={i * 90} className="bg-background px-6 py-14 md:px-10">
            <p className="font-display text-lg italic text-primary">N° 0{i + 1}</p>
            <h3 className="mt-4 text-3xl">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
      <div className="py-24 text-center">
        <Button asChild variant="bronze" size="xl">
          <Link to="/book">Book your chair</Link>
        </Button>
      </div>
    </>
  );
}
