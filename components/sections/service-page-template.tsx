import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";
import { ServicePageContent } from "@/lib/site-data";

type ServicePageTemplateProps = {
  content: ServicePageContent;
};

export function ServicePageTemplate({ content }: ServicePageTemplateProps) {
  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        lead={content.lead}
        side={
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-flame/90">
              Impacto esperado
            </p>
            <div className="space-y-3">
              {content.impact.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm leading-7 text-mist/78"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        }
      />

      <SectionShell
        eyebrow="Capacidades"
        title="Qué activamos dentro de esta vertical"
        description="Cada servicio está pensado para conectar visión, implantación y resultado sin dispersar esfuerzos."
        className="border-b border-white/8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {content.capabilities.map((capability, index) => (
            <Reveal key={capability} delay={index * 0.06}>
              <article className="h-full rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-card">
                <p className="text-xs uppercase tracking-[0.3em] text-flame/85">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-lg leading-8 text-mist/80">
                  {capability}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Proceso"
        title="Cómo aterrizamos la estrategia"
        description="Trabajamos por fases para reducir ruido, validar decisiones y avanzar con criterio."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {content.process.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <article className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7">
                <p className="text-sm uppercase tracking-[0.32em] text-flame/85">
                  Fase {index + 1}
                </p>
                <h3 className="mt-5 font-display text-3xl tracking-tight text-mist">
                  {step.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-mist/68">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="pt-4 sm:pt-8">
        <Reveal>
          <div className="rounded-[2.25rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,122,0,0.22),_transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/75">
                  Cierre estratégico
                </p>
                <h2 className="mt-5 max-w-3xl font-display text-4xl leading-none tracking-hero text-mist sm:text-5xl lg:text-6xl">
                  {content.closing}
                </h2>
              </div>
              <ButtonLink href="/contacto">Hablar con el equipo</ButtonLink>
            </div>
          </div>
        </Reveal>
      </SectionShell>
    </>
  );
}
