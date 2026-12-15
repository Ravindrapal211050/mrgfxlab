import { STATS, VALUES } from "@/app/lib/siteContent";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";

export default function About() {
  return (
    <section id="about" className="section overflow-hidden">
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20 items-end">
          <SectionHeading
            eyebrow="About the lab"
            ghost="ABOUT"
            title={
              <>
                A creative <span className="marker">tech lab</span> for brands that refuse to be boring.
              </>
            }
          />
          <Reveal delay={0.1} className="mb-14 md:mb-20 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              MrGFXLab India is a digital marketing and web development agency in Bhopal, Madhya Pradesh. We
              started as a tiny design lab and grew into a full-stack creative technology team: strategists,
              developers, designers and video editors building together in one squad.
            </p>
            <p>
              From SEO and Google &amp; Meta ads to websites, branding and reels, we mix 3D, AI and serious
              engineering with playful, bold design, so your brand looks like the future and performs like a
              machine, for clients in Bhopal, across India and worldwide.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="toon toon-hover px-6 py-7 md:px-8 md:py-9" style={{ "--c": s.color } as React.CSSProperties}>
                <p className="font-display text-4xl md:text-6xl font-extrabold tracking-tight" style={{ color: s.color }}>
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Values */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow">How we roll</p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.08} className="h-full">
                <TiltCard className="toon h-full p-7" style={{ "--c": v.color } as React.CSSProperties}>
                  <span
                    className="wiggle grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink text-2xl"
                    style={{ background: v.color }}
                    aria-hidden="true"
                  >
                    {v.emoji}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold">{v.name}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{v.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
