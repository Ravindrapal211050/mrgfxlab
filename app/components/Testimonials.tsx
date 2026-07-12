"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const TESTIMONIALS = [
{
name: "Sanjay Kukreja",
role: "Director, Maalgudi Fort",
initials: "SK",
color: "#00b2ff",
rating: 5,
result: "4× More Leads",
text: "The website MrGFXLab developed completely transformed our online presence. Fast, modern, and conversion-focused — we started generating high-quality leads within weeks.",
},
{
name: "Gajendra",
role: "CEO, WLDM",
initials: "GA",
color: "#ff1177",
rating: 5,
result: "Seamless Automation",
text: "Their software solution streamlined our entire workflow and saved countless hours every week. The UI, performance, and overall execution were exceptional.",
},
{
name: "Anjali",
role: "Content Creator",
initials: "AV",
color: "#ff8800",
rating: 5,
result: "5M+ Video Views",
text: "The video editing quality was cinematic and highly engaging. Our reels and YouTube content saw massive growth in reach, watch time, and audience retention.",
},
{
name: "Balakartik",
role: "Creative Director, LSO Legal Pvt Ltd",
initials: "BL",
color: "#aa22ff",
rating: 5,
result: "Premium Brand Identity",
text: "From logos to social creatives, every graphic design asset felt modern, clean, and premium. The visuals perfectly represented our brand identity.",
},
{
name: "Danis Jr",
role: "Tatoo Artist, USA",
initials: "DJ",
color: "#22cc88",
rating: 5,
result: "6.5× ROAS",
text: "Their digital marketing strategy delivered outstanding results. We achieved consistent growth in traffic, conversions, and ad performance across all platforms.",
},
];


export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [paused, next]);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 65% 55% at 50% 55%, rgba(170,34,255,0.05), transparent 70%)" }}
      />

      {/* Heading */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">Client Love</span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          What Our{" "}
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Clients Say
          </span>
        </h2>
        <p className="mt-4 text-slate-400 text-[15px] max-w-md mx-auto leading-relaxed">
          Real results from real brands — we let the work speak for itself.
        </p>
      </motion.div>

      {/* Desktop — 4 thumbnails + featured */}
      <div
        className="hidden lg:block max-w-6xl mx-auto px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="grid grid-cols-3 gap-6 items-start">

          {/* LEFT: sidebar cards */}
          <div className="flex flex-col gap-3">
            {TESTIMONIALS.slice(0, 2).map((item, i) => (
              <button
                key={item.name}
                onClick={() => setCurrent(i)}
                className={`testi-mini-card text-left transition-all duration-300 ${current === i ? "testi-mini-active" : ""}`}
                style={{ borderColor: current === i ? `${item.color}44` : "rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0"
                    style={{ background: `${item.color}1a`, color: item.color, border: `1.5px solid ${item.color}44` }}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-white text-[12px] font-semibold leading-none">{item.name}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">{item.role}</p>
                  </div>
                </div>
                <p
                  className="text-[11px] font-bold tracking-[0.1em] uppercase"
                  style={{ color: item.color }}
                >
                  {item.result}
                </p>
              </button>
            ))}
          </div>

          {/* CENTER: featured card */}
          <div className="col-span-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testi-card"
                initial={{ opacity: 0, scale: 0.97, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -16 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
                style={{ borderColor: `${t.color}35` }}
              >
                {/* Decorative large quote */}
                <Quote
                  size={48}
                  className="absolute top-5 right-5 opacity-[0.07]"
                  style={{ color: t.color }}
                />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <Star key={i} size={13} fill={t.color} style={{ color: t.color }} />
                  ))}
                </div>

                {/* Result badge */}
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full mb-4 text-[11px] font-bold tracking-[0.1em] uppercase"
                  style={{ background: `${t.color}12`, border: `1px solid ${t.color}33`, color: t.color }}
                >
                  {t.result}
                </div>

                {/* Quote text */}
                <p className="text-slate-200 text-[14px] leading-[1.85] mb-6 relative">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: `1px solid rgba(255,255,255,0.06)` }}>
                  <div
                    className="testi-avatar"
                    style={{ background: `${t.color}1a`, border: `2px solid ${t.color}55`, color: t.color, boxShadow: `0 0 14px ${t.color}22` }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[14px] leading-snug">{t.name}</p>
                    <p className="text-slate-500 text-[12px] mt-0.5">{t.role}</p>
                  </div>
                  {/* Counter */}
                  <div className="ml-auto text-[11px] font-black tabular-nums" style={{ color: `${t.color}55` }}>
                    {String(current + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(TESTIMONIALS.length).padStart(2, "0")}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress bar */}
            <div className="flex gap-2 mt-4 justify-center">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="h-1 rounded-full transition-all duration-500"
                  style={{
                    width: i === current ? 32 : 8,
                    background: i === current ? t.color : "rgba(255,255,255,0.1)",
                    boxShadow: i === current ? `0 0 8px ${t.color}88` : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: sidebar cards */}
          <div className="flex flex-col gap-3">
            {TESTIMONIALS.slice(2).map((item, i) => (
              <button
                key={item.name}
                onClick={() => setCurrent(i + 2)}
                className={`testi-mini-card text-left transition-all duration-300 ${current === i + 2 ? "testi-mini-active" : ""}`}
                style={{ borderColor: current === i + 2 ? `${item.color}44` : "rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0"
                    style={{ background: `${item.color}1a`, color: item.color, border: `1.5px solid ${item.color}44` }}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-white text-[12px] font-semibold leading-none">{item.name}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">{item.role}</p>
                  </div>
                </div>
                <p
                  className="text-[11px] font-bold tracking-[0.1em] uppercase"
                  style={{ color: item.color }}
                >
                  {item.result}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile — single card carousel */}
      <div
        className="lg:hidden max-w-lg mx-auto px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="testi-card"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            style={{ borderColor: `${t.color}35` }}
          >
            <div className="flex gap-1 mb-4">
              {Array(t.rating).fill(0).map((_, i) => (
                <Star key={i} size={13} fill={t.color} style={{ color: t.color }} />
              ))}
            </div>
            <div
              className="inline-flex items-center px-3 py-1 rounded-full mb-4 text-[11px] font-bold tracking-[0.1em] uppercase"
              style={{ background: `${t.color}12`, border: `1px solid ${t.color}33`, color: t.color }}
            >
              {t.result}
            </div>
            <p className="text-slate-200 text-[14px] leading-[1.8] mb-6">{t.text}</p>
            <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div
                className="testi-avatar"
                style={{ background: `${t.color}1a`, border: `2px solid ${t.color}55`, color: t.color }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-white font-semibold text-[14px]">{t.name}</p>
                <p className="text-slate-500 text-[12px] mt-0.5">{t.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button onClick={prev} className="testi-nav-btn" aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 24 : 8,
                  background: i === current ? t.color : "rgba(255,255,255,0.12)",
                  boxShadow: i === current ? `0 0 8px ${t.color}` : "none",
                }}
              />
            ))}
          </div>
          <button onClick={next} className="testi-nav-btn" aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
