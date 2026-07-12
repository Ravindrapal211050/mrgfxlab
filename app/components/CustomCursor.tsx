"use client";

import { useEffect, useRef } from "react";

const TRAIL_LEN = 14;

/* hue-shift the trail from cyan→blue→purple toward the tail */
const trailColor = (i: number) => {
  const t = i / TRAIL_LEN;
  const r = Math.round(t * 120);
  const g = Math.round(180 - t * 120);
  const b = 255;
  return `rgb(${r},${g},${b})`;
};

export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    document.body.style.cursor = "none";

    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -300, my = -300;
    let rx = -300, ry = -300;
    let isHover = false;
    let raf: number;

    const trail: { x: number; y: number }[] = Array.from(
      { length: TRAIL_LEN }, () => ({ x: -300, y: -300 })
    );

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      document.documentElement.style.setProperty("--cx", `${mx}px`);
      document.documentElement.style.setProperty("--cy", `${my}px`);
    };

    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement("div");
      ripple.className = "cursor-ripple";
      ripple.style.left = e.clientX + "px";
      ripple.style.top  = e.clientY + "px";
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    };

    const enterHover = () => {
      isHover = true;
      ring.classList.add("cursor-ring-hover");
      dot.classList.add("cursor-dot-hover");
    };
    const leaveHover = () => {
      isHover = false;
      ring.classList.remove("cursor-ring-hover");
      dot.classList.remove("cursor-dot-hover");
    };

    const bindHovers = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach(el => {
        el.addEventListener("mouseenter", enterHover);
        el.addEventListener("mouseleave", leaveHover);
      });
    };
    bindHovers();

    const loop = () => {
      /* dot: instant follow + scale on hover */
      const dotScale = isHover ? 0.45 : 1;
      dot.style.transform = `translate(${mx - 5}px, ${my - 5}px) scale(${dotScale})`;

      /* ring: lerp spring */
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      const rSize = isHover ? 54 : 36;
      ring.style.transform = `translate(${rx - rSize / 2}px, ${ry - rSize / 2}px)`;
      ring.style.width  = rSize + "px";
      ring.style.height = rSize + "px";

      /* trail: shift history */
      trail.unshift({ x: mx, y: my });
      trail.length = TRAIL_LEN;
      trailRef.current.forEach((el, i) => {
        const t = trail[i];
        if (!t) return;
        const frac = 1 - i / TRAIL_LEN;
        const alpha = frac * 0.6;
        const size  = frac * 6 + 1;
        el.style.transform       = `translate(${t.x - size / 2}px, ${t.y - size / 2}px)`;
        el.style.width           = size + "px";
        el.style.height          = size + "px";
        el.style.opacity         = String(alpha);
        el.style.backgroundColor = trailColor(i);
        el.style.boxShadow       = `0 0 ${size * 2}px ${trailColor(i)}`;
      });

      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      <div className="cursor-spotlight" aria-hidden="true" />

      {Array.from({ length: TRAIL_LEN }).map((_, i) => (
        <div
          key={i}
          aria-hidden="true"
          ref={el => { if (el) trailRef.current[i] = el; }}
          className="cursor-trail"
        />
      ))}

      <div ref={ringRef}  aria-hidden="true" className="cursor-ring" />
      <div ref={dotRef}   aria-hidden="true" className="cursor-dot"  />
    </>
  );
}
