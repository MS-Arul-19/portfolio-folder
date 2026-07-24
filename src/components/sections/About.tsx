"use client";

import Image from "next/image";

import { Reveal, RevealItem, StaggerContainer } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about } from "@/lib/data";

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

          {/* Portrait — fills the space the profile card used to occupy */}
          <Reveal direction="left" delay={0.1} className="self-center">
            <div className="glass gradient-border relative mx-auto w-full max-w-xs overflow-hidden rounded-2xl sm:max-w-sm">
              <div className="pointer-events-none absolute -right-10 -top-10 z-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
              <Image
                src="/avatar.jpeg"
                alt="Portrait of Arul M.S."
                width={1123}
                height={1400}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 24rem, 90vw"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
