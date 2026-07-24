"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentMap = {
  primary: { icon: "text-primary", glow: "bg-primary/20" },
  secondary: { icon: "text-secondary", glow: "bg-secondary/20" },
  accent: { icon: "text-accent", glow: "bg-accent/20" },
} as const;

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Services"
          title={
            <>
              What I can <span className="text-gradient">build for you</span>
            </>
          }
          description="From intelligent automation to full-stack products — services that turn ideas into working software."
        />

        <div className="mt-14 flex flex-col gap-8">
          {services.map((service, i) => {
            const accent = accentMap[service.accent];
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <article className="glass glass-hover group relative overflow-hidden rounded-2xl">
                  {/* Corner glow on hover */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-12 -top-12 z-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    )}
                  />

                  <div className="grid md:grid-cols-[0.85fr_1.15fr]">
                    {/* Left: illustration */}
                    <div className="relative min-h-[220px] overflow-hidden md:min-h-[260px]">
                      <Image
                        src={service.image}
                        alt={`${service.title} illustration`}
                        fill
                        sizes="(min-width: 768px) 38vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Blend the image edge into the card */}
                      <div className="absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent md:bg-gradient-to-r" />
                    </div>

                    {/* Right: brief explanation */}
                    <div className="flex flex-col justify-center p-6 md:p-8">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#3B82F6]/25 bg-white/[0.04]">
                          <Icon className={cn("size-5", accent.icon)} />
                        </span>
                        <h3 className="font-heading text-lg font-semibold leading-snug text-foreground sm:text-xl">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-1.5 text-xs font-medium text-muted"
                          >
                            <Check className={cn("size-3.5 shrink-0", accent.icon)} />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <a
                        href="#contact"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[#60A5FA]"
                      >
                        Discuss a project
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
