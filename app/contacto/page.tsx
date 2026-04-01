import { Building2, Mail, ScanSearch, Sparkles } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const contactCards = [
  {
    icon: ScanSearch,
    title: "Auditoría gratuita de 3 horas",
    text: "La forma más precisa de detectar oportunidades reales antes de proponer soluciones.",
  },
  {
    icon: Building2,
    title: "Enfoque empresa real",
    text: "Trabajamos sobre operativa, equipo, marketing y crecimiento con visión aplicada.",
  },
  {
    icon: Sparkles,
    title: "IA con criterio",
    text: "No buscamos impresionar. Buscamos activar mejoras tangibles y sostenibles.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Empecemos por entender bien tu negocio."
        intro="Si tiene sentido hablar de IA, automatización, marketing o desarrollo, lo veremos desde tu contexto real y con visión estratégica."
        lead="La auditoría gratuita de 3 horas es el punto de entrada para detectar oportunidades, ordenar prioridades y definir siguientes pasos."
        side={
          <div className="space-y-4">
            <div className="rounded-[1.6rem] border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-flame/90">
                Email
              </p>
              <p className="mt-3 text-lg text-mist/78">
                hola@inteligenciasevilla.com
              </p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-flame/90">
                Ubicación
              </p>
              <p className="mt-3 text-lg text-mist/78">Sevilla · España</p>
            </div>
          </div>
        }
      />

      <SectionShell
        eyebrow="Entrada comercial"
        title="Cuéntanos tu punto de partida"
        description="Te responderemos con una conversación enfocada en claridad, oportunidades y siguientes pasos realistas."
        className="border-b border-white/8"
      >
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <Reveal key={card.title} delay={index * 0.06}>
                  <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                    <Icon className="h-6 w-6 text-flame" />
                    <h3 className="mt-5 font-display text-3xl leading-none text-mist">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-base leading-8 text-mist/68">
                      {card.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}

            <Reveal delay={0.18}>
              <a
                href="mailto:hola@inteligenciasevilla.com"
                className="flex items-center gap-3 rounded-[2rem] border border-white/10 bg-black/25 px-6 py-5 text-mist/80 transition hover:border-white/20 hover:text-white"
              >
                <Mail className="h-5 w-5 text-flame" />
                hola@inteligenciasevilla.com
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[2.2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,122,0,0.14),_transparent_38%),rgba(255,255,255,0.04)] p-7 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </SectionShell>
    </>
  );
}
