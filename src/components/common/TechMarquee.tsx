"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const TECH = [
  "Python", "TensorFlow", "LangChain", "React", "Next.js", "TypeScript",
  "Node.js", "FastAPI", "n8n", "AWS", "Docker", "MongoDB", "Keras",
  "Scikit-learn", "Tailwind CSS", "GSAP", "Three.js", "Zapier",
];

/**
 * Infinite horizontal marquee of technologies, driven by a GSAP timeline.
 * The track is duplicated and translated -50% on loop for a seamless join.
 * Pauses on hover; static for reduced-motion users.
 */
export function TechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    const pause = () => tween.pause();
    const play = () => tween.play();
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", play);

    return () => {
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", play);
      tween.kill();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="mask-fade-x relative overflow-hidden border-y border-white/[0.05] bg-white/[0.015] py-5"
    >
      <div ref={trackRef} className="flex w-max items-center gap-10">
        {/* Track rendered twice for the seamless -50% loop */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10 pr-10">
            {TECH.map((tech) => (
              <span
                key={`${copy}-${tech}`}
                className="flex items-center gap-2.5 whitespace-nowrap font-mono text-sm text-muted/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary" />
                {tech}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
