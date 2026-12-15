import { MARQUEE_ITEMS } from "@/app/lib/siteContent";

const STARS = ["var(--cyan)", "var(--pink)", "var(--lime)", "var(--sun)"];

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-track items-center" aria-hidden={hidden || undefined}>
      {MARQUEE_ITEMS.map((item, i) => (
        <li key={i} className="flex items-center gap-10 whitespace-nowrap">
          <span className={`font-display text-3xl md:text-5xl font-extrabold tracking-tight ${i % 2 ? "text-outline" : ""}`}>{item}</span>
          <svg viewBox="0 0 24 24" width={30} height={30} aria-hidden="true" className="spin-slow shrink-0">
            <path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z" fill={STARS[i % STARS.length]} stroke="var(--ink)" strokeWidth="1.2" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/* Two tilted ribbons crossing each other, like caution tape. */
export default function Marquee() {
  return (
    <section aria-label="What we do" className="relative overflow-hidden py-16 md:py-24">
      <div className="-rotate-2 border-y-2 border-ink bg-primary py-5 text-white">
        <div className="marquee">
          <Track />
          <Track hidden />
        </div>
      </div>
      <div className="relative -mt-4 rotate-2 border-y-2 border-ink bg-surface py-5">
        <div className="marquee marquee-reverse">
          <Track hidden />
          <Track hidden />
        </div>
      </div>
    </section>
  );
}
