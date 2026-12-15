"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { scrollTo } from "@/app/lib/scrollTo";

/** Back-to-top button with a scroll-progress ring. */
export default function BackToTop() {
  const { scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);

  useEffect(() => scrollYProgress.on("change", (v) => setShow(v > 0.12)), [scrollYProgress]);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => scrollTo("#home")}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 grid h-13 w-13 place-items-center rounded-full border-2 border-ink bg-surface backdrop-blur-xl text-text shadow-[var(--glow)]"
        >
          <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="26" cy="26" r="23" fill="none" stroke="var(--border)" strokeWidth="2" />
            <motion.circle cx="26" cy="26" r="23" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
