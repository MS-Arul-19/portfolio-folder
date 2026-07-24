"use client";

import { ArrowRight, Check } from "lucide-react";

import { RevealItem, StaggerContainer } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentMap = {
  primary: {
    icon: "text-primary",
    ring: "group-hover:border-primary/40",
    glow: "bg-primary/20",
  },
  secondary: {
    icon: "text-secondary",
    ring: "group-hover:border-secondary/40",
    glow: "bg-secondary/20",
  },
  accent: {
    icon: "text-accent",
    ring: "group-hover:border-accent/40",
    glow: "bg-accent/20",
  },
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

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const accent = accentMap[service.accent];
            const Icon = service.icon;
            return (
              <RevealItem key={service.title}>
                <article
                  className={cn(
                    "glass glass-hover group relative h-full overflow-hidden rounded-2xl border p-5 transition-colors duration-500",
                    accent.ring,
                  )}
                >
                  {/* Corner glow on hover */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    )}
                  />

                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] transition-transform duration-500 group-hover:scale-110">
                      <Icon className={cn("size-5", accent.icon)} />
                    </span>
                    <h3 className="font-heading text-base font-semibold leading-snug text-foreground">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1.5 text-xs font-medium text-muted"
                      >
                        <Check className={cn("size-3 shrink-0", accent.icon)} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-primary"
                  >
                    Discuss a project
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </article>
              </RevealItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
