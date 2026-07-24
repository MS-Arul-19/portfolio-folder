"use client";

import dynamic from "next/dynamic";

/**
 * Client-side wrapper that lazy-loads decorative effects after hydration.
 * `ssr: false` requires a client component in the App Router, which is why
 * these imports live here instead of in `page.tsx`.
 */
const CustomCursor = dynamic(
  () => import("@/components/effects/CustomCursor").then((m) => m.CustomCursor),
  { ssr: false },
);
const MouseGlow = dynamic(
  () => import("@/components/effects/MouseGlow").then((m) => m.MouseGlow),
  { ssr: false },
);

export function ClientEffects() {
  return (
    <>
      <MouseGlow />
      <CustomCursor />
    </>
  );
}
