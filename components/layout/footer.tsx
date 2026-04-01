import Link from "next/link";

import { navItems } from "@/lib/site-data";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#050505] py-14 sm:py-16">
      <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-flame/90">
            InteligenciaSevilla.com
          </p>
          <h2 className="mt-5 font-display text-3xl leading-none tracking-hero text-mist sm:text-5xl">
            Estrategia, tecnología e inteligencia aplicada a empresa real.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-mist/68">
            Auditamos tu empresa 3 horas gratis y sin compromiso para detectar
            oportunidades reales de mejora en operativa, equipos, marketing y
            crecimiento.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contacto">Reservar auditoría</ButtonLink>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-white">
              Navegación
            </p>
            <ul className="mt-5 space-y-4 text-mist/70">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contacto" className="transition hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-white">
              Contacto
            </p>
            <div className="mt-5 space-y-4 text-mist/70">
              <p>hola@inteligenciasevilla.com</p>
              <p>Sevilla · España</p>
              <p>Diagnóstico estratégico + implantación</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
