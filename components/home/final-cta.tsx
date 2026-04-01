import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

export function FinalCta() {
  return (
    <SectionShell className="pt-16 sm:pt-24">
      <Reveal>
        <div className="rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(255,122,0,0.22),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(255,77,0,0.18),_transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-card sm:p-10 lg:p-14">
          <p className="text-xs uppercase tracking-[0.35em] text-white/72">
            Siguiente paso
          </p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl leading-none tracking-hero text-mist sm:text-5xl lg:text-7xl">
            Si quieres entender qué papel debe jugar la IA en tu empresa,
            empecemos por mirar bien.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-mist/68 sm:text-lg">
            Te ayudamos a separar el ruido de la oportunidad para construir una
            ventaja real, elegante y sostenible.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contacto">Contactar ahora</ButtonLink>
            <ButtonLink href="/ia" variant="secondary">
              Explorar IA aplicada
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
