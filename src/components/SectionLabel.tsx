import type { ReactNode } from "react";

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-4">
      <span className="font-display text-base tracking-normal normal-case italic">N° {n}</span>
      <span className="h-px w-10 bg-primary/60" />
      {children}
    </p>
  );
}
