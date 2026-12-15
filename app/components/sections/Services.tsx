"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, Clapperboard, PenTool, Megaphone, Bot, type LucideIcon } from "lucide-react";
import { SERVICES, type ServiceInfo } from "@/app/lib/serviceData";
import { scrollTo } from "@/app/lib/scrollTo";
import SectionHeading from "../ui/SectionHeading";

const ICONS: LucideIcon[] = [Code2, Cpu, Clapperboard, PenTool, Megaphone, Bot];

function ServiceCard({ s, i }: { s: ServiceInfo; i: number }) {
  const Icon = ICONS[i % ICONS.length];
  return (
    <article
      className="toon flex w-full md:w-[80vw] md:max-w-[500px] shrink-0 flex-col p-6 md:p-7"
      style={{ "--c": s.color } as React.CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="wiggle grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink text-[#14112b] shadow-[3px_3px_0_0_var(--ink)]"
          style={{ background: s.color }}
        >
          <Icon size={26} strokeWidth={2.2} />
        </span>
        <span className="font-display text-5xl font-extrabold text-outline opacity-50">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-wider text-faint">{s.tagline}</p>
      <h3 className="mt-2 font-display text-2xl md:text-[1.75rem] font-extrabold leading-tight tracking-tight">{s.name}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {s.tags.map((t) => (
          <li key={t} className="sticker !text-xs !font-semibold" style={{ "--c": s.color } as React.CSSProperties}>
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-faint">Stack</p>
        <p className="text-sm text-muted">{s.tools.join(" · ")}</p>
        <button
          type="button"
          onClick={() => scrollTo("#contact")}
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4"
          style={{ textDecorationColor: s.color }}
        >
          Start a {s.shortName.toLowerCase()} project <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}

/**
 * Desktop: the section pins and vertical scrolling slides the cards sideways.
 * Mobile: a plain vertical stack.
 */
export default function Services() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const bar = useTransform(scrollYProgress, (v) => v);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mq = matchMedia("(min-width: 768px)");
    const measure = () => setDistance(mq.matches ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section
      id="services"
      ref={section}
      className="relative"
      style={distance ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center overflow-hidden py-24 md:py-0 md:pt-16">
        <div className="container-x flex items-end justify-between gap-8">
          <SectionHeading
            compact
            eyebrow="Services"
            title={
              <>
                Six superpowers. <span className="text-gradient">One growth engine.</span>
              </>
            }
          />
          <p className="hidden lg:block mb-10 max-w-xs text-muted">
            Every service plugs into the others, so your site, ads, content and automation pull in the same direction.
          </p>
        </div>

        <motion.div
          ref={track}
          style={{ x }}
          className="flex flex-col md:flex-row gap-6 md:gap-8 px-5 md:px-10 md:w-max md:pr-[10vw] xl:pl-[calc((100vw-1280px)/2+2.5rem)]"
        >
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} s={s} i={i} />
          ))}
          <div className="hidden md:grid w-[360px] shrink-0 place-items-center">
            <button type="button" onClick={() => scrollTo("#contact")} className="btn-primary !text-lg !px-8 !py-5">
              Build my growth engine <ArrowUpRight size={20} />
            </button>
          </div>
        </motion.div>

        <div className="container-x mt-8 hidden md:block">
          <div className="h-2.5 overflow-hidden rounded-full border-2 border-ink bg-surface">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-cyan via-primary to-pink" />
          </div>
        </div>
      </div>
    </section>
  );
}
