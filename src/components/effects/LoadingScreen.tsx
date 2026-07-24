"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Full-screen animated loading overlay shown on first paint. It fills a
 * progress bar, then unmounts — revealing the site with a smooth curtain.
 * Locks body scroll while visible and disappears quickly on fast connections.
 */
export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Animate a faux progress bar toward 100%, easing near the end.
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        const step = p < 70 ? 8 + p * 0.15 : 4;
        return Math.min(p + step, 100);
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const timeout = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "";
    }, 350);
    return () => clearTimeout(timeout);
  }, [progress]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Monogram mark with a rotating gradient ring */}
          <div className="relative mb-10 h-24 w-24">
            <motion.span
              className="absolute inset-0 rounded-2xl bg-[conic-gradient(from_0deg,#7C3AED,#06B6D4,#10B981,#7C3AED)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              style={{ filter: "blur(2px)" }}
            />
            <span className="absolute inset-[3px] flex items-center justify-center rounded-2xl bg-background">
              <span className="font-heading text-3xl font-bold text-gradient">
                A
              </span>
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-muted"
          >
            Loading experience
          </motion.p>

          {/* Progress bar */}
          <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <p className="mt-3 font-mono text-xs tabular-nums text-muted/70">
            {Math.round(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
