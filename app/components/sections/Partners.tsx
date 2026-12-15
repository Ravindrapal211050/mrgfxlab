import {
  siGoogleads,
  siGoogleanalytics,
  siMeta,
  siYoutube,
  siWhatsapp,
  siShopify,
  siWordpress,
  siHubspot,
  siMailchimp,
  siZapier,
  siSemrush,
  siFigma,
  siBlender,
  siGooglecloud,
  siCloudflare,
  siNetlify,
  siVercel,
  siRazorpay,
  type SimpleIcon,
} from "simple-icons";
import { PLATFORMS } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/* Brand marks from Simple Icons (CC0). Trademarks belong to their owners. */
const ICONS: Record<(typeof PLATFORMS)[number], SimpleIcon> = {
  "Google Ads": siGoogleads,
  "Google Analytics": siGoogleanalytics,
  Meta: siMeta,
  YouTube: siYoutube,
  WhatsApp: siWhatsapp,
  Shopify: siShopify,
  WordPress: siWordpress,
  HubSpot: siHubspot,
  Mailchimp: siMailchimp,
  Zapier: siZapier,
  Semrush: siSemrush,
  Figma: siFigma,
  Blender: siBlender,
  "Google Cloud": siGooglecloud,
  Cloudflare: siCloudflare,
  Netlify: siNetlify,
  Vercel: siVercel,
  Razorpay: siRazorpay,
};

function Logo({ name }: { name: (typeof PLATFORMS)[number] }) {
  const icon = ICONS[name];
  return (
    <li
      className="group flex shrink-0 items-center gap-3 rounded-2xl border-2 border-ink bg-surface px-5 py-4 shadow-[3px_3px_0_0_var(--ink)] transition-transform hover:-translate-y-1"
      style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}
    >
      <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden="true" className="fill-muted transition-colors group-hover:fill-[var(--brand)]">
        <path d={icon.path} />
      </svg>
      <span className="whitespace-nowrap text-sm font-medium text-muted transition-colors group-hover:text-text">{name}</span>
    </li>
  );
}

export default function Partners() {
  const half = Math.ceil(PLATFORMS.length / 2);
  const rows = [PLATFORMS.slice(0, half), PLATFORMS.slice(half)];
  return (
    <section id="platforms" className="section overflow-hidden bg-bg-2/60">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Platforms"
          ghost="PLATFORMS"
          title={
            <>
              Built on the platforms <span className="text-gradient">your customers use.</span>
            </>
          }
          intro="We plan, build and run campaigns across the world's leading ad, commerce, cloud and creative ecosystems."
        />
      </div>
      <Reveal className="grid gap-5 py-2">
        {rows.map((row, r) => (
          <div key={r} className={`marquee ${r === 1 ? "marquee-reverse" : ""}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee-track !gap-4 !pr-4" aria-hidden={copy === 1 || undefined}>
                {row.map((name) => (
                  <Logo key={name} name={name} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </Reveal>
      <div className="container-x">
        <Reveal className="mx-auto mt-14 max-w-3xl toon p-8 md:p-10 text-center" >
          <p className="text-4xl" aria-hidden="true">🤝</p>
          <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold">Become a partner</h3>
          <p className="mt-3 text-muted">
            Agencies, freelancers, SaaS products and printers: we collaborate on white-label, referral and co-marketing
            programmes worldwide.
          </p>
          <a href="#contact" className="btn-ghost mt-7">
            Talk partnerships
          </a>
        </Reveal>
      </div>
    </section>
  );
}
