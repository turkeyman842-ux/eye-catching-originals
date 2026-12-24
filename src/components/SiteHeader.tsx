import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Crown } from "@/components/Crown";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SHOP } from "@/lib/shop";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/barbers", label: "Barbers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <p className="bg-ink px-4 py-1.5 text-center text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
        Portfolio demonstration · Crown &amp; Co. is a fictional business
      </p>
      <header
        className={cn(
          "border-b transition-colors duration-500",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
          <Link to="/" className="group flex items-center gap-3" aria-label="Crown & Co. home">
            <Crown className="h-5 w-auto text-primary transition-transform duration-500 group-hover:-translate-y-0.5" />
            <span className="font-display text-xl tracking-wide">Crown &amp; Co.</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative text-[0.72rem] font-medium tracking-[0.22em] text-foreground/75 uppercase transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
                activeProps={{ className: "text-primary after:w-full" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SHOP.phoneHref}
              className="hidden text-sm text-foreground/80 transition-colors hover:text-primary xl:block"
            >
              {SHOP.phone}
            </a>
            <Button asChild variant="bronze" className="hidden h-11 px-6 sm:inline-flex">
              <Link to="/book">Book now</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open menu">
                  <Menu className="size-5!" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full border-border bg-background sm:max-w-sm">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <nav aria-label="Mobile" className="mt-14 flex flex-col px-6">
                  {NAV.map((item, i) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-border py-5 font-display text-3xl transition-colors hover:text-primary"
                      activeProps={{ className: "text-primary" }}
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-muted-foreground">
                        0{i + 1}
                      </span>
                      {item.label}
                    </Link>
                  ))}
                  <Button asChild variant="bronze" size="xl" className="mt-8">
                    <Link to="/book" onClick={() => setOpen(false)}>
                      Book your chair
                    </Link>
                  </Button>
                  <a
                    href={SHOP.phoneHref}
                    className="mt-6 text-center text-sm text-muted-foreground hover:text-primary"
                  >
                    Call {SHOP.phone}
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
