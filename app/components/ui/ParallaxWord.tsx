"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { useRange } from "@/app/lib/useRange";

/** Giant outlined word that slides sideways as the section scrolls past. */
export default function ParallaxWord({ word, center }: { word: string; center?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useRange(scrollYProgress, [0, 1], [120, -120]);
  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={{ x }}
      className={`text-outline pointer-events-none absolute -top-14 md:-top-24 select-none whitespace-nowrap font-display text-[5rem] md:text-[9rem] font-extrabold leading-none opacity-[0.12] ${
        center ? "left-1/2 -translate-x-1/2" : "-left-4"
      }`}
    >
      {word}
    </motion.span>
  );
}
