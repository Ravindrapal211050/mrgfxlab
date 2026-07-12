"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Web", "Design", "Marketing", "Video", "Software"];

const PROJECTS = [
  {
    id: 1, title: "Edunox", category: "Web",
    tags: ["Next.js", "LLM", "Tailwind", "API"],
    gradient: "from-blue-900/60 to-cyan-900/30",
    accent: "#00b2ff",
    desc: "AI-powered Student Learning Platform with personalised content recommendations and seamless preparation flow.",
    lines: [3, 5, 7, 9],
    image: "/portfolio/edunox.png",
    link: "https://edunox-eta.vercel.app/",
  },
  {
    id: 2, title: "MrGFXlab Studio", category: "Design",
    tags: ["Figma", "Photoshop", "UI/UX", "Canva"],
    gradient: "from-pink-900/60 to-rose-900/30",
    accent: "#ff1177",
    desc: "Complete brand identity overhaul for a luxury client startup and company digital identity — from logo to digital system.",
    lines: [2, 6, 8, 11],
    image: "/portfolio/design.jpeg",
    link: "/design.pdf",
  },
  {
    id: 3, title: "Video Editor Portfolio", category: "Web",
    tags: ["Next.js", "Node.js", "Tailwind", "UI/UX"],
    gradient: "from-orange-900/60 to-amber-900/30",
    accent: "#ff8800",
    desc: "Modern animated portfolio for a professional video editor, showcasing cinematic edits, creative storytelling, motion graphics, and client projects with a premium, immersive, and responsive design experience.",
    lines: [4, 6, 9, 12],
    image: "/portfolio/portfolio.png",
    link: "https://arvindra-portfolio-2026.netlify.app/",
  },
  {
    id: 4, title: "CinematicEdge", category: "Video",
    tags: ["After Effects", "DaVinci", "Motion"],
    gradient: "from-purple-900/60 to-violet-900/30",
    accent: "#aa22ff",
    desc: "Brand documentary and social reel series — that boost brand visiblity and audience reach.",
    lines: [3, 7, 10, 13],
    image: "/portfolio/img1.jpg",
    link: "https://youtu.be/nn8nZd7FXnc?si=l5FCFdiZYk1DcCX1",
  },
  {
    id: 5, title: "Practice Arena", category: "Software",
    tags: ["Next.js", "Node.js", "API", "Gemini"],
    gradient: "from-teal-900/60 to-emerald-900/30",
    accent: "#00ffcc",
    desc: "AI based Quiz Practice Arena that personalize quiz for learner that improve the knowledge.",
    lines: [2, 5, 8, 11],
    image: "/portfolio/quiz.png",
    link: "https://edunox-practice-arena.netlify.app/",
  },
  {
    id: 6, title: "Motion Graphics", category: "Video",
    tags: ["Premiere pro", "Video Scribe", "Animation"],
    gradient: "from-fuchsia-900/60 to-pink-900/30",
    accent: "#e1306c",
    desc: "Social media strategy that grew a fashion brand from 10K to 180K followers in 4 months.",
    lines: [3, 6, 9, 13],
    image: "/portfolio/img2.jpg",
    link: "https://youtube.com/shorts/GydHm1vLjF8?si=k605s7rg_FGa42MQ",
  },
];

function MockupCard({ accent, gradient, lines }: { accent: string; gradient: string; lines: number[] }) {
  return (
    <div className={`portfolio-card-img bg-gradient-to-br ${gradient}`}>
      <div className="portfolio-card-grid" />
      <div className="absolute inset-0 flex flex-col justify-center px-6 gap-2">
        <div className="h-2 rounded-full w-1/3 opacity-25" style={{ background: accent }} />
        {lines.map((w, i) => (
          <div key={i} className="h-1.5 rounded-full opacity-10" style={{ background: "white", width: `${w * 6}%` }} />
        ))}
        <div className="mt-2 h-6 w-20 rounded-lg opacity-30" style={{ background: accent }} />
      </div>
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
    </div>
  );
}

type Project = typeof PROJECTS[0];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [imgError, setImgError] = useState(false);
  const showImage = p.image && !imgError;
  const hasLink = Boolean(p.link);

  const overlay = (
    <div className="portfolio-card-overlay">
      {hasLink ? (
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-card-cta"
          style={{ background: `${p.accent}22`, borderColor: `${p.accent}55`, color: p.accent }}
          onClick={e => e.stopPropagation()}
        >
          View Project <ArrowUpRight size={14} />
        </a>
      ) : (
        <span
          className="portfolio-card-cta"
          style={{ background: `${p.accent}22`, borderColor: `${p.accent}55`, color: p.accent }}
        >
          View Project <ArrowUpRight size={14} />
        </span>
      )}
    </div>
  );

  return (
    <motion.div
      key={p.id}
      className="portfolio-card group"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: i * 0.05 }}
    >
      {/* Image / Mockup area */}
      <div className="relative overflow-hidden">
        {showImage ? (
          <div className="portfolio-card-img relative">
            <img
              src={p.image}
              alt={p.title}
              onError={() => setImgError(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            {/* subtle gradient overlay so text stays readable */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)` }}
            />
          </div>
        ) : (
          <MockupCard accent={p.accent} gradient={p.gradient} lines={p.lines} />
        )}
        {overlay}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-white font-bold text-[15px]">{p.title}</h3>
          <span
            className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full flex-shrink-0 ml-2"
            style={{ color: p.accent, background: `${p.accent}14`, border: `1px solid ${p.accent}33` }}
          >
            {p.category}
          </span>
        </div>
        <p className="text-slate-400 text-[13px] leading-relaxed mb-3">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map(t => (
            <span
              key={t}
              className="svc-tag"
              style={{ borderColor: "rgba(255,255,255,0.1)", color: "#94a3b8" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <section id="portfolio" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(170,34,255,0.04), transparent 70%)" }}
      />

      {/* Heading */}
      <motion.div
        className="text-center mb-14 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">Our Work</span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Featured{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-300 to-blue-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="mt-4 text-slate-400 text-[15px] max-w-lg mx-auto leading-relaxed">
          A curated selection across web development, branding, performance marketing, and creative production.
        </p>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        className="flex items-center justify-center gap-2 flex-wrap mb-12 px-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`portfolio-filter-btn ${active === cat ? "portfolio-filter-active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
