"use client";

import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface TypingEffectProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

/**
 * Cycles through `phrases`, typing and deleting each one character-by-character
 * with a blinking caret. For reduced-motion users it simply shows the first
 * phrase statically.
 */
export function TypingEffect({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 1600,
  className,
}: TypingEffectProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const current = phrases[phraseIndex % phrases.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === current) {
      // Full phrase typed → pause, then start deleting.
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && text === "") {
      // Fully deleted → advance to the next phrase.
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    } else {
      // Type or delete one character.
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          );
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration, reducedMotion]);

  if (reducedMotion) {
    return <span className={className}>{phrases[0]}</span>;
  }

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[3px] -translate-y-[2px] animate-blink bg-secondary align-middle" />
    </span>
  );
}
