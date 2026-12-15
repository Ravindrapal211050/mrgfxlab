"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { HERO_PHASES, SEO } from "@/app/lib/siteContent";
import { useTheme } from "@/app/lib/theme";
import { scrollTo } from "@/app/lib/scrollTo";
import { useRange } from "@/app/lib/useRange";

const ToonScene = dynamic(() => import("../three/ToonScene"), { ssr: false });

function useIsMobile() {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia("(max-width: 767px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

/* Each phase fades in, holds, then fades out as the hero scrolls. */
const RANGES: [number[], number[]][] = [
  [[0, 0.24, 0.32], [1, 1, 0]],
  [[0.28, 0.36, 0.6, 0.68], [0, 1, 1, 0]],
  [[0.64, 0.72, 1], [0, 1, 1]],
];

function Phase({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const phase = HERO_PHASES[index];
  const [input, output] = RANGES[index];
  const opacity = useRange(progress, input, output);
  const y = useTransform(opacity, [0, 1], [50, 0]);
  const rotate = useTransform(opacity, [0, 1], [-3, 0]);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));
  const Heading = index === 0 ? "p" : "h2";

  return (
    <motion.div style={{ opacity, y, rotate, pointerEvents }} className="absolute inset-x-0 bottom-0 md:bottom-auto md:top-[calc(50%+2.5rem)] md:-translate-y-1/2">
      {/* Page H1 for search engines; visually the slogan below is the headline. */}
      {index === 0 && <h1 className="sr-only">{SEO.h1}</h1>}
      <Heading className="heading-xl">
        <span className="block">{phase.title[0]}</span>
        <span className="block text-gradient pb-2">{phase.title[1]}</span>
      </Heading>
      <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-muted">{phase.body}</p>
      {(index === 0 || index === 2) && (
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <button type="button" className="btn-primary" onClick={() => scrollTo("#contact")}>
            {index === 0 ? "Start a project" : "Book a free strategy call"}
            <ArrowRight size={16} />
          </button>
          <a
            href="#services"
            className="btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#services");
            }}
          >
            See what we do
          </a>
        </div>
      )}
    </motion.div>
  );
}

function Progress({ progress }: { progress: MotionValue<number> }) {
  const scaleY = useTransform(progress, (v) => v);
  return (
    <div className="absolute right-5 md:right-10 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-4" aria-hidden="true">
      <div className="flex flex-col gap-10 font-mono text-[11px] text-faint">
        {HERO_PHASES.map((p) => (
          <span key={p.tag}>{p.tag.split(" / ")[0]}</span>
        ))}
      </div>
      <div className="relative h-40 w-1.5 overflow-hidden rounded-full border border-line-strong">
        <motion.div style={{ scaleY }} className="absolute inset-0 origin-top bg-gradient-to-b from-cyan via-primary to-lime" />
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const reduced = useReducedMotion() ?? false;
  const theme = useTheme();
  const mobile = useIsMobile();
  const inView = useInView(ref);
  const [ready, setReady] = useState(false);
  const cueOpacity = useRange(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative h-[260vh] md:h-[320vh]" aria-label="Introduction">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Placeholder blob shows instantly; the WebGL scene fades in over it. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-start md:items-center justify-center md:justify-end pt-28 md:pt-0 md:pr-[12vw] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
        >
          <div className="float h-56 w-56 md:h-80 md:w-80 rounded-[40%] border-2 border-ink bg-gradient-to-br from-primary via-pink to-cyan opacity-60 blur-[2px]" />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <ToonScene
            progress={scrollYProgress}
            theme={theme}
            mobile={mobile}
            active={inView}
            reduced={reduced}
            onReady={() => setReady(true)}
          />
        </div>

        {/* Legibility veil behind the text */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: mobile
              ? "linear-gradient(to top, var(--bg) 22%, color-mix(in srgb, var(--bg) 70%, transparent) 48%, transparent 70%)"
              : "linear-gradient(90deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 60%, transparent) 36%, transparent 58%)",
          }}
        />

        <div className="container-x relative h-full">
          <div className="relative h-full max-w-xl pb-16 md:pb-0">
            {HERO_PHASES.map((_, i) => (
              <Phase key={i} index={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>

        <Progress progress={scrollYProgress} />

        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 font-mono text-xs text-faint"
          aria-hidden="true"
        >
          <MousePointer2 size={14} className="animate-bounce" /> scroll to launch the robot
        </motion.div>
      </div>
    </section>
  );
}
