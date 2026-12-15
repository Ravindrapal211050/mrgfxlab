import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TEAM } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const isDev = process.env.NODE_ENV === "development";

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="The squad"
          ghost="TEAM"
          title={
            <>
              Meet the <span className="marker" style={{ "--marker": "var(--cyan)" } as React.CSSProperties}>humans</span> behind the robot.
            </>
          }
          intro="A tight-knit crew of strategists, editors and creators. Small enough to care, skilled enough to scale."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.08} className="h-full">
              <TiltCard className="toon group h-full p-6" style={{ "--c": m.color } as React.CSSProperties}>
                {isDev && m.placeholder && (
                  <span className="absolute right-3 top-3 z-10 rounded-full border-2 border-ink bg-pink px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    To confirm
                  </span>
                )}
                {/* Photo in a wobbly cartoon frame */}
                <div className="relative mx-auto aspect-square w-full max-w-[220px]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2 translate-y-2 rounded-[2rem] border-2 border-ink transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3 group-hover:rotate-3"
                    style={{ background: m.color }}
                  />
                  <div
                    className="absolute inset-0 overflow-hidden rounded-[2rem] border-2 border-ink bg-surface-2"
                    style={m.photoZoomOut ? { background: m.photoZoomOut.background } : undefined}
                  >
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`${m.name}, ${m.role}`}
                        fill
                        sizes="(min-width: 1024px) 220px, (min-width: 640px) 40vw, 80vw"
                        className={`transition-transform duration-700 ${
                          m.photoZoomOut
                            ? "object-contain group-hover:scale-[1.03]"
                            : "object-cover object-[50%_25%] group-hover:scale-105"
                        }`}
                      />
                    ) : (
                      <span className="grid h-full w-full place-items-center font-display text-5xl font-extrabold" style={{ color: m.color }} aria-hidden="true">
                        {initials(m.name)}
                      </span>
                    )}
                  </div>
                  <span
                    className="absolute -bottom-1 -left-1 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-surface text-xl shadow-[2px_2px_0_0_var(--ink)]"
                    aria-hidden="true"
                  >
                    {m.emoji}
                  </span>
                </div>

                <div className="mt-7 text-center">
                  <h3 className="font-display text-xl font-bold">{m.name}</h3>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-balance sm:min-h-[2lh]" style={{ color: m.color }}>
                    {m.role}
                  </p>
                  <p className="mt-3 font-mono text-xs text-muted text-balance sm:min-h-[2lh]">{m.focus}</p>
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sticker mt-5 transition-transform hover:-translate-y-0.5"
                    style={{ "--c": m.color } as React.CSSProperties}
                    aria-label={`${m.name} on ${m.linkLabel} (opens in a new tab)`}
                  >
                    {m.linkLabel} <ArrowUpRight size={14} />
                  </a>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
