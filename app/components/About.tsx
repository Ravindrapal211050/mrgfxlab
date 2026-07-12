"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { STATS, EXPERTISE_PILLS } from "@/app/lib/serviceData";
import { scrollTo } from "@/app/lib/scrollTo";

/* lazy-load the WebGL orb (no SSR) */
const DigitalOrb = dynamic(() => import("./DigitalOrb"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="about-cube-loader" />
    </div>
  ),
});

/* animated counter */
function useCounter(target: number, active: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    setVal(0);
    const step  = target / (duration / 16);
    let current = 0;
    const id = setInterval(() => {
      current += step;
      if (current >= target) { setVal(target); clearInterval(id); }
      else setVal(Math.floor(current));
    }, 16);
    return () => clearInterval(id);
  }, [target, active, duration]);
  return val;
}

const STAT_COLORS = ["#00b2ff", "#00dd77", "#ff1177", "#ff8800"];

function StatCard({
  label, value, suffix, active, color,
}: { label: string; value: number; suffix: string; active: boolean; color: string }) {
  const n = useCounter(value, active);
  return (
    <motion.div
      className="about-stat-card"
      whileHover={{ scale: 1.03, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ borderColor: `${color}22` }}
    >
      <span className="about-stat-num">
        {n}<span className="about-stat-sfx" style={{ color }}>{suffix}</span>
      </span>
      <span className="about-stat-lbl">{label}</span>
    </motion.div>
  );
}

export default function About() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 overflow-hidden py-28 md:py-36"
    >
      {/* ambient bg glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 55% at 18% 60%, rgba(0,100,255,0.06), transparent 68%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 45% at 82% 35%, rgba(170,34,255,0.05), transparent 65%)" }}
      />

      {/* ── Section label + heading ── */}
      <motion.div
        className="relative text-center mb-16 px-4"
        initial={{ opacity: 0, y: -24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">About MrGFXLab</span>

        <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.07] tracking-tight">
          Building Intelligent<br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
            Digital Experiences.
          </span>
        </h2>

        <p className="mt-4 text-slate-400 text-[15px] max-w-xl mx-auto leading-relaxed">
          We combine creativity, technology, AI automation, branding, and marketing to create
          high-performance digital solutions for modern brands.
        </p>
      </motion.div>

      {/* ── Split layout ── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ════ LEFT — 3-D Orb ════ */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-orb-wrap">
            {/* neon border glow */}
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{
                boxShadow: "0 0 80px rgba(0,178,255,0.14), inset 0 0 60px rgba(0,178,255,0.04)",
                border: "1px solid rgba(0,178,255,0.12)",
              }}
            />
            <DigitalOrb />
          </div>
        </motion.div>

        {/* ════ RIGHT — Content ════ */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {/* Who We Are */}
          <div>
            <div className="about-label-pill mb-4">Who We Are</div>
            <p className="text-slate-300 text-[15px] leading-relaxed">
              MrGFXLab is a premium digital agency built for modern brands. We engineer
              high-performance digital ecosystems — from blazing-fast web applications to cinematic
              visual content, intelligent AI automation, and precision-targeted ad campaigns.
              Everything we build is designed to{" "}
              <span className="text-blue-400 font-semibold">grow your brand faster</span>.
            </p>
          </div>

          {/* holographic divider */}
          <div
            className="h-px w-full opacity-30"
            style={{ background: "linear-gradient(90deg, #00b2ff, #aa22ff, transparent)" }}
          />

          {/* Animated stat cards */}
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s, i) => (
              <StatCard
                key={s.label}
                label={s.label}
                value={s.value}
                suffix={s.suffix}
                active={inView}
                color={STAT_COLORS[i % STAT_COLORS.length]}
              />
            ))}
          </div>

          {/* Expertise pills */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-3">
              Our Expertise
            </p>
            <div className="flex flex-wrap gap-2">
              {EXPERTISE_PILLS.map((p, i) => (
                <span
                  key={p}
                  className="about-expertise"
                  style={{ borderColor: `${STAT_COLORS[i % STAT_COLORS.length]}2a` }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4 pt-1">
            <button
              className="about-cta-primary"
              style={{
                background: "linear-gradient(135deg, #0052cc, #0099e6)",
                boxShadow: "0 0 22px rgba(0,178,255,0.44), 0 0 44px rgba(0,178,255,0.18)",
              }}
              onClick={() => scrollTo("#contact")}
            >
              Start Your Project
            </button>
            {/* <button className="about-cta-ghost">View Our Work →</button> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
