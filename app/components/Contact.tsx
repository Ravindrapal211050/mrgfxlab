"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle } from "lucide-react";
import { IconInstagram, IconWhatsApp, IconYouTube, IconUpwork, IconLinkedIn } from "@/app/lib/socialIcons";

const CONTACT_INFO = [
  { icon: Mail,   label: "Email",    value: "mrgfxlab@gmail.com",                    color: "#d58413" },
  { icon: Phone,  label: "WhatsApp", value: "+91 96172 89261 , +91 86400 54941",     color: "#234ede" },
  { icon: MapPin, label: "Based In", value: "Bhopal, India - 462022",                color: "#2a963e" },
];

const SOCIAL_LINKS = [
  { Icon: IconInstagram, color: "#e1306c", label: "Instagram", href: "https://www.instagram.com/mrgfxlab" },
  { Icon: IconWhatsApp,  color: "#25d366", label: "WhatsApp",  href: "https://wa.me/15550000000"          },
  { Icon: IconYouTube,   color: "#ff0000", label: "YouTube",   href: "https://www.youtube.com/@mrgfxlab"  },
  { Icon: IconLinkedIn,  color: "#0a66c2", label: "LinkedIn",  href: "https://www.linkedin.com/company/mrgfxlab" },
  { Icon: IconUpwork,    color: "#14a800", label: "Upwork",    href: "https://www.upwork.com/ag/mrgfxlab" },
];

const SERVICE_LIST = [
  "Web Development",
  "Software Development",
  "Video Editing",
  "Graphic Design",
  "Branding",
  "Social Media Marketing",
  "SEO Optimization",
  "AI Automation",
  "Paid Advertising",
];

type Status = "idle" | "busy" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setStatus("busy");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      setForm({ name: "", email: "", service: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(0,100,255,0.06), transparent 70%)" }}
      />

      {/* Heading */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="about-label-pill">Get In Touch</span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Start Your{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
            Project
          </span>
        </h2>
        <p className="mt-4 text-slate-400 text-[15px] max-w-lg mx-auto leading-relaxed">
          Ready to build something premium? Tell us about your vision and we&apos;ll get back to you within 24 hours.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-5 gap-8">

        {/* ── LEFT: contact info ── */}
        <motion.div
          className="lg:col-span-2 flex flex-col gap-4"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {CONTACT_INFO.map(card => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="contact-info-card"
                style={{ borderColor: `${card.color}28` }}
              >
                <div
                  className="contact-info-icon"
                  style={{ background: `${card.color}16`, boxShadow: `0 0 18px ${card.color}22` }}
                >
                  <Icon size={18} style={{ color: card.color }} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1">
                    {card.label}
                  </p>
                  <p className="text-slate-200 text-[14px] font-medium">{card.value}</p>
                </div>
              </div>
            );
          })}

          {/* Social pills */}
          <div className="mt-1">
            <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-3">
              Follow Us
            </p>
            <div className="flex gap-2 flex-wrap">
              {SOCIAL_LINKS.map(({ Icon, color, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="contact-social-icon"
                  style={{
                    "--social-glow": color,
                    borderColor: `${color}30`,
                    color,
                  } as React.CSSProperties}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 hidden lg:block">
            <p className="text-[11px] font-black tracking-[0.28em] uppercase text-slate-600">
              MrGFXLab Studio
            </p>
            <p className="text-[11px] text-slate-700 mt-1 tracking-[0.18em]">
              Innovate · Create · Scale
            </p>
          </div>
        </motion.div>

        {/* ── RIGHT: form ── */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <form onSubmit={handleSubmit} className="contact-form-card flex flex-col gap-5">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="contact-field-wrap">
                <input
                  type="text"
                  required
                  placeholder=" "
                  value={form.name}
                  onChange={set("name")}
                  className="contact-input"
                />
                <label className="contact-label">Your Name</label>
              </div>

              {/* Email */}
              <div className="contact-field-wrap">
                <input
                  type="email"
                  required
                  placeholder=" "
                  value={form.email}
                  onChange={set("email")}
                  className="contact-input"
                />
                <label className="contact-label">Email Address</label>
              </div>
            </div>

            {/* Service */}
            <div className="relative">
              <select
                required
                value={form.service}
                onChange={set("service")}
                className="contact-input contact-select w-full"
                style={{ color: form.service ? "#e2e8f0" : "#64748b" }}
              >
                <option value="" disabled>Select a Service</option>
                {SERVICE_LIST.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {/* dropdown chevron */}
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            {/* Message */}
            <div className="contact-field-wrap">
              <textarea
                required
                placeholder=" "
                rows={5}
                value={form.message}
                onChange={set("message")}
                className="contact-input contact-textarea"
              />
              <label className="contact-label">Your Message</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "busy" || status === "sent"}
              className={`contact-submit-btn flex items-center justify-center gap-2 ${status === "sent" ? "contact-submit-sent" : status === "error" ? "contact-submit-error" : ""}`}
            >
              {status === "sent" ? (
                <><CheckCircle size={16} /> Message Sent — We&apos;ll be in touch soon!</>
              ) : status === "error" ? (
                <><AlertCircle size={16} /> Failed to send — please try again</>
              ) : status === "busy" ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><Send size={15} /> Send Message</>
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </section>
  );
}
