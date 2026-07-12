"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  Share2, TrendingUp, Code2, Play, Layers, Target,
  ChevronLeft, ChevronRight, ArrowRight,
} from "lucide-react";

/* ── Service data ────────────────────────────────────── */
const SERVICES = [
  {
    id: "social-media",
    label: "SOCIAL MEDIA",
    title: "Engage. Connect. Grow.",
    desc: "Build strong brand presence and engage your audience across every platform.",
    Icon: Share2,
    color: "#e1306c",
    rgb: "225,48,108",
    href: "#social-media",
  },
  {
    id: "seo",
    label: "SEO",
    title: "Rank Higher. Get Found.",
    desc: "Data-driven SEO strategies that boost visibility and organic growth.",
    Icon: TrendingUp,
    color: "#00b2ff",
    rgb: "0,178,255",
    href: "#seo",
  },
  {
    id: "web-apps",
    label: "WEB APPS",
    title: "Web Development",
    desc: "Fast. Scalable. Modern. We build powerful web applications that drive real results.",
    Icon: Code2,
    color: "#a855f7",
    rgb: "168,85,247",
    href: "#web-apps",
  },
  {
    id: "motion-graphics",
    label: "MOTION GRAPHICS",
    title: "Animate. Captivate. Inspire.",
    desc: "Stunning motion graphics and animations that bring your ideas to life.",
    Icon: Play,
    color: "#f97316",
    rgb: "249,115,22",
    href: "#motion-graphics",
  },
  {
    id: "branding",
    label: "BRANDING",
    title: "Brand. Identity. Impact.",
    desc: "Unique branding that defines your business and builds lasting trust.",
    Icon: Layers,
    color: "#ec4899",
    rgb: "236,72,153",
    href: "#branding",
  },
  {
    id: "paid-ads",
    label: "PAID ADS",
    title: "Target. Reach. Convert.",
    desc: "High-performing ad campaigns that deliver measurable, scalable results.",
    Icon: Target,
    color: "#22c55e",
    rgb: "34,197,94",
    href: "#paid-ads",
  },
] as const;

const N = SERVICES.length;

/* ── 3-D transform per card offset ─────────────────────── */
type CardStyle = {
  transform: string;
  opacity: number;
  filter: string;
  zIndex: number;
  pointerEvents: "auto" | "none";
};

function cardStyle(offset: number, hovered: boolean): CardStyle {
  const abs = Math.abs(offset);
  const sgn = Math.sign(offset);

  const cfg = [
    { x: 0,   z: 0,    ry: 0,  sc: 1.00, op: 1.00, br: 1.00 },
    { x: 175, z: -55,  ry: 28, sc: 0.78, op: 0.82, br: 0.65 },
    { x: 315, z: -100, ry: 46, sc: 0.60, op: 0.55, br: 0.45 },
  ];

  if (abs > 2) return {
    transform: "scale(0)",
    opacity: 0,
    filter: "none",
    zIndex: 0,
    pointerEvents: "none",
  };

  const c = cfg[abs];
  const scale = c.sc * (abs === 0 && hovered ? 1.035 : 1);
  return {
    transform: `translateX(${sgn * c.x}px) translateZ(${c.z}px) rotateY(${sgn * -c.ry}deg) scale(${scale})`,
    opacity: c.op,
    filter: `brightness(${c.br})`,
    zIndex: 10 - abs,
    pointerEvents: abs === 0 ? "auto" : "auto",
  };
}

function getOffset(idx: number, active: number): number {
  let off = (idx - active + N) % N;
  if (off > N / 2) off -= N;
  return off;
}

