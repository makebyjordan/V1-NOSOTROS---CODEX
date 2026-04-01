import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";
import { pillars } from "@/lib/site-data";

export function PillarsPreview() {
  return (
    <SectionShell
      eyebrow="4 pilares"
      title="Una estructura clara para activar negocio, tecnología y crecimiento."
      description="Cada área tiene su propia profundidad, pero todas forman parte de una misma lectura estratégica."
      className="border-b border-white/8"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.name} delay={index * 0.06}>
            <Link
              href={pillar.href}
              className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-flame/85">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-none text-mist sm:text-4xl">
                    {pillar.name}
                  </h3>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/50 transition group-hover:text-white" />
              </div>
              <p className="mt-5 max-w-xl text-base leading-8 text-mist/68">
                {pillar.summary}
              </p>
              <div className="mt-6 space-y-3">
                {pillar.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-2xl border border-white/8 bg-black/25 px-4 py-3 text-sm leading-7 text-mist/72"
                  >
                    {bullet}
                  </div>
                ))}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
