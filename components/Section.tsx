import { ReactNode } from "react";

export function Section({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-6 py-14 md:px-16 md:py-16 lg:px-24">
      {children}
    </section>
  );
}

export function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="section-number text-sm">{number}.</span>
      <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}
