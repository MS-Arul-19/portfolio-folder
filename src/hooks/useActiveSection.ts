"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in the viewport so the navbar can
 * highlight the active link. Uses IntersectionObserver for performance
 * (no scroll listeners firing on every frame).
 *
 * @param sectionIds  Ordered list of section element ids (without the `#`).
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Choose the entry closest to the top that is sufficiently visible.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Trigger when a section occupies the vertical middle band of the viewport.
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
