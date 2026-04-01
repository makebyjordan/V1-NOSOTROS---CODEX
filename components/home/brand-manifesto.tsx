import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

export function BrandManifesto() {
  return (
    <SectionShell
      eyebrow="Manifiesto"
      title="No vendemos humo. Detectamos dónde actuar con criterio."
      description="La transformación no empieza por una herramienta. Empieza por entender la empresa, leer su contexto y localizar qué movimientos generan mejora real."
      className="border-b border-white/8"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-card">
            <p className="text-xl leading-9 text-mist/78 sm:text-2xl">
              Analizamos cada negocio antes de proponer. Solo así podemos
              detectar oportunidades reales de aplicación de inteligencia
              artificial, nuevas tendencias y mejoras estructurales en procesos,
              equipos, marketing y crecimiento.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4">
            {[
              "Mirada estratégica antes que solución prefabricada.",
              "IA integrada al negocio, no aislada en un experimento.",
              "Decisiones priorizadas por impacto, viabilidad y madurez.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.7rem] border border-white/10 bg-black/30 p-6 text-base leading-8 text-mist/72"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
