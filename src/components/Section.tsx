import type { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  id: string;
  title: string;
  eyebrow?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

function Section({
  id,
  title,
  eyebrow,
  intro,
  children,
  className = "",
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`px-6 py-10 md:px-8 ${className}`}
    >
      <Container>
        <header className="mb-5 flex flex-col gap-2">
          {eyebrow && (
            <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
              {eyebrow}
            </span>
          )}
          <h2 id={titleId}>{title}</h2>
          {intro && <p className="max-w-2xl text-text-muted">{intro}</p>}
        </header>

        {children}
      </Container>
    </section>
  );
}

export default Section;
