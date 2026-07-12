"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      setVisible(scrollTop > 250);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            position: "fixed",
            bottom: "28px",
            right: "28px",
            zIndex: 9000,
            width: "54px",
            height: "54px",
            borderRadius: "50%",
            background: "rgba(0, 8, 24, 0.85)",
            border: "none",
            outline: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            boxShadow:
              "0 0 20px rgba(0,178,255,0.35), 0 0 48px rgba(0,178,255,0.14), inset 0 0 12px rgba(0,178,255,0.07)",
            cursor: "pointer",
          }}
        >
          {/* progress ring */}
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            style={{
              position: "absolute",
              inset: 0,
              transform: "rotate(-90deg)",
            }}
          >
            <defs>
              <linearGradient id="btt-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00b2ff" />
                <stop offset="100%" stopColor="#00e5ff" />
              </linearGradient>
            </defs>
            {/* track */}
            <circle
              cx="27"
              cy="27"
              r={RADIUS}
              fill="none"
              stroke="rgba(0,178,255,0.18)"
              strokeWidth="2.5"
            />
            {/* fill */}
            <circle
              cx="27"
              cy="27"
              r={RADIUS}
              fill="none"
              stroke="url(#btt-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.12s linear" }}
            />
          </svg>

          {/* bouncing arrow */}
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ position: "relative", zIndex: 1 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <polyline points="18 15 12 9 6 15" />
          </motion.svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
