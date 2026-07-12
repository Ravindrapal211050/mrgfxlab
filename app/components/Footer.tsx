"use client";

import { motion } from "framer-motion";
import { IconInstagram, IconWhatsApp, IconYouTube, IconUpwork } from "@/app/lib/socialIcons";
import { scrollTo } from "@/app/lib/scrollTo";

const SOCIAL_LINKS = [
  { name: "Instagram", Icon: IconInstagram, hoverColor: "rgba(225,48,108,0.8)" },
  { name: "WhatsApp",  Icon: IconWhatsApp,  hoverColor: "rgba(37,211,102,0.8)" },
  { name: "YouTube",   Icon: IconYouTube,   hoverColor: "rgba(255,0,0,0.8)"    },
  { name: "Upwork",    Icon: IconUpwork,    hoverColor: "rgba(20,168,0,0.8)"   },
];

const FOOTER_NAV = {
  Company: [
    { label: "About",        href: "#about"        },
    { label: "Portfolio",    href: "#portfolio"    },
    { label: "Process",      href: "#process"      },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact",      href: "#contact"      },
  ],
  Services: [
    { label: "Web Development",  href: "#services" },
    { label: "Graphic Design",   href: "#services" },
    { label: "Video Editing",    href: "#services" },
    { label: "AI Automation",    href: "#services" },
    { label: "Paid Advertising", href: "#services" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden">
      {/* Holographic top border */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,178,255,0.55), rgba(170,34,255,0.45), transparent)" }}
      />

      <div className="relative py-16 px-6">
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(0,100,255,0.04), transparent 65%)" }}
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + tagline */}
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="logo-wrapper small mb-4">
              <img src="/logo.png" alt="MrGFXLab" />
            </div>
            <p className="text-[11px] font-black tracking-[0.22em] text-blue-400 uppercase mb-2">
              MrGFXLab
            </p>
            <p className="text-gray-700 text-[12px] leading-relaxed max-w-[180px]">
              Premium digital agency crafting intelligent experiences for modern brands.
            </p>
            <div className="flex gap-2 mt-5">
              {SOCIAL_LINKS.map(({ name, Icon, hoverColor }) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="social-icon"
                  style={{ "--social-glow": hoverColor } as React.CSSProperties}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Nav columns */}
          {Object.entries(FOOTER_NAV).map(([col, links], ci) => (
            <motion.div
              key={col}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.06 + ci * 0.06 }}
            >
              <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-gray-500 mb-4">
                {col}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map(l => (
                  <li key={l.label}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      className="text-gray-600 hover:text-gray-300 text-[13px] transition-colors duration-200 text-left"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact CTA column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-gray-500 mb-4">
              Get In Touch
            </p>
            <p className="text-gray-600 text-[12px] leading-relaxed mb-4">
              Ready to start your project? We&apos;d love to hear from you.
            </p>
            <button
              onClick={() => scrollTo("#contact")}
              className="contact-btn text-[12px] px-5 py-2"
            >
              Contact Us →
            </button>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-700 text-[12px]">
            © {new Date().getFullYear()} MrGFXLab. All rights reserved.
          </p>
          <p
            className="text-[11px] font-black tracking-[0.26em] uppercase"
            style={{ color: "rgba(0,178,255,0.22)" }}
          >
            Innovate · Create · Scale
          </p>
        </div>
      </div>
    </footer>
  );
}
