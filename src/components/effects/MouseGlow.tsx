"use client";

import { useEffect, useRef } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * A large, soft radial glow that follows the pointer, adding depth and a
 * premium "spotlight" feel to the dark canvas. Uses a CSS variable updated
 * inside requestAnimationFrame so it never thrashes layout.
 */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const hasFinePointer = useMediaQuery("(pointer: fine)");

  useEffect(() => {
    if (!hasFinePointer) return;
    const el = ref.current;
    if (!el) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [hasFinePointer]);

  if (!hasFinePointer) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-[5] h-[480px] w-[480px] rounded-full opacity-40 blur-[100px]"
      style={{
        background:
          "radial-gradient(circle, rgba(244,245,247,0.14) 0%, rgba(244,245,247,0.05) 45%, transparent 70%)",
      }}
    />
  );
}
