"use client";

/**
 * Decorative blurred gradient orbs floating behind the content. Purely
 * aesthetic (aria-hidden, non-interactive) and CSS-animated so they cost
 * almost nothing at runtime.
 */
export function FloatingElements() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[8] overflow-hidden"
    >
      <div className="absolute -left-24 top-[12%] h-72 w-72 animate-float-slow rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute right-[-6rem] top-[38%] h-80 w-80 animate-float rounded-full bg-secondary/15 blur-[130px]" />
      <div className="absolute bottom-[8%] left-[30%] h-64 w-64 animate-float-slow rounded-full bg-accent/15 blur-[120px]" />
      {/* Faint dotted grid for texture */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
        }}
      />
    </div>
  );
}
