import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, title, className = "portfolio-section", children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className={className} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {children}
    </section>
  );
}
