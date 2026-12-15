import { Plus } from "lucide-react";
import { FAQ } from "@/app/lib/siteContent";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/* Native <details>: accessible and works without JavaScript. */
export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            ghost="FAQ"
            title={
              <>
                Got questions? <span className="text-gradient">We got answers.</span>
              </>
            }
            intro="Can't find what you need? Drop us a message. We reply within one working day."
          />
        </div>
        <div className="grid gap-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="faq-item toon group overflow-hidden" name="faq">
                <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 text-left font-display text-lg font-semibold">
                  {f.q}
                  <span className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300"><Plus size={18} strokeWidth={2.6} /></span>
                </summary>
                <div className="faq-body">
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
