"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Volume2, VolumeX } from "lucide-react";

import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ScrambleText } from "@/components/common/ScrambleText";
import { TypingEffect } from "@/components/common/TypingEffect";
import { Button } from "@/components/ui/button";
import { contactInfo, hero, stats } from "@/lib/data";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  // Set once the visitor explicitly presses mute — then we never re-enable
  // audio behind their back.
  const userMutedRef = useRef(false);

  // Audio-always playback — this video NEVER plays silently. 1s after load
  // we start it with sound. If the browser blocks unmuted autoplay (default
  // for first-time visitors — a browser policy no site can bypass), the
  // video waits on its first frame and starts WITH AUDIO at the visitor's
  // first interaction anywhere on the page (click / tap / key / scroll).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playWithAudio = () => {
      if (userMutedRef.current || !videoRef.current) return;
      videoRef.current.muted = false;
      videoRef.current
        .play()
        .then(() => setMuted(false))
        .catch(() => {});
      removeUnlockListeners();
    };
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];
    const addUnlockListeners = () =>
      events.forEach((e) =>
        window.addEventListener(e, playWithAudio, { once: true, passive: true }),
      );
    const removeUnlockListeners = () =>
      events.forEach((e) => window.removeEventListener(e, playWithAudio));

    const timer = setTimeout(async () => {
      try {
        video.muted = false;
        await video.play();
        setMuted(false); // Unmuted autoplay allowed — playing with sound.
      } catch {
        // Unmuted autoplay blocked (all mobile browsers do this): still
        // guarantee the launch autoplay by starting muted, then flip the
        // audio on at the visitor's first touch/scroll/click.
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
        addUnlockListeners();
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      removeUnlockListeners();
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    userMutedRef.current = video.muted;
    setMuted(video.muted);
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-28 pt-24 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ─────────────── Left: video ─────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full sm:max-w-md lg:max-w-none"
        >
          {/* Ambient glow behind the frame */}
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-primary/25 via-transparent to-secondary/25 blur-3xl" />

          {/* Slow-floating framed video */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass gradient-border relative overflow-hidden rounded-3xl"
          >
            {/* Plays once on launch, always with audio — never muted. */}
            <video
              ref={videoRef}
              src="/hero-video.mp4"
              playsInline
              preload="auto"
              aria-label="Introduction video of Arul M.S."
              className="aspect-[4/3] w-full object-cover"
            />
            {/* Blend the video's edge into the page background */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />

            {/* Audio toggle */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="absolute bottom-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-background/60 text-foreground backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-secondary hover:text-secondary"
            >
              {muted ? (
                <VolumeX className="size-4" />
              ) : (
                <Volume2 className="size-4" />
              )}
            </button>
          </motion.div>
        </motion.div>

        {/* ─────────────── Right: intro ─────────────── */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for opportunities & collaborations
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-3 font-mono text-sm text-secondary"
          >
            {hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <ScrambleText text={hero.name} className="text-gradient-primary" />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 flex min-h-[2.5rem] items-center font-heading text-2xl font-semibold text-foreground sm:text-3xl"
          >
            <TypingEffect phrases={hero.roles} className="text-gradient" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <MagneticButton>
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="secondary" size="lg">
                <a href={contactInfo.resumeUrl} download>
                  <Download className="size-4" />
                  Download Resume
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="ghost" size="lg">
                <a href="#contact">
                  <Mail className="size-4" />
                  Contact Me
                </a>
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 grid w-full max-w-xs grid-cols-2 gap-x-8 gap-y-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center lg:items-start"
              >
                <dt className="order-2 mt-1 text-xs text-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 font-mono text-2xl font-bold text-foreground">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-secondary"
          />
        </span>
      </motion.a>
    </section>
  );
}
