"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * 3D tilt + spotlight on hover. Writes CSS variables directly (no re-render).
 * Touch devices get a plain card.
 */
export default function TiltCard({
  children,
  className = "",
  style,
  max = 10,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    ref.current.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
    ref.current.style.setProperty("--mx", `${x * 100}%`);
    ref.current.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/tilt overflow-hidden ${className}`}
      style={{
        ...style,
        transform: "perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))",
        transition: "transform 0.25s ease-out",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{ background: "radial-gradient(380px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--c, var(--primary)) 18%, transparent), transparent 60%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
