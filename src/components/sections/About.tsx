"use client";

import { motion } from "framer-motion";
import { MapPin, Zap } from "lucide-react";
import Image from "next/image";

import { Reveal, RevealItem, StaggerContainer } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about, contactInfo } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Turning ideas into{" "}
              <span className="text-gradient">intelligent products</span>
            </>
          }
          description="A quick snapshot of who I am and what drives my work."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* Narrative */}
          <div className="flex flex-col gap-6">
            {about.paragraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-muted">{para}</p>
              </Reveal>
            ))}

            {/* Highlight pills */}
            <StaggerContainer className="mt-2 flex flex-wrap gap-3">
              {about.highlights.map(({ label, icon: Icon }) => (
                <RevealItem key={label}>
                  <span className="cursor-target group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground">
                    <Icon className="size-4 text-secondary transition-colors group-hover:text-primary" />
                    {label}
                  </span>
                </RevealItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Profile / identity card */}
          <Reveal direction="left" delay={0.1}>
            <div className="glass gradient-border relative overflow-hidden rounded-2xl p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

              <div className="flex items-center gap-4">
                {/* Headshot in a gradient-ringed frame */}
                <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-br from-primary to-secondary p-[2px] shadow-glow">
                  <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                    <Image
                      src="/avatar.jpeg"
                      alt="Portrait of Arul M.S."
                      fill
                      sizes="64px"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                  <motion.span
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
                <div>
                  <p className="font-heading text-lg font-semibold text-foreground">
                    Arul M.S.
                  </p>
                  <p className="text-sm font-medium text-secondary">
                    AI Engineer & Full-Stack Developer
                  </p>
                </div>
              </div>

              <dl className="mt-8 space-y-4 text-sm">
                <Row label="Focus" value="AI · Automation · Full-Stack" />
                <Row label="Experience" value="AI Automation · Data Analytics" />
                <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <dt className="flex items-center gap-1.5 text-muted">
                    <MapPin className="size-3.5" /> Location
                  </dt>
                  <dd className="font-medium text-foreground">
                    {contactInfo.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/[0.06] px-4 py-3">
                <Zap className="size-4 shrink-0 text-accent" />
                <p className="text-sm font-medium text-[#a7f3d0]">
                  Open to opportunities & collaborations
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
