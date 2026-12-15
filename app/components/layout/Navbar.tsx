"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/app/lib/siteContent";
import { scrollTo } from "@/app/lib/scrollTo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section that crosses the middle of the viewport.
    const ids = ["home", ...NAV_ITEMS.map((n) => n.id), "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Real <a href="#id"> links (crawlable, work without JS), smooth-scrolled when JS runs.
  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 md:px-6 pt-3 md:pt-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1320px] items-center gap-4 rounded-full border px-4 md:px-6 py-2.5 transition-all duration-500 ${
          scrolled
            ? "border-line bg-bg/75 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#home" onClick={go("home")} className="flex items-center gap-2.5 shrink-0" aria-label="MrGFXLab India home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-badge-144.png" alt="" width={48} height={48} className="h-12 w-12 rounded-full ring-2 ring-[#2547a8]/60 shadow-[0_4px_14px_-4px_rgba(30,58,138,0.8)]" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight">
            MrGFX<span className="text-primary">Lab</span>
            <span className="text-cyan">.in</span>
          </span>
        </a>

        <ul className="mx-auto hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === item.id ? "text-text" : "text-muted hover:text-text"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-surface-2 border-2 border-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto lg:ml-0 flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" onClick={go("contact")} className="btn-primary hidden sm:inline-flex lg:hidden xl:inline-flex whitespace-nowrap !py-2.5 !px-5 !text-sm">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-surface"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-auto mt-3 max-w-[1320px] overflow-hidden rounded-3xl border-2 border-ink bg-bg/95 backdrop-blur-xl"
          >
            <ul className="p-4 grid gap-1">
              {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item, i) => (
                <motion.li key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className={`block w-full rounded-2xl px-4 py-3.5 text-left text-base font-medium ${
                      active === item.id ? "bg-surface-2 text-primary" : "text-text"
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
