import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const benefits = [
  {
    title: "Operativa más fluida",
    text: "Reducimos fricción, repetición manual y dependencia de procesos poco escalables.",
  },
  {
    title: "Recursos humanos mejor enfocados",
    text: "Liberamos tiempo del equipo para que pueda concentrarse en tareas de más valor.",
  },
  {
    title: "Marketing más inteligente",
    text: "Conectamos narrativa, captación y automatización para crecer con consistencia.",
  },
  {
    title: "Decisión ejecutiva más clara",
    text: "Traducimos complejidad tecnológica en prioridades accionables para dirección.",
  },
];

export function BusinessBenefits() {
  return (
    <SectionShell
      eyebrow="Beneficios"
      title="Impacto tangible en operativa, equipo y crecimiento."
      description="La innovación tiene sentido cuando hace a la empresa más clara, más rápida y mejor preparada para competir."
      className="border-b border-white/8"
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {benefits.map((benefit, index) => (
          <Reveal key={benefit.title} delay={index * 0.06}>
            <article className="h-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-7">
              <h3 className="font-display text-3xl leading-none text-mist">
                {benefit.title}
              </h3>
              <p className="mt-5 text-base leading-8 text-mist/68">
                {benefit.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
