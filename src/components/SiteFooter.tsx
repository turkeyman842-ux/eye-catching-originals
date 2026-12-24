import { Link } from "@tanstack/react-router";

import { Crown } from "@/components/Crown";
import { OPENING_HOURS, SHOP, hoursLabel } from "@/lib/shop";

const LINKS = [
  { to: "/services", label: "Services & pricing" },
  { to: "/barbers", label: "The barbers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/book", label: "Book a chair" },
] as const;

const HOURS_SUMMARY = [
  { label: "Tue – Fri", index: 2 },
  { label: "Saturday", index: 6 },
  { label: "Sunday", index: 0 },
  { label: "Monday", index: 1 },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink px-6 pt-20 pb-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <Crown className="h-6 w-auto text-primary" />
              <span className="font-display text-3xl">Crown &amp; Co.</span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Precision cuts, proper shaves and an hour that belongs to you. Brooklyn, since{" "}
              {SHOP.established}.
            </p>
            <ul className="mt-8 flex gap-6">
              {SHOP.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[0.7rem] font-medium tracking-[0.22em] text-foreground/80 uppercase transition-colors hover:text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow font-sans">Visit</h2>
            <address className="mt-6 space-y-3 text-sm leading-relaxed not-italic">
              <a
                href={SHOP.mapsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="block transition-colors hover:text-primary"
              >
                {SHOP.street}
                <br />
                {SHOP.city}
              </a>
              <a href={SHOP.phoneHref} className="block transition-colors hover:text-primary">
                {SHOP.phone}
              </a>
              <a
                href={`mailto:${SHOP.email}`}
                className="block break-all transition-colors hover:text-primary"
              >
                {SHOP.email}
              </a>
            </address>
          </div>

          <div>
            <h2 className="eyebrow font-sans">Hours</h2>
            <dl className="mt-6 space-y-3 text-sm">
              {HOURS_SUMMARY.map((row) => {
                const entry = OPENING_HOURS[row.index];
                return (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd>{entry ? hoursLabel(entry) : "Closed"}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div>
            <h2 className="eyebrow font-sans">Explore</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="text-outline mt-20 font-display text-[clamp(3.5rem,17vw,15rem)] leading-none whitespace-nowrap select-none"
        >
          Crown &amp; Co.
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>
            Crown &amp; Co. is a fictional barbershop created as a portfolio demonstration. Names,
            prices and contact details are not real.
          </p>
          <p>Photography via Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
