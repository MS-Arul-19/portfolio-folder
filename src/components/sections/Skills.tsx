"use client";

import { motion } from "framer-motion";

import { RevealItem, StaggerContainer } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { skillGroups } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentMap = {
  primary: {
    icon: "text-primary",
    ring: "group-hover:border-primary/40",
    glow: "bg-primary/20",
    dot: "bg-primary",
  },
  secondary: {
    icon: "text-secondary",
    ring: "group-hover:border-secondary/40",
    glow: "bg-secondary/20",
    dot: "bg-secondary",
  },
  accent: {
    icon: "text-accent",
    ring: "group-hover:border-accent/40",
    glow: "bg-accent/20",
    dot: "bg-accent",
  },
} as const;

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills & Tools"
          title={
            <>
              A versatile, <span className="text-gradient">full-stack</span>{" "}
              toolkit
            </>
          }
          description="From training deep-learning models to shipping production web apps and wiring up automations — here's what I build with."
        />

        <StaggerContainer className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const accent = accentMap[group.accent];
            const Icon = group.icon;
            return (
              <RevealItem key={group.title}>
                <div
                  className={cn(
                    "glass group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1",
                    accent.ring,
                  )}
                >
                  {/* corner glow */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                      accent.glow,
                    )}
                  />

                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className={cn("size-5", accent.icon)} />
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.li
                        key={skill}
                        whileHover={{ y: -2 }}
                        className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-muted transition-colors duration-300 hover:text-foreground"
                      >
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", accent.dot)}
                        />
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
