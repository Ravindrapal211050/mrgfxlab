"use client";

import { motion } from "framer-motion";
import { Search, Target, Palette, Code2, TrendingUp, Rocket, ArrowRight } from "lucide-react";

const ROW1 = [
  {
    n: "01", icon: Search, color: "#00b2ff", title: "Research",
    desc: "Deep-dive into your market, audience, and competition to uncover strategic opportunities and growth vectors.",
  },
  {
    n: "02", icon: Target, color: "#aa22ff", title: "Strategy",
    desc: "A custom roadmap that aligns your business goals to digital execution — channels, messaging, and milestones.",
  },
  {
    n: "03", icon: Palette, color: "#ff1177", title: "Design",
    desc: "Premium visual systems built for your brand — UI/UX, motion design, and creative assets that make an impact.",
  },
];

const ROW2 = [
  {
    n: "04", icon: Code2, color: "#00dd77", title: "Development",
    desc: "Clean, scalable code and battle-tested infrastructure — fast, optimised, and engineered to grow with you.",
  },
  {
    n: "05", icon: TrendingUp, color: "#ff8800", title: "Marketing",
    desc: "Multi-channel campaigns, SEO, and content strategies that place your brand in front of the right audience.",
  },
  {
    n: "06", icon: Rocket, color: "#00ffcc", title: "Launch & Scale",
    desc: "Full deployment, performance tracking, and ongoing optimisation to compound your results month over month.",
  },
];

function StepCard({ step, showArrow, index }: { step: typeof ROW1[0]; showArrow: boolean; index: number }) {
  const Icon = step.icon;
  return (
    <div className="flex items-stretch gap-3 flex-1 min-w-0">
      <motion.div
        className="process-step-card flex-1"
        style={{ borderColor: `${step.color}22` }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        whileHover={{ y: -3, borderColor: `${step.color}45`, boxShadow: `0 12px 40px rgba(0,0,0,0.4), 0 0 24px ${step.color}14` }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[18px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(90deg, transparent, ${step.color}88, transparent)` }}
        />

        {/* Step number + icon row */}
        <div className="flex items-center justify-between mb-4">
          <div
            className="w-11 h-11 rounded-[13px] flex items-center justify-center flex-shrink-0"
            style={{ background: `${step.color}14`, boxShadow: `0 0 18px ${step.color}22` }}
          >
            <Icon size={20} style={{ color: step.color }} />
          </div>
          <span
            className="text-[11px] font-black tracking-[0.16em] tabular-nums"
            style={{ color: `${step.color}88` }}
          >
            {step.n}
          </span>
        </div>

        <h3 className="text-white font-bold text-[15px] mb-2 leading-snug">{step.title}</h3>
        <p className="text-slate-400 text-[13px] leading-[1.7]">{step.desc}</p>

        {/* Bottom glow */}
        <div
          className="absolute bottom-0 left-4 right-4 h-px opacity-0 transition-opacity duration-300"
          style={{ background: `linear-gradient(90deg, transparent, ${step.color}55, transparent)` }}
        />
      </motion.div>

      {/* Arrow connector — desktop only */}
      {showArrow && (
        <div className="hidden lg:flex items-center flex-shrink-0 self-center">
          <ArrowRight size={16} className="text-slate-700" />
        </div>
      )}
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,100,255,0.04), transparent 70%)" }}
      />

      {/* Heading */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">How We Work</span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Our{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            6-Step Process
          </span>
        </h2>
        <p className="mt-4 text-slate-400 text-[15px] max-w-lg mx-auto leading-relaxed">
          A proven end-to-end workflow — from raw idea to market-ready product, built for speed,
          quality, and measurable results.
        </p>
      </motion.div>

      {/* Pipeline rows */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-5">

        {/* Row 1 — steps 1–3 */}
        <div className="flex flex-col lg:flex-row gap-5">
          {ROW1.map((step, i) => (
            <StepCard key={step.n} step={step} showArrow={i < ROW1.length - 1} index={i} />
          ))}
        </div>

        {/* Row connector — desktop */}
        <div className="hidden lg:flex items-center justify-center gap-2 py-1">
          <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(0,178,255,0.18))" }} />
          <div
            className="px-4 py-1 rounded-full border text-[10px] font-bold tracking-[0.2em] uppercase"
            style={{ borderColor: "rgba(0,178,255,0.2)", color: "rgba(0,178,255,0.45)", background: "rgba(0,100,255,0.05)" }}
          >
            Iteration Loop
          </div>
          <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(0,178,255,0.18), transparent)" }} />
        </div>

        {/* Row 2 — steps 4–6 */}
        <div className="flex flex-col lg:flex-row gap-5">
          {ROW2.map((step, i) => (
            <StepCard key={step.n} step={step} showArrow={i < ROW2.length - 1} index={i + 3} />
          ))}
        </div>

      </div>
    </section>
  );
}
