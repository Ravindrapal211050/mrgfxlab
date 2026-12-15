import { ShieldCheck, Zap, Sparkles, BarChart3, Layers, Globe2 } from "lucide-react";
import { PILLARS } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const ICONS = { shield: ShieldCheck, zap: Zap, sparkles: Sparkles, chart: BarChart3, layers: Layers, globe: Globe2 } as const;

/* Bento grid: first and last tiles span two columns on desktop. */
export default function WhyUs() {
  return (
    <section id="why" className="section overflow-hidden bg-bg-2/60">
      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="Why us"
          ghost="WHY US"
          title={
            <>
              Fun on the outside. <span className="text-gradient">Engineered underneath.</span>
            </>
          }
          intro="Beautiful work only matters if it's fast, secure and measurable. That's the part most agencies skip and we don't."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon as keyof typeof ICONS];
            const wide = i === 0 || i === PILLARS.length - 1;
            return (
              <Reveal key={p.title} delay={(i % 3) * 0.08} className={wide ? "lg:col-span-2" : ""}>
                <div className="toon toon-hover group h-full p-8" style={{ "--c": p.color } as React.CSSProperties}>
                  <span
                    className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink text-[#14112b] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                    style={{ background: p.color }}
                  >
                    <Icon size={26} strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-7 font-display text-2xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
