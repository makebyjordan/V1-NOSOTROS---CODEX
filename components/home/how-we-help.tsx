import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const storyCards = [
  {
    step: "01",
    title: "Leemos tu realidad operativa",
    text: "Revisamos estructura, procesos, dependencia manual y puntos de fricción donde hoy se pierde tiempo, claridad o margen.",
  },
  {
    step: "02",
    title: "Detectamos dónde sí aporta la IA",
    text: "Separarmos la moda de la oportunidad real para priorizar casos de uso que puedan mejorar operación, equipo y crecimiento.",
  },
  {
    step: "03",
    title: "Definimos una hoja de ruta aplicable",
    text: "Traducimos el diagnóstico en un camino claro: quick wins, decisiones estructurales y próximos pasos medibles.",
  },
];

export function HowWeHelp() {
  return (
    <SectionShell
      eyebrow="Cómo ayudamos"
      title="Un proceso pensado para empresa real, no para vender titulares."
      description="La experiencia está construida como un relato: primero entendemos, después priorizamos y solo entonces proponemos."
      className="border-b border-white/8"
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,80,0,0.16),_transparent_42%),rgba(255,255,255,0.04)] p-8 shadow-card">
              <p className="text-xs uppercase tracking-[0.35em] text-flame/90">
                Lectura estratégica
              </p>
              <h3 className="mt-5 font-display text-4xl leading-none tracking-hero text-mist sm:text-5xl">
                Antes de construir, entendemos.
              </h3>
              <p className="mt-6 text-base leading-8 text-mist/68">
                La auditoría inicial nos permite entrar en la empresa con visión
                ejecutiva y detectar qué decisiones pueden transformar de verdad
                la forma de operar.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="space-y-5">
          {storyCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06}>
              <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <span className="text-xs uppercase tracking-[0.35em] text-flame/85">
                    {card.step}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
                </div>
                <h3 className="mt-5 font-display text-3xl leading-none text-mist sm:text-4xl">
                  {card.title}
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-mist/68">
                  {card.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
