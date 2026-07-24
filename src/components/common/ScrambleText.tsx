"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";

import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>[]{}#@$%&*!?/\\";

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}

/**
 * GSAP-driven text scramble: on hover the string decodes through random
 * glyphs back to the original — a signature "futuristic" micro-interaction.
 * Screen readers always get the real text (glyph churn is aria-hidden).
 */
export function ScrambleText({ text, className, as: Tag = "span" }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const scramble = useCallback(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    tweenRef.current?.kill();

    const proxy = { progress: 0 };
    tweenRef.current = gsap.to(proxy, {
      progress: 1,
      duration: 0.9,
      ease: "power2.out",
      onUpdate: () => {
        // Characters left of the "decode front" are final; the rest churn.
        const decoded = Math.floor(proxy.progress * text.length);
        let output = "";
        for (let i = 0; i < text.length; i++) {
          if (text[i] === " " || text[i] === ".") {
            output += text[i];
          } else if (i < decoded) {
            output += text[i];
          } else {
            output += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        el.textContent = output;
      },
      onComplete: () => {
        el.textContent = text;
      },
    });
  }, [text, reducedMotion]);

  return (
    <Tag
      className={cn("inline-block", className)}
      onMouseEnter={scramble}
      onFocus={scramble}
    >
      {/* Visible, churning copy */}
      <span ref={ref as React.RefObject<HTMLSpanElement>} aria-hidden="true">
        {text}
      </span>
      {/* Stable copy for assistive tech */}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
