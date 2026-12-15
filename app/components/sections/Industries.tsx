import { INDUSTRIES } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

const ACCENTS = ["var(--cyan)", "var(--pink)", "var(--lime)", "var(--sun)", "var(--primary)", "var(--orange)"];

export default function Industries() {
  return (
    <section id="industries" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Industries"
          ghost="INDUSTRIES"
          title={
            <>
              We speak your <span className="text-gradient">industry&apos;s language.</span>
            </>
          }
          intro="28+ industries and counting. From neighbourhood clinics to exporters shipping worldwide, we know the buyers, platforms and playbooks of each sector."
        />
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <Reveal key={ind.name} delay={(i % 4) * 0.05} className="h-full">
                <TiltCard className="toon group h-full p-5" style={{ "--c": accent } as React.CSSProperties}>
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                    style={{ background: accent }}
                  >
                    {ind.emoji}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{ind.detail}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
