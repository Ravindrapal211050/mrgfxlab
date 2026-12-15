"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, Search, Map, Code2, Rocket, TrendingUp, type LucideIcon } from "lucide-react";
import { PROCESS } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const ICONS: Record<string, LucideIcon> = { search: Search, map: Map, code: Code2, rocket: Rocket, trending: TrendingUp };

/** Timeline whose track fills as you scroll, with a rocket riding the tip. */
export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const top = useTransform(fill, (v) => `${v * 100}%`);
  const rocketOpacity = useTransform(fill, [0.02, 0.06], [0, 1]);

  return (
    <section id="process" className="section bg-bg-2/60">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          ghost="PROCESS"
          title={
            <>
              From idea to impact in <span className="marker" style={{ "--marker": "var(--pink)" } as React.CSSProperties}>five moves.</span>
            </>
          }
          intro="A proven rhythm that keeps you in control: clear milestones, shared dashboards and no surprises."
        />

        <ol ref={ref} className="relative mx-auto max-w-5xl">
          <div aria-hidden="true" className="absolute left-7 md:left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 rounded-full border-2 border-ink bg-surface" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute left-7 md:left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-cyan via-primary to-lime"
          />
          <motion.div aria-hidden="true" style={{ top, opacity: rocketOpacity }} className="absolute left-7 md:left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-sun text-[#14112b] shadow-[3px_3px_0_0_var(--ink)]">
              <Rocket size={20} className="rotate-[135deg]" />
            </span>
          </motion.div>

          {PROCESS.map((step, i) => {
            const right = i % 2 === 1;
            const Icon = ICONS[step.icon];
            return (
              <li key={step.title} className="relative grid md:grid-cols-2 gap-6 md:gap-8 pb-16 last:pb-0 pl-20 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-7 md:left-1/2 top-0 -translate-x-1/2 grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink text-[#14112b] shadow-[3px_3px_0_0_var(--ink)] rotate-[-6deg]"
                  style={{ background: step.color }}
                >
                  <Icon size={24} strokeWidth={2.2} />
                </span>

                <Reveal className={right ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"}>
                  <span className="font-mono text-sm text-faint">Step {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-3xl md:text-4xl font-extrabold tracking-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
                </Reveal>

                <Reveal delay={0.12} className={right ? "md:col-start-1 md:row-start-1 md:pr-16" : "md:pl-16"}>
                  <ul className={`toon p-5 grid gap-2.5 md:max-w-sm ${right ? "md:ml-auto" : ""}`} style={{ "--c": step.color } as React.CSSProperties}>
                    {step.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm font-medium">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink text-[#14112b]" style={{ background: step.color }}>
                          <Check size={12} strokeWidth={3.5} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
