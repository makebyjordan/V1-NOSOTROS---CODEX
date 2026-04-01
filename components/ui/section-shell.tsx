import { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-hidden py-20 sm:py-24 lg:py-32", className)}
    >
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-3xl">
            {eyebrow ? (
              <p className="mb-4 text-xs uppercase tracking-[0.35em] text-flame/90">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="font-display text-4xl leading-none tracking-hero text-mist sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-6 max-w-2xl text-base leading-8 text-mist/68 sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        )}
        <div className={contentClassName}>{children}</div>
      </Container>
    </section>
  );
}
