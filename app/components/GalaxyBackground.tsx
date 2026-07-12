"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number; y: number;
  size: number; opacity: number;
  twinkleSpeed: number; twinklePhase: number;
  r: number; g: number; b: number;
};

type Streak = {
  x: number; y: number;
  vx: number; vy: number;
  tailLen: number; life: number; maxLife: number;
};

const STAR_PALETTE = [
  [255, 255, 255],
  [180, 220, 255],
  [100, 180, 255],
  [0, 178, 255],
  [160, 210, 255],
  [220, 235, 255],
];

const NEBULAE = [
  { px: 0.10, py: 0.16, rx: 0.30, ry: 0.22, r: 0,  g: 55,  b: 160 },
  { px: 0.84, py: 0.10, rx: 0.22, ry: 0.17, r: 65,  g: 0,   b: 145 },
  { px: 0.50, py: 0.68, rx: 0.34, ry: 0.26, r: 0,   g: 40,  b: 150 },
  { px: 0.74, py: 0.74, rx: 0.20, ry: 0.18, r: 0,   g: 90,  b: 180 },
  { px: 0.18, py: 0.80, rx: 0.25, ry: 0.20, r: 55,  g: 0,   b: 125 },
  { px: 0.38, py: 0.30, rx: 0.16, ry: 0.13, r: 0,   g: 30,  b: 110 },
];

export default function GalaxyBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    let raf: number;
    let t = 0;
    let frame = 0;

    /* ── size ── */
    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width  = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();
    window.addEventListener("resize", setSize);

    /* ── mouse parallax ── */
    let mx = 0.5, my = 0.5; // normalised 0-1
    const onMouse = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMouse);

    const vw = () => window.innerWidth;
    const vh = () => window.innerHeight;

    /* ── stars ── */
    const COUNT = Math.min(2200, Math.floor(vw() * vh() / 700));
    const stars: Star[] = Array.from({ length: COUNT }, () => {
      const [r, g, b] = STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)];
      return {
        x: Math.random() * vw(),
        y: Math.random() * vh(),
        size: Math.pow(Math.random(), 2.2) * 2.0 + 0.15,
        opacity: Math.random() * 0.65 + 0.3,
        twinkleSpeed: Math.random() * 0.7 + 0.2,
        twinklePhase: Math.random() * Math.PI * 2,
        r, g, b,
      };
    });

    /* ── shooting streaks ── */
    const streaks: Streak[] = [];
    const spawnStreak = () => {
      const ang = (Math.random() * 38 - 19) * (Math.PI / 180);
      const spd = Math.random() * 12 + 8;
      streaks.push({
        x: Math.random() * vw() * 0.75,
        y: Math.random() * vh() * 0.45,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 1.5,
        tailLen: Math.random() * 150 + 80,
        life: 0,
        maxLife: Math.random() * 55 + 32,
      });
    };

    /* ── draw loop ── */
    const draw = () => {
      t += 0.007;
      frame++;
      const w = vw(), h = vh();

      /* base */
      ctx.fillStyle = "#00000c";
      ctx.fillRect(0, 0, w, h);

      /* deep-space radial vignette */
      const vgr = ctx.createRadialGradient(w * .5, h * .35, 0, w * .5, h * .35, w * .9);
      vgr.addColorStop(0,   "rgba(3,8,32,0.95)");
      vgr.addColorStop(0.55,"rgba(1,3,14,0.55)");
      vgr.addColorStop(1,   "rgba(0,0,6,0)");
      ctx.fillStyle = vgr;
      ctx.fillRect(0, 0, w, h);

      /* nebulae */
      for (const n of NEBULAE) {
        const cx = n.px * w, cy = n.py * h;
        const rx = n.rx * w, ry = n.ry * h;
        const maxR = Math.max(rx, ry);
        const pulse = 0.033 + 0.009 * Math.sin(t * 0.38 + n.px * 5);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(rx / maxR, ry / maxR);
        const ng = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR);
        ng.addColorStop(0,    `rgba(${n.r},${n.g},${n.b},${pulse})`);
        ng.addColorStop(0.38, `rgba(${n.r},${n.g},${n.b},${(pulse * 0.48).toFixed(3)})`);
        ng.addColorStop(0.68, `rgba(${n.r},${n.g},${n.b},${(pulse * 0.14).toFixed(3)})`);
        ng.addColorStop(1,    `rgba(${n.r},${n.g},${n.b},0)`);
        ctx.fillStyle = ng;
        ctx.fillRect(-maxR, -maxR, maxR * 2, maxR * 2);
        ctx.restore();
      }

      /* galaxy core glow */
      const cp = 0.09 + 0.025 * Math.sin(t * 0.55);
      const cg = ctx.createRadialGradient(w*.5, h*.37, 0, w*.5, h*.37, Math.min(w,h)*.20);
      cg.addColorStop(0,   `rgba(130,185,255,${cp})`);
      cg.addColorStop(0.28,`rgba(55,115,255,${(cp*0.5).toFixed(3)})`);
      cg.addColorStop(0.65,`rgba(15,55,180,${(cp*0.17).toFixed(3)})`);
      cg.addColorStop(1,   "rgba(0,8,50,0)");
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, w, h);

      /* stars — with mouse parallax */
      const px = (mx - 0.5) * 22;
      const py = (my - 0.5) * 16;
      for (const s of stars) {
        const tw  = Math.sin(t * s.twinkleSpeed * 6.5 + s.twinklePhase);
        const a   = Math.max(0.08, s.opacity * (0.75 + 0.25 * tw));
        const sz  = s.size * (0.93 + 0.07 * tw);
        /* larger (closer) stars shift more */
        const ox  = px * s.size * 0.55;
        const oy  = py * s.size * 0.55;
        const sx  = s.x + ox;
        const sy  = s.y + oy;

        if (sz > 1.25) {
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, sz * 5.5);
          halo.addColorStop(0, `rgba(${s.r},${s.g},${s.b},${(a * 0.32).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${s.r},${s.g},${s.b},0)`);
          ctx.fillStyle = halo;
          ctx.fillRect(sx - sz*5.5, sy - sz*5.5, sz*11, sz*11);
        }

        ctx.beginPath();
        ctx.arc(sx, sy, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.r},${s.g},${s.b},${a.toFixed(3)})`;
        ctx.fill();
      }

      /* shooting streaks */
      if (frame % 85 === 0 && Math.random() > 0.22) spawnStreak();
      for (let i = streaks.length - 1; i >= 0; i--) {
        const s = streaks[i];
        s.x += s.vx; s.y += s.vy; s.life++;
        const prog = s.life / s.maxLife;
        if (prog >= 1) { streaks.splice(i, 1); continue; }
        const a = (1 - prog) * 0.95;
        const speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        const tx = s.x - (s.vx / speed) * s.tailLen;
        const ty = s.y - (s.vy / speed) * s.tailLen;
        const lg = ctx.createLinearGradient(tx, ty, s.x, s.y);
        lg.addColorStop(0,   "rgba(255,255,255,0)");
        lg.addColorStop(0.55,`rgba(180,225,255,${(a * 0.38).toFixed(3)})`);
        lg.addColorStop(1,   `rgba(255,255,255,${a.toFixed(3)})`);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        /* head glow */
        const hg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 6);
        hg.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`);
        hg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = hg;
        ctx.fillRect(s.x - 6, s.y - 6, 12, 12);
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
