"use client";

import { useState, useEffect } from "react";
import { Home, User, Briefcase, Folder, Star, Send, Menu, X } from "lucide-react";
import { IconInstagram, IconWhatsApp, IconGoogle, IconUpwork, IconYouTube } from "@/app/lib/socialIcons";
import { scrollTo } from "@/app/lib/scrollTo";

/* ── Data ─────────────────────────────────────────────────── */
const navItems = [
  { name: "Home",         icon: Home,      href: "#home"         },
  { name: "About",        icon: User,      href: "#about"        },
  { name: "Services",     icon: Briefcase, href: "#services"     },
  { name: "Portfolio",    icon: Folder,    href: "#portfolio"    },
  { name: "Testimonials", icon: Star,      href: "#testimonials" },
  { name: "Contact",      icon: Send,      href: "#contact"      },
];

const socialLinks = [
  { name: "Instagram", Icon: IconInstagram, href: "#", hoverColor: "rgba(225,48,108,0.8)" },
  { name: "WhatsApp",  Icon: IconWhatsApp,  href: "#", hoverColor: "rgba(37,211,102,0.8)" },
  { name: "Google",    Icon: IconGoogle,    href: "#", hoverColor: "rgba(66,133,244,0.8)" },
  { name: "Upwork",    Icon: IconUpwork,    href: "#", hoverColor: "rgba(20,168,0,0.8)"   },
  { name: "YouTube",   Icon: IconYouTube,   href: "#", hoverColor: "rgba(255,0,0,0.8)"    },
];

/* ── Component ────────────────────────────────────────────── */
export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (name: string, href: string) => {
    setActive(name);
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <header className="hidden md:block fixed top-5 left-0 right-0 z-50 px-6 pointer-events-none">
        <div
          className={`nav-pill pointer-events-auto max-w-[1380px] mx-auto flex items-center gap-6 px-7 py-[10px] transition-all duration-500 ${
            scrolled ? "nav-pill-scrolled" : ""
          }`}
        >
          {/* LOGO — LEFT */}
          <div className="logo-wrapper small cursor-pointer flex-shrink-0">
            <img src="/logo.png" alt="MrGFXLab Logo" />
          </div>

          {/* NAV — CENTER */}
          <nav className="flex items-center gap-1 flex-1 justify-center">
            {navItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  onClick={() => handleNav(item.name, item.href)}
                  className={`nav-item-h ${active === item.name ? "nav-active" : ""}`}
                >
                  <Icon size={14} />
                  <span>{item.name}</span>
                  <div className="nav-underline" />
                </button>
              );
            })}
          </nav>

          {/* RIGHT — Contact + Divider + Socials */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              className="contact-btn flex items-center gap-2"
              onClick={() => handleNav("Contact", "#contact")}
            >
              <Send size={14} />
              Contact
            </button>

            <span className="nav-divider" />

            <div className="flex items-center gap-1">
              {socialLinks.map(({ name, Icon, href, hoverColor }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="social-icon"
                  style={{ "--social-glow": hoverColor } as React.CSSProperties}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden fixed top-4 left-4 right-4 z-50">

        {/* Top Bar — rounded pill */}
        <div className="nav-pill px-5 py-3 flex items-center justify-between">
          <div className="logo-wrapper small cursor-pointer">
            <img src="/logo.png" alt="MrGFXLab Logo" />
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-toggle"
            aria-label="Toggle menu"
          >
            <span className={`mobile-toggle-icon ${menuOpen ? "open" : ""}`}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </span>
          </button>
        </div>

        {/* Dropdown — separate rounded card below */}
        <div className={`mobile-dropdown ${menuOpen ? "mobile-dropdown-open" : ""}`}>
          <div className="px-5 pt-4 pb-5 flex flex-col gap-1">

            {navItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  onClick={() => handleNav(item.name, item.href)}
                  className={`mobile-nav-item ${active === item.name ? "nav-active" : ""}`}
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </button>
              );
            })}

            {/* Contact + Social */}
            <div className="mt-3 pt-4 border-t border-[rgba(0,140,255,0.18)] flex flex-col gap-4">
              <button
                onClick={() => handleNav("Contact", "#contact")}
                className="contact-btn w-full flex items-center justify-center gap-2"
              >
                <Send size={14} />
                Contact Us
              </button>

              <div className="flex items-center justify-center gap-3">
                {socialLinks.map(({ name, Icon, href, hoverColor }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="social-icon social-icon-lg"
                    style={{ "--social-glow": hoverColor } as React.CSSProperties}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
