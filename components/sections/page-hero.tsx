import { ReactNode } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  lead: string;
  side?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  intro,
  lead,
  side,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/8 py-16 sm:py-24 lg:min-h-[78vh] lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] text-flame/90">
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[0.94] tracking-hero text-mist sm:text-6xl lg:text-8xl">
              {title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-mist/72">
              {intro}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-mist/58">
              {lead}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contacto">Solicitar auditoría</ButtonLink>
              <ButtonLink href="/" variant="secondary">
                Volver a Home
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-card backdrop-blur">
            {side}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
