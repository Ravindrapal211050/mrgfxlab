"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Phone, CheckCircle2, MessageCircle, ExternalLink } from "lucide-react";
import { siGmail, siWhatsapp } from "simple-icons";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, SITE } from "@/app/lib/siteContent";
import { gmailUrl, mailtoUrl, whatsappUrl, type Inquiry } from "@/app/lib/inquiry";
import Reveal from "../ui/Reveal";

type Channel = "whatsapp" | "email";
type Status = { kind: "idle" } | { kind: "opened"; channel: Channel; gmail?: string };

const EMPTY = { name: "", email: "", phone: "", company: "", service: "", budget: "", message: "", website: "" };

function BrandIcon({ path, size = 18 }: { path: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const isMobile = () => typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    // Honeypot filled: a bot. Pretend all is well and do nothing.
    if (form.website) return setStatus({ kind: "opened", channel });

    const data: Inquiry = form;
    if (channel === "whatsapp") {
      const url = whatsappUrl(data);
      // Phones: same tab hands off straight to the WhatsApp app. Computers: new tab for WhatsApp Desktop/Web.
      if (isMobile()) window.location.href = url;
      else window.open(url, "_blank", "noopener,noreferrer");
      setStatus({ kind: "opened", channel });
    } else {
      window.location.href = mailtoUrl(data);
      setStatus({ kind: "opened", channel, gmail: gmailUrl(data) });
    }
  };

  const info = [
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: "Call", value: SITE.phones.join(" · "), href: `tel:${SITE.phones[0].replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us instantly", href: SITE.whatsapp },
    { icon: MapPin, label: "Studio", value: `${SITE.city}, ${SITE.region}, ${SITE.country} ${SITE.postalCode}` },
  ];

  return (
    <section id="contact" className="section overflow-hidden">
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Contact · Let&apos;s build</p>
            <p aria-hidden="true" className="float mt-8 inline-block text-6xl md:text-7xl">🚀</p>
            <h2 className="heading-lg mt-4">
              Got a big idea? <span className="text-gradient">Let&apos;s launch it.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Tell us where you want to go. We&apos;ll come back within one working day with ideas, not a sales script.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-3">
            {info.map(({ icon: Icon, label, value, href }, i) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-primary text-white">
                    <Icon size={19} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.18em] text-faint">{label}</span>
                    <span className="block font-medium">{value}</span>
                  </span>
                </>
              );
              return (
                <Reveal as="li" key={label} delay={i * 0.06}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="toon toon-hover flex items-center gap-4 p-4"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="toon flex items-center gap-4 p-4">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="toon overflow-hidden" style={{ "--c": "var(--cyan)" } as React.CSSProperties}>
            <div className="flex items-center gap-2 border-b-2 border-ink bg-surface-2 px-5 py-3" aria-hidden="true">
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-pink" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-sun" />
              <span className="h-3 w-3 rounded-full border-2 border-ink bg-lime" />
              <span className="ml-3 font-mono text-xs text-muted">new-project.form</span>
            </div>
            <div className="grid gap-5 p-6 md:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Your name *
                  <input className="field" required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Aditi Verma" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Email *
                  <input className="field" type="email" required maxLength={120} autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@company.com" />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Phone / WhatsApp
                  <input
                    className="field"
                    type="tel"
                    inputMode="tel"
                    maxLength={20}
                    pattern="[+0-9 \(\)\-]{7,20}"
                    title="Digits, spaces, + ( ) - only"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Company
                  <input className="field" maxLength={100} autoComplete="organization" value={form.company} onChange={set("company")} placeholder="Company name" />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium">
                Budget
                <select className="field" value={form.budget} onChange={set("budget")}>
                  <option value="">Select a range</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <fieldset className="grid gap-3">
                <legend className="mb-3 text-sm font-medium">What do you need? *</legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((s) => (
                    <label
                      key={s}
                      className={`cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-medium transition-transform has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan ${
                        form.service === s ? "border-ink bg-primary text-white -translate-y-0.5 shadow-[2px_2px_0_0_var(--ink)]" : "border-line-strong bg-surface text-muted hover:border-ink"
                      }`}
                    >
                      <input type="radio" name="service" value={s} required checked={form.service === s} onChange={set("service")} className="sr-only" />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="grid gap-2 text-sm font-medium">
                Project details *
                <textarea
                  className="field min-h-36 resize-y"
                  required
                  minLength={10}
                  maxLength={1500}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Goals, timeline, links… anything that helps."
                />
              </label>

              {/* Honeypot: hidden from people, tempting for bots */}
              <div className="sr-only-hp" aria-hidden="true">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                </label>
              </div>

              <div className="grid gap-3">
                <p className="text-sm font-medium">Send your inquiry via</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="submit"
                    name="channel"
                    value="whatsapp"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-[#25D366] px-6 py-3 font-semibold text-[#0b1f12] shadow-[3px_3px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
                  >
                    <BrandIcon path={siWhatsapp.path} size={20} /> Send on WhatsApp
                  </button>
                  <button
                    type="submit"
                    name="channel"
                    value="email"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-surface px-6 py-3 font-semibold text-text shadow-[3px_3px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
                  >
                    <span className="text-[#EA4335]">
                      <BrandIcon path={siGmail.path} size={19} />
                    </span>
                    Send via Email
                  </button>
                </div>
                <p className="text-xs text-faint">
                  Opens WhatsApp or your mail app with everything filled in. Just tap send. We never share your details.
                </p>
              </div>

              <AnimatePresence>
                {status.kind === "opened" && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border-2 border-ink bg-lime px-4 py-3 text-sm text-[#14112b]"
                  >
                    <p className="flex items-start gap-2 font-medium">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                      {status.channel === "whatsapp"
                        ? "WhatsApp is opening with your message. Tap send to reach us."
                        : `Your mail app is opening with the message to ${SITE.email}. Hit send to reach us.`}
                    </p>
                    {status.gmail && (
                      <a href={status.gmail} target="_blank" rel="noopener noreferrer" className="mt-2 ml-6 inline-flex items-center gap-1.5 font-semibold underline underline-offset-2">
                        No mail app? Open in Gmail <ExternalLink size={14} />
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
