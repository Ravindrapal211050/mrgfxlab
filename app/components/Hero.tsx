"use client";

import { motion } from "framer-motion";
import ServiceCarousel3D from "./ServiceCarousel3D";
import { scrollTo } from "@/app/lib/scrollTo";

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } };
const fadeUp   = { hidden: { opacity: 0, y:  40 }, show: { opacity: 1, y: 0 } };

export default function Hero() {
  return (
    <>
      {/* ═══════════════════════════════════════════════
          DESKTOP — text left + carousel right, one viewport
      ═══════════════════════════════════════════════ */}
      <section className="relative hidden md:flex items-center min-h-screen z-10">
        {/* bottom page fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-44 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(0,0,12,0.75), transparent)" }}
        />

        <div className="w-full max-w-7xl mx-auto px-10 flex items-center gap-8 pt-24 pb-12">

          {/* LEFT — text content */}
          <motion.div
            className="flex-1 min-w-0"
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-[15.5px] font-black tracking-[0.26em] text-blue-400 uppercase mb-5">
              MrGFXLab Studio
            </p>

            <h1 className="text-5xl lg:text-[3.9rem] font-bold leading-[1.08] text-white mb-6">
              Innovate.<br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Create.
              </span><br />
              Scale.
            </h1>

            <p className="text-gray-400 max-w-[400px] text-[15px] leading-relaxed mb-9">
              We build high-performance digital solutions — from web & software development to marketing, automation, design, video editing, and ad campaigns — helping brands grow faster with creativity, strategy, and impactful digital experiences.


            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                className="contact-btn px-8 py-[11px] text-[13.5px]"
                onClick={() => scrollTo("#contact")}
              >
                Start Your Project
              </button>
              <button
                className="flex items-center gap-2 text-[13.5px] font-semibold text-blue-400 hover:text-white transition-colors duration-200"
                onClick={() => scrollTo("#portfolio")}
              >
                See Our Work <span>→</span>
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-10">
              {[
                { v: "150+", l: "Projects Done"    },
                { v: "98%",  l: "Client Retention"  },
                { v: "5★",   l: "Avg Rating"        },
              ].map(s => (
                <div key={s.l}>
                  <p className="text-2xl font-bold text-white">{s.v}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — 3-D carousel */}
          <motion.div
            className="flex-1 min-w-0 flex items-center justify-center"
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          >
            <ServiceCarousel3D />
          </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MOBILE — text fills first viewport, carousel below on scroll
      ═══════════════════════════════════════════════ */}
      <section className="md:hidden relative flex flex-col z-10">

        {/* TEXT block — fills the first viewport */}
        <div className="min-h-screen flex flex-col justify-center px-6 pt-28 pb-12 relative">
          <div
            className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(0,0,12,0.6), transparent)" }}
          />

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <p className="text-[10px] font-black tracking-[0.24em] text-blue-400 uppercase mb-5">
              MrGFXLab Studio
            </p>

            <h1 className="text-4xl font-bold leading-[1.1] text-white mb-5">
              Innovate.<br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Create.
              </span><br />
              Scale.
            </h1>

            <p className="text-gray-400 text-[14px] leading-relaxed mb-8 max-w-xs">
              High-performance digital solutions — marketing, development, and creative
              design — that help brands grow faster.
            </p>

            <div className="flex items-center gap-4 mb-10">
              <button
                className="contact-btn px-7 py-[10px] text-[13px]"
                onClick={() => scrollTo("#contact")}
              >
                Start Project
              </button>
              <button
                className="text-[13px] font-semibold text-blue-400"
                onClick={() => scrollTo("#portfolio")}
              >
                Our Work →
              </button>
            </div>

            <div className="flex items-center gap-8">
              {[
                { v: "150+", l: "Projects"   },
                { v: "98%",  l: "Retention"  },
                { v: "5★",   l: "Rating"     },
              ].map(s => (
                <div key={s.l}>
                  <p className="text-xl font-bold text-white">{s.v}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
            <p className="text-[10px] text-gray-400 tracking-widest uppercase">Scroll</p>
            <div className="w-px h-8 bg-gradient-to-b from-blue-400 to-transparent" />
          </div>
        </div>

        {/* CAROUSEL block — visible on scroll */}
        <motion.div
          className="px-4 pb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-center text-[10px] font-black tracking-[0.22em] text-blue-400 uppercase mb-8">
            Our Services
          </p>
          <ServiceCarousel3D />
        </motion.div>

      </section>
    </>
  );
}
