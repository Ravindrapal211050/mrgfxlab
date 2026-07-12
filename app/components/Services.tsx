"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Play, Palette, Layers, Share2, TrendingUp, Zap, Target } from "lucide-react";

const SERVICES = [
  {
    Icon: Code2, color: "#00b2ff",
    name: "Web Development",
    desc: "Blazing-fast web apps with React, Next.js, and modern cloud infrastructure. Built for performance, scalability, and immersive user experiences.",
    tools: ["React", "Next.js", "TypeScript", "MongoDB"],
  },
  {
    Icon: Cpu, color: "#00dd77",
    name: "Software Development",
    desc: "Enterprise-grade software with modern architecture patterns, cloud infrastructure, containerisation, and battle-tested engineering practices.",
    tools: ["Python", "Docker", "AWS", "PostgreSQL"],
  },
  {
    Icon: Play, color: "#aa22ff",
    name: "Video Editing",
    desc: "Cinematic visual stories that captivate and convert. Motion graphics, VFX, and brand films crafted to drive measurable results.",
    tools: ["Premiere Pro", "After Effects", "DaVinci", "Blender"],
  },
  {
    Icon: Palette, color: "#ff1177",
    name: "Graphic Design",
    desc: "Brand identities that command attention. Cohesive visual systems — logos, typography, and complete brand ecosystems that inspire loyalty.",
    tools: ["Figma", "Photoshop", "Illustrator", "Framer"],
  },
  {
    Icon: Layers, color: "#f97316",
    name: "Branding",
    desc: "Complete brand strategy from positioning to visual identity. We build brands that stand out and resonate deeply in competitive digital markets.",
    tools: ["Brand Strategy", "Style Guides", "Messaging", "Identity"],
  },
  {
    Icon: Share2, color: "#e1306c",
    name: "Social Media Marketing",
    desc: "Multi-platform content strategies that build engaged communities, amplify reach, and convert followers into loyal paying customers.",
    tools: ["Meta", "Instagram", "Facebook", "LinkedIn"],
  },
  {
    Icon: TrendingUp, color: "#0ea5e9",
    name: "SEO Optimization",
    desc: "Data-driven SEO that boosts organic visibility, drives qualified traffic, and establishes lasting search engine authority for your brand.",
    tools: ["Ahrefs", "SEMrush", "Search Console", "Screaming Frog"],
  },
  {
    Icon: Zap, color: "#00ffcc",
    name: "AI Automation",
    desc: "Intelligent workflows that eliminate bottlenecks and scale operations. No-code automation and AI tooling that multiplies your team's output.",
    tools: ["Zapier", "N8N", "OpenAI", "Notion"],
  },
  {
    Icon: Target, color: "#ff8800",
    name: "Paid Advertising",
    desc: "High-ROAS performance campaigns with precision targeting, compelling creative, and continuous optimisation across every digital platform.",
    tools: ["Meta Ads", "Google Ads", "Analytics", "HubSpot"],
  },
];

function ServiceCard({ svc, index }: { svc: typeof SERVICES[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { Icon } = svc;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width  - 0.5;
    const y    = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform   = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translateZ(8px)`;
    el.style.boxShadow   = `0 0 32px ${svc.color}22, 0 24px 64px rgba(0,0,0,0.5)`;
    el.style.borderColor = `${svc.color}44`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform   = "";
    el.style.boxShadow   = "";
    el.style.borderColor = "";
  };

  return (
    <motion.div
      ref={cardRef}
      className="svc-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.055 }}
    >
      {/* Animated gradient border overlay */}
      <div
        className="svc-card-border"
        style={{ background: `linear-gradient(135deg, ${svc.color}44, transparent 60%, ${svc.color}22)` }}
      />

      {/* Glow line at bottom on hover */}
      <div
        className="svc-card-glow"
        style={{ background: `linear-gradient(90deg, transparent, ${svc.color}55, transparent)` }}
      />

      {/* Icon */}
      <div
        className="svc-icon-wrap"
        style={{ background: `${svc.color}14`, boxShadow: `0 0 20px ${svc.color}22` }}
      >
        <Icon size={22} style={{ color: svc.color }} />
      </div>

      {/* Name */}
      <h3 className="svc-card-title">{svc.name}</h3>

      {/* Description */}
      <p className="svc-card-desc">{svc.desc}</p>

      {/* Tool tags */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {svc.tools.map(t => (
          <span
            key={t}
            className="svc-tag"
            style={{ borderColor: `${svc.color}30`, color: `${svc.color}cc` }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative z-10 overflow-hidden py-24 md:py-32">
      {/* bg glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,100,255,0.04), transparent 70%)" }}
      />
      {/* subtle grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,178,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,178,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Heading */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">What We Do</span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Premium Digital{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
            Services
          </span>
        </h2>
        <p className="mt-4 text-slate-400 text-[15px] max-w-lg mx-auto leading-relaxed">
          Every solution we build is crafted to drive real business results — from brand identity to
          performance campaigns and full-stack engineering.
        </p>
      </motion.div>

      {/* Cards grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((svc, i) => (
          <ServiceCard key={svc.name} svc={svc} index={i} />
        ))}
      </div>
    </section>
  );
}
