import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { OPENING_HOURS, SHOP, hoursLabel } from "@/lib/shop";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Hours — Crown & Co." },
      { name: "description", content: "Find Crown & Co. on Mercer Lane, Brooklyn. Address, phone, email and opening hours." },
      { property: "og:title", content: "Contact & Hours — Crown & Co." },
      { property: "og:description", content: "Find Crown & Co. on Mercer Lane, Brooklyn. Address, phone, email and opening hours." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const week = [...OPENING_HOURS.slice(1), ...OPENING_HOURS.slice(0, 1)];
  return (
    <>
      <PageHero
        label="Contact"
        title={<>Come <em className="text-primary">find us.</em></>}
        intro="Walk in, call ahead or request a time online. These details are fictional and for demonstration only."
      />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:px-10 lg:grid-cols-2">
        <address className="space-y-10 not-italic">
          <div>
            <p className="eyebrow">Address</p>
            <a href={SHOP.mapsHref} target="_blank" rel="noreferrer noopener" className="mt-4 block font-display text-4xl leading-tight transition-colors hover:text-primary">
              {SHOP.street}
              <br />
              {SHOP.city}
            </a>
          </div>
          <div>
            <p className="eyebrow">Phone</p>
            <a href={SHOP.phoneHref} className="mt-4 block font-display text-4xl transition-colors hover:text-primary">{SHOP.phone}</a>
          </div>
          <div>
            <p className="eyebrow">Email</p>
            <a href={"mailto:" + SHOP.email} className="mt-4 block text-lg break-all transition-colors hover:text-primary">{SHOP.email}</a>
          </div>
          <ul className="flex gap-6">
            {SHOP.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener" className="eyebrow hover:text-primary-glow">{s.label}</a>
              </li>
            ))}
          </ul>
        </address>
        <div className="border border-border bg-card p-8 md:p-12">
          <h2 className="text-4xl">Opening hours</h2>
          <dl className="mt-8">
            {week.map((d) => (
              <div key={d.day} className="flex justify-between border-b border-border py-4 text-sm last:border-b-0">
                <dt>{d.day}</dt>
                <dd className={d.close <= d.open ? "text-muted-foreground" : "text-primary"}>{hoursLabel(d)}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="bronze" size="xl" className="mt-8 w-full">
            <Link to="/book">Request an appointment</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
