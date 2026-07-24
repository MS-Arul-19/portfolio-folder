"use client";

import { Briefcase, MapPin } from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I've <span className="text-gradient">made an impact</span>
            </>
          }
          description="Hands-on internship experience across AI automation and data analytics."
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Vertical rail */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="flex flex-col gap-6 md:gap-10">
            {experiences.map((exp, i) => {
              const alignLeft = i % 2 === 0;
              return (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Node */}
                  <span className="absolute left-4 top-1.5 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="relative flex h-4 w-4">
                      {exp.current && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                      )}
                      <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-background bg-gradient-to-br from-primary to-secondary" />
                    </span>
                  </span>

                  {/* Card — alternates sides on desktop */}
                  <Reveal
                    direction={alignLeft ? "right" : "left"}
                    className={
                      alignLeft
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2"
                    }
                  >
                    <article className="glass gradient-border rounded-xl p-4 text-left">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          alignLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <Badge variant={exp.current ? "accent" : "secondary"}>
                          {exp.period}
                        </Badge>
                        {exp.current && (
                          <Badge variant="primary">Current</Badge>
                        )}
                      </div>

                      <h3 className="mt-2.5 flex items-center gap-2 font-heading text-base font-semibold text-foreground">
                        <Briefcase className="size-3.5 shrink-0 text-secondary md:hidden" />
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-secondary">
                        {exp.company}
                      </p>
                      {exp.location && (
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                          <MapPin className="size-3" />
                          {exp.location}
                        </p>
                      )}

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {exp.summary}
                      </p>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
