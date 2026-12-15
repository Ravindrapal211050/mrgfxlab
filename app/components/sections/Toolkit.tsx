import { TOOLKIT, type Tool } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/* Brand icons come from one cached sprite (public/toolkit.svg, built by
 * scripts/build-toolkit-sprite.mjs) so they add nothing to the page HTML. */
function ToolChip({ tool }: { tool: Tool }) {
  return (
    <li className="group inline-flex items-center gap-2 rounded-full border-2 border-line-strong bg-surface py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-muted transition-colors hover:border-ink hover:text-text">
      {tool.icon ? (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-surface-2">
          <svg width={15} height={15} aria-hidden="true" className="text-muted transition-colors group-hover:text-text">
            <use href={`/toolkit.svg#${tool.icon}`} />
          </svg>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="grid h-7 w-7 place-items-center rounded-full border border-ink/40 font-display text-[10px] font-extrabold text-[#14112b]"
          style={{ background: tool.hex }}
        >
          {tool.mono}
        </span>
      )}
      {tool.name}
    </li>
  );
}

export default function Toolkit() {
  const total = TOOLKIT.reduce((n, g) => n + g.tools.length, 0);
  return (
    <section id="toolkit" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our toolkit"
          ghost="TOOLKIT"
          title={
            <>
              {total}+ pro tools, <span className="text-gradient">one creative crew.</span>
            </>
          }
          intro="Marketing, video editing, graphics, AI and engineering. We use the industry's best tools so you never have to pay for, learn or juggle them yourself."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {TOOLKIT.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 0.08} className={i === TOOLKIT.length - 1 ? "lg:col-span-2" : ""}>
              <div className="toon h-full p-6 md:p-8" style={{ "--c": group.color } as React.CSSProperties}>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink text-2xl"
                    style={{ background: group.color }}
                  >
                    {group.emoji}
                  </span>
                  <h3 className="font-display text-xl font-bold">{group.title}</h3>
                  <span className="ml-auto rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-xs font-bold" style={{ color: group.color }}>
                    {group.tools.length}
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} tools`}>
                  {group.tools.map((t) => (
                    <ToolChip key={t.name} tool={t} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-faint">Product names and logos are trademarks of their respective owners.</p>
      </div>
    </section>
  );
}
