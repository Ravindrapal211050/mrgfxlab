import Reveal from "./Reveal";
import ParallaxWord from "./ParallaxWord";

type Props = {
  eyebrow: string;
  ghost?: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  compact?: boolean;
};

export default function SectionHeading({ eyebrow, ghost, title, intro, align = "left", compact = false }: Props) {
  const center = align === "center";
  return (
    <div className={`relative ${compact ? "mb-8 md:mb-10" : "mb-14 md:mb-20"} ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
      {ghost && <ParallaxWord word={ghost} center={center} />}
      <Reveal>
        <p className="eyebrow relative">{eyebrow}</p>
        <h2 className={`heading-lg relative ${compact ? "mt-4 !text-[clamp(1.9rem,3.6vw,3.1rem)]" : "mt-6"}`}>{title}</h2>
        {intro && <p className={`relative mt-6 text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""} max-w-2xl`}>{intro}</p>}
      </Reveal>
    </div>
  );
}
