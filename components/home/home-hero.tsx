import { ChevronDown } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,80,0,0.35),_transparent_42%),radial-gradient(circle_at_80%_25%,_rgba(255,136,0,0.18),_transparent_30%),linear-gradient(180deg,_rgba(255,255,255,0.02),_rgba(255,255,255,0))]" />
      <Container className="relative grid min-h-[calc(100vh-80px)] gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-24">
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.35em] text-flame/90">
            Consultora especializada en inteligencia artificial
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[0.92] tracking-hero text-mist sm:text-6xl md:text-7xl lg:text-[7.2rem]">
            La inteligencia aplicada no se improvisa.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-mist/72 sm:text-xl">
            Auditamos tu empresa 3 horas gratis y sin compromiso para descubrir
            dónde la IA y las nuevas tendencias pueden mejorar tu operativa,
            optimizar recursos humanos y acelerar tu crecimiento.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contacto">Solicitar auditoría</ButtonLink>
            <ButtonLink href="/consultoria" variant="secondary">
              Ver cómo trabajamos
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-card backdrop-blur-xl sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,122,0,0.25),_transparent_48%)]" />
            <div className="relative">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-flame/85">
                    Operativa
                  </p>
                  <p className="mt-3 text-sm leading-7 text-mist/72">
                    Detectamos fricciones, cuellos de botella y puntos donde la
                    automatización sí tiene sentido.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-flame/85">
                    Equipos
                  </p>
                  <p className="mt-3 text-sm leading-7 text-mist/72">
                    Identificamos cómo liberar tiempo de tareas repetitivas y
                    elevar el foco del equipo.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5 sm:col-span-2">
                  <p className="text-xs uppercase tracking-[0.28em] text-flame/85">
                    Crecimiento
                  </p>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-mist/72">
                    Trazamos un mapa realista entre tecnología, marketing y
                    decisión estratégica para convertir innovación en ventaja.
                  </p>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-white/55">
                <ChevronDown className="h-4 w-4" />
                Scroll para entrar en la visión
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
