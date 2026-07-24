"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkle } from "lucide-react";

import { RevealItem, StaggerContainer } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentGradient = {
  primary: "from-primary/30 via-primary/5 to-transparent",
  secondary: "from-secondary/30 via-secondary/5 to-transparent",
  accent: "from-accent/30 via-accent/5 to-transparent",
} as const;

const accentText = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
} as const;

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Things I've <span className="text-gradient">designed & built</span>
            </>
          }
          description="A selection of AI, security and web projects — built to solve real problems, end to end."
        />

        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <RevealItem key={project.title}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="glass gradient-border group relative flex h-full flex-col overflow-hidden rounded-2xl"
    >
      {/* Image placeholder / visual — kept slim for compact cards */}
      <div className="relative flex h-32 items-center justify-center overflow-hidden">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            accentGradient[project.accent],
          )}
        />
        {/* subtle grid texture */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <motion.div
          className="relative grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
          whileHover={{ rotate: 6, scale: 1.05 }}
        >
          <Icon className={cn("size-6", accentText[project.accent])} />
        </motion.div>
        <span className="absolute left-3 top-3">
          <Badge variant={project.accent}>{project.category}</Badge>
        </span>
        {project.featured && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-white/10 bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground backdrop-blur">
            <Sparkle className="size-3 text-accent" /> Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-1.5 text-xs text-muted"
            >
              <span
                className={cn(
                  "h-1 w-1 rounded-full",
                  project.accent === "primary" && "bg-primary",
                  project.accent === "secondary" && "bg-secondary",
                  project.accent === "accent" && "bg-accent",
                )}
              />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex gap-2.5 pt-4">
          {project.github && (
            <Button asChild variant="secondary" size="sm">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="size-4" />
                Code
              </a>
            </Button>
          )}
          {project.demo && (
            <Button asChild size="sm">
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                Live Demo
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
