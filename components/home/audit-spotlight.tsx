import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

export function AuditSpotlight() {
  return (
    <SectionShell
      eyebrow="Auditoría 3h"
      title="Una sesión gratuita para ver con claridad qué puede cambiar."
      description="Es una entrada estratégica, no una llamada comercial vacía. Entramos en tu negocio, analizamos contexto y devolvemos una visión con criterio."
      className="border-b border-white/8"
    >
      <Reveal>
        <div className="grid gap-8 rounded-[2.25rem] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,_rgba(255,77,0,0.25),_transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-card sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/75">
              Qué incluye
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                "Lectura de operativa y procesos actuales.",
                "Detección de oportunidades de IA y automatización.",
                "Recomendaciones iniciales priorizadas por impacto.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/12 bg-black/30 p-5 text-sm leading-7 text-mist/76"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[1.8rem] border border-white/10 bg-black/30 p-7">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-flame/90">
                Resultado esperado
              </p>
              <h3 className="mt-5 font-display text-4xl leading-none tracking-hero text-mist">
                Saldrás con una visión real, no con promesas genéricas.
              </h3>
              <p className="mt-5 text-base leading-8 text-mist/68">
                Entenderás dónde empezar, qué priorizar y cómo conectar IA,
                operativa, marketing y crecimiento sin improvisar.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/contacto">Reservar auditoría gratuita</ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
