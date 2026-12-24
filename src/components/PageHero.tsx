import type { ReactNode } from "react";

export function PageHero({
  label,
  title,
  intro,
}: {
  label: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <header className="border-b border-border px-6 pt-44 pb-16 md:px-10 md:pt-52 md:pb-20">
      <div className="rise mx-auto max-w-7xl">
        <p className="eyebrow">{label}</p>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,8vw,7rem)] leading-[0.95]">{title}</h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {intro}
        </p>
      </div>
    </header>
  );
}
