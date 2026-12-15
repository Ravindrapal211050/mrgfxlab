import { siInstagram, siYoutube, siWhatsapp } from "simple-icons";
import { NAV_ITEMS, SITE, SOCIALS } from "@/app/lib/siteContent";
import { SERVICES } from "@/app/lib/serviceData";
import { IconLinkedIn } from "@/app/lib/socialIcons";

const PATHS: Record<string, string | undefined> = {
  Instagram: siInstagram.path,
  YouTube: siYoutube.path,
  WhatsApp: siWhatsapp.path,
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t-2 border-ink bg-bg-2">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-badge-144.png" alt="" width={56} height={56} className="h-14 w-14 rounded-full" loading="lazy" />
              <span className="font-display text-2xl font-bold tracking-tight">
                MrGFX<span className="text-primary">Lab</span>
                <span className="text-cyan">.in</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">{SITE.tagline} A digital marketing &amp; technology agency from {SITE.city}, {SITE.country}.</p>
            <ul className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-surface text-text transition-transform hover:-translate-y-1 hover:bg-primary hover:text-white"
                  >
                    {PATHS[s.name] ? (
                      <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" aria-hidden="true">
                        <path d={PATHS[s.name]} />
                      </svg>
                    ) : (
                      <IconLinkedIn size={17} />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Services</h3>
            <ul className="mt-5 grid gap-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-muted hover:text-text">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Company</h3>
            <ul className="mt-5 grid gap-3 text-sm">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-muted hover:text-text">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Reach us</h3>
            <ul className="mt-5 grid gap-3 text-sm text-muted">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-text">
                  {SITE.email}
                </a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-text">
                    {p}
                  </a>
                </li>
              ))}
              <li>
                {SITE.city}, {SITE.region} {SITE.postalCode}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="text-sm text-faint">
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-3 text-sm text-faint">
            <span aria-hidden="true">🤖</span>
            <span>Built with code, coffee &amp; curiosity in {SITE.city}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