/* ── Component ───────────────────────────────────────── */
export default function ServiceCarousel3D() {
  const [active, setActive] = useState(2);
  const [hoveredActive, setHoveredActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  const go = useCallback((dir: 1 | -1) => {
    setActive(prev => (prev + dir + N) % N);
  }, []);

  const startAuto = useCallback(() => {
    timerRef.current = setInterval(() => go(1), 3800);
  }, [go]);

  const stopAuto = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  useEffect(() => { startAuto(); return stopAuto; }, [startAuto, stopAuto]);

  const nav = (dir: 1 | -1) => { stopAuto(); go(dir); startAuto(); };
  const pick = (i: number) => { stopAuto(); setActive(i); startAuto(); };

  const activeSvc = SERVICES[active];

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 45) nav(dx < 0 ? 1 : -1);
      }}
    >
      {/* ── 3-D STAGE (desktop) ─────────────────────── */}
      <div
        className="relative hidden md:flex items-center justify-center"
        style={{ height: 430, perspective: "1100px", perspectiveOrigin: "50% 48%" }}
      >
        {SERVICES.map((svc, idx) => {
          const offset = getOffset(idx, active);
          const isActive = offset === 0;
          const style = cardStyle(offset, hoveredActive && isActive);

          return (
            <div
              key={svc.id}
              id={svc.id}
              className="absolute"
              style={{
                width: 215,
                height: 340,
                left: "calc(50% - 107px)",
                top: "calc(50% - 170px)",
                transformStyle: "preserve-3d",
                cursor: isActive ? "default" : "pointer",
                transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease, filter 0.45s ease",
                ...style,
              }}
              onClick={() => !isActive && pick(idx)}
              onMouseEnter={() => isActive && setHoveredActive(true)}
              onMouseLeave={() => setHoveredActive(false)}
            >
              {/* Card face */}
              <div
                className="w-full h-full rounded-2xl flex flex-col p-5 gap-3 overflow-hidden relative"
                style={{
                  background: isActive
                    ? `linear-gradient(145deg, rgba(${svc.rgb},0.14) 0%, rgba(4,8,22,0.97) 60%)`
                    : "rgba(5,9,24,0.88)",
                  border: `1.5px solid ${isActive ? `rgba(${svc.rgb},0.55)` : "rgba(0,100,220,0.14)"}`,
                  boxShadow: isActive
                    ? `0 0 28px rgba(${svc.rgb},0.32), 0 0 60px rgba(${svc.rgb},0.12), inset 0 0 28px rgba(${svc.rgb},0.07)`
                    : "0 4px 24px rgba(0,0,0,0.55)",
                  backdropFilter: "blur(14px)",
                }}
              >
                {/* Label */}
                <p className="text-[9.5px] font-black tracking-[0.22em] uppercase" style={{ color: svc.color }}>
                  {svc.label}
                </p>

                {/* Icon block */}
                <div
                  className="w-[62px] h-[62px] rounded-xl flex items-center justify-center mt-1"
                  style={{
                    background: `rgba(${svc.rgb},0.10)`,
                    border: `1px solid rgba(${svc.rgb},0.35)`,
                    boxShadow: isActive ? `0 0 18px rgba(${svc.rgb},0.28)` : "none",
                    transition: "box-shadow 0.4s ease",
                  }}
                >
                  <svc.Icon size={26} style={{ color: svc.color }} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-white leading-snug" style={{ fontSize: isActive ? 15 : 13 }}>
                  {svc.title}
                </h3>

                {/* Desc */}
                <p className="text-[11px] leading-relaxed flex-1" style={{ color: `rgba(180,195,220,${isActive ? 0.85 : 0.5})` }}>
                  {svc.desc}
                </p>

                {/* CTA — active only */}
                {isActive && (
                  <a
                    href={svc.href}
                    className="self-end w-8 h-8 rounded-full flex items-center justify-center mt-auto transition-transform hover:scale-110"
                    style={{
                      background: `rgba(${svc.rgb},0.14)`,
                      border: `1px solid rgba(${svc.rgb},0.5)`,
                      color: svc.color,
                    }}
                    aria-label={`Learn more about ${svc.label}`}
                  >
                    <ArrowRight size={14} />
                  </a>
                )}

                {/* Bottom sweep glow */}
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ background: `linear-gradient(to top, rgba(${svc.rgb},0.09) 0%, transparent 55%)` }}
                  />
                )}

                {/* Hover edge glow */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 transition-opacity duration-300"
                  style={{
                    boxShadow: `inset 0 0 20px rgba(${svc.rgb},0.12)`,
                    opacity: hoveredActive && isActive ? 1 : 0,
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* ── Holographic platform disc ──────────────── */}
        <div
          className="absolute bottom-[-10px] left-1/2 pointer-events-none"
          style={{ transform: "translateX(-50%) rotateX(72deg)", width: 520, height: 520 }}
        >
          {[0, 1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="absolute rounded-full platform-ring"
              style={{
                inset: i * 46,
                border: `1px solid rgba(0,${125 + i * 18},255,${0.5 - i * 0.08})`,
                boxShadow: `0 0 ${13 - i * 2}px rgba(0,130,255,${0.3 - i * 0.05})`,
                animationDelay: `${i * 0.35}s`,
              }}
            />
          ))}
          <div
            className="absolute inset-[190px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(0,160,255,0.28) 0%, transparent 70%)",
              filter: "blur(8px)",
            }}
          />
        </div>
      </div>

      {/* ── MOBILE CARD (single, flat) ──────────────── */}
      <div className="md:hidden w-full">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          id={activeSvc.id}
          className="mx-auto rounded-2xl flex flex-col p-6 gap-4"
          style={{
            maxWidth: 340,
            background: `linear-gradient(145deg, rgba(${activeSvc.rgb},0.13) 0%, rgba(4,8,22,0.97) 65%)`,
            border: `1.5px solid rgba(${activeSvc.rgb},0.5)`,
            boxShadow: `0 0 30px rgba(${activeSvc.rgb},0.3), 0 0 60px rgba(${activeSvc.rgb},0.1)`,
          }}
        >
          <p className="text-[10px] font-black tracking-[0.22em] uppercase" style={{ color: activeSvc.color }}>
            {activeSvc.label}
          </p>
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center"
            style={{
              background: `rgba(${activeSvc.rgb},0.12)`,
              border: `1px solid rgba(${activeSvc.rgb},0.4)`,
              boxShadow: `0 0 20px rgba(${activeSvc.rgb},0.3)`,
            }}
          >
            <activeSvc.Icon size={28} style={{ color: activeSvc.color }} />
          </div>
          <h3 className="text-xl font-bold text-white">{activeSvc.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{activeSvc.desc}</p>
          <a
            href={activeSvc.href}
            className="self-start flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ color: activeSvc.color }}
          >
            Learn more <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>

      {/* ── Navigation ─────────────────────────────── */}
      <div className="flex items-center justify-center gap-5 mt-6">
        <button
          onClick={() => nav(-1)}
          className="carousel-nav-btn"
          aria-label="Previous"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex items-center gap-2">
          {SERVICES.map((_, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              aria-label={`Go to ${SERVICES[i].label}`}
              className="rounded-full transition-all duration-350"
              style={{
                width: i === active ? 22 : 6,
                height: 6,
                background: i === active ? SERVICES[active].color : "rgba(80,120,200,0.3)",
                boxShadow: i === active ? `0 0 8px ${SERVICES[active].color}` : "none",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => nav(1)}
          className="carousel-nav-btn"
          aria-label="Next"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
