"use client";

/**
 * Hero 3D scene: "Bit", a toon-shaded cartoon robot, hovering among
 * outlined 3D tech icons (one per service). Everything is procedural, with
 * no model downloads.
 *
 * Scroll progress (0..1):
 *   0.00–0.30  Imagine: Bit waves, icons orbit loosely
 *   0.30–0.65  Build:   icons snap into a tidy grid behind Bit
 *   0.65–1.00  Launch:  jet flames up and everything lifts off
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Outlines, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import type { Theme } from "@/app/lib/theme";

type SceneProps = { progress: MotionValue<number>; theme: Theme; mobile: boolean };
type Props = SceneProps & { active: boolean; reduced: boolean; onReady?: () => void };

const PALETTE = {
  dark: {
    ink: "#0c0a1d",
    body: "#8b5cf6",
    head: "#f4f2ff",
    visor: "#1a1640",
    eye: "#22d3ee",
    cyan: "#22d3ee",
    pink: "#f472b6",
    lime: "#a3e635",
    sun: "#facc15",
    orange: "#fb923c",
    violet: "#8b5cf6",
    grid: "#8b5cf6",
  },
  light: {
    ink: "#14112b",
    body: "#7c3aed",
    head: "#ffffff",
    visor: "#1a1640",
    eye: "#22d3ee",
    cyan: "#06b6d4",
    pink: "#ec4899",
    lime: "#84cc16",
    sun: "#facc15",
    orange: "#f97316",
    violet: "#7c3aed",
    grid: "#7c3aed",
  },
} as const;
type Pal = (typeof PALETTE)["dark"] | (typeof PALETTE)["light"];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const damp = (cur: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(cur, target, 1 - Math.exp(-lambda * dt));

const LOOK = new THREE.Vector3();
const OUTLINE = 0.04;

/* 3-step gradient: the classic cel-shading look */
function makeToonGradient() {
  const data = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function Toon({ color, gradient }: { color: string; gradient: THREE.Texture }) {
  return <meshToonMaterial color={color} gradientMap={gradient} />;
}

/* ── Bit the robot ───────────────────────────────────────── */
function Robot({ progress, pal, gradient }: { progress: MotionValue<number>; pal: Pal; gradient: THREE.Texture }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const flame = useRef<THREE.Group>(null);
  const antenna = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = progress.get();
    const build = smooth(0.28, 0.5, p);
    const launch = smooth(0.68, 1, p);
    if (!root.current) return;

    root.current.position.y = damp(root.current.position.y, Math.sin(t * 1.6) * 0.15 + launch * 4.2, 4, dt);
    root.current.rotation.y = damp(root.current.rotation.y, -0.45 + Math.sin(t * 0.5) * 0.12 + build * 0.45, 3, dt);
    root.current.rotation.z = damp(root.current.rotation.z, Math.sin(t * 1.1) * 0.04 - launch * 0.12, 3, dt);

    // Wave in phase 1, thumbs-up pose while building, arms back for launch.
    if (armR.current) {
      const wave = (1 - build) * (2.5 + Math.sin(t * 7) * 0.35);
      const pose = build * (1 - launch) * 1.4;
      armR.current.rotation.z = damp(armR.current.rotation.z, wave + pose + launch * 0.5, 8, dt);
    }
    if (armL.current) {
      armL.current.rotation.z = damp(armL.current.rotation.z, -0.25 - build * 0.9 * (1 - launch) - launch * 0.5, 6, dt);
    }
    if (head.current) {
      head.current.rotation.z = Math.sin(t * 1.3) * 0.06;
      head.current.rotation.x = damp(head.current.rotation.x, -launch * 0.35, 3, dt);
    }
    if (eyes.current) {
      const blink = t % 3.6 < 0.12 ? 0.1 : 1;
      eyes.current.scale.y = damp(eyes.current.scale.y, blink * (1 + build * 0.25), 30, dt);
      eyes.current.position.x = state.pointer.x * 0.08;
      eyes.current.position.y = 0.05 + state.pointer.y * 0.05;
    }
    if (antenna.current) antenna.current.scale.setScalar(1 + Math.sin(t * 5) * 0.12);
    if (flame.current) {
      const f = 0.35 + launch * 1.6 + Math.sin(t * 40) * 0.06;
      flame.current.scale.set(1 + launch * 0.3, f, 1 + launch * 0.3);
    }
  });

  return (
    <group ref={root}>
      {/* Head */}
      <group ref={head} position-y={1.05}>
        <RoundedBox args={[1.55, 1.15, 1.15]} radius={0.32} smoothness={4}>
          <Toon color={pal.head} gradient={gradient} />
          <Outlines thickness={OUTLINE} color={pal.ink} />
        </RoundedBox>
        {/* Visor */}
        <RoundedBox args={[1.22, 0.72, 0.1]} radius={0.05} smoothness={3} position-z={0.56}>
          <meshBasicMaterial color={pal.visor} />
        </RoundedBox>
        <group ref={eyes} position-z={0.62}>
          {[-0.27, 0.27].map((x) => (
            <mesh key={x} position-x={x}>
              <capsuleGeometry args={[0.09, 0.16, 6, 12]} />
              <meshBasicMaterial color={pal.eye} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {/* Cheeks */}
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, -0.3, 0.55]} scale={[1, 0.6, 0.3]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color={pal.pink} />
          </mesh>
        ))}
        {/* Ears */}
        {[-0.82, 0.82].map((x) => (
          <mesh key={x} position-x={x} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.2, 0.2, 0.14, 24]} />
            <Toon color={pal.cyan} gradient={gradient} />
            <Outlines thickness={OUTLINE} color={pal.ink} />
          </mesh>
        ))}
        {/* Antenna */}
        <mesh position-y={0.75}>
          <cylinderGeometry args={[0.035, 0.035, 0.4, 12]} />
          <meshBasicMaterial color={pal.ink} />
        </mesh>
        <mesh ref={antenna} position-y={1.0}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshBasicMaterial color={pal.pink} toneMapped={false} />
          <Outlines thickness={OUTLINE} color={pal.ink} />
        </mesh>
      </group>

      {/* Body */}
      <RoundedBox args={[1.15, 1.0, 0.9]} radius={0.3} smoothness={4} position-y={-0.15}>
        <Toon color={pal.body} gradient={gradient} />
        <Outlines thickness={OUTLINE} color={pal.ink} />
      </RoundedBox>
      {/* Chest light */}
      <mesh position={[0, -0.05, 0.46]}>
        <circleGeometry args={[0.16, 32]} />
        <meshBasicMaterial color={pal.lime} toneMapped={false} />
      </mesh>

      {/* Arms: pivot at the shoulder */}
      {[
        { ref: armR, x: 0.66 },
        { ref: armL, x: -0.66 },
      ].map(({ ref, x }) => (
        <group key={x} ref={ref} position={[x, 0.15, 0]}>
          <mesh position-y={-0.38}>
            <capsuleGeometry args={[0.12, 0.45, 6, 12]} />
            <Toon color={pal.body} gradient={gradient} />
            <Outlines thickness={OUTLINE} color={pal.ink} />
          </mesh>
          <mesh position-y={-0.78}>
            <sphereGeometry args={[0.17, 20, 20]} />
            <Toon color={pal.head} gradient={gradient} />
            <Outlines thickness={OUTLINE} color={pal.ink} />
          </mesh>
        </group>
      ))}

      {/* Jet + flame */}
      <mesh position-y={-0.78}>
        <cylinderGeometry args={[0.26, 0.18, 0.22, 24]} />
        <Toon color={pal.head} gradient={gradient} />
        <Outlines thickness={OUTLINE} color={pal.ink} />
      </mesh>
      <group ref={flame} position-y={-0.9}>
        <mesh position-y={-0.45} rotation-x={Math.PI}>
          <coneGeometry args={[0.22, 0.9, 20]} />
          <meshBasicMaterial color={pal.orange} toneMapped={false} />
        </mesh>
        <mesh position-y={-0.32} rotation-x={Math.PI}>
          <coneGeometry args={[0.12, 0.55, 16]} />
          <meshBasicMaterial color={pal.sun} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ── Floating tech icons (one per service) ───────────────────────── */
function Gear({ color, gradient, ink }: { color: string; gradient: THREE.Texture; ink: string }) {
  return (
    <group>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.32, 0.32, 0.18, 24]} />
        <Toon color={color} gradient={gradient} />
        <Outlines thickness={0.03} color={ink} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} rotation-z={(i / 8) * Math.PI * 2}>
          <boxGeometry args={[0.14, 0.86, 0.16]} />
          <Toon color={color} gradient={gradient} />
          <Outlines thickness={0.03} color={ink} />
        </mesh>
      ))}
    </group>
  );
}

function Icon({ kind, pal, gradient }: { kind: string; pal: Pal; gradient: THREE.Texture }) {
  const ink = pal.ink;
  switch (kind) {
    case "code": // web: a "</>" cube
      return (
        <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.16} smoothness={3}>
          <Toon color={pal.cyan} gradient={gradient} />
          <Outlines thickness={0.03} color={ink} />
        </RoundedBox>
      );
    case "gear": // software
      return <Gear color={pal.violet} gradient={gradient} ink={ink} />;
    case "play": // video
      return (
        <group>
          <RoundedBox args={[1.0, 0.7, 0.2]} radius={0.12} smoothness={3}>
            <Toon color={pal.pink} gradient={gradient} />
            <Outlines thickness={0.03} color={ink} />
          </RoundedBox>
          <mesh position-z={0.12} rotation-z={-Math.PI / 2}>
            <circleGeometry args={[0.2, 3]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      );
    case "pen": // design: a diamond gem
      return (
        <mesh>
          <octahedronGeometry args={[0.5, 0]} />
          <Toon color={pal.sun} gradient={gradient} />
          <Outlines thickness={0.03} color={ink} />
        </mesh>
      );
    case "chart": // ads: rising bars
      return (
        <group position-y={-0.3}>
          {[0.35, 0.6, 0.95].map((h, i) => (
            <RoundedBox key={i} args={[0.22, h, 0.22]} radius={0.06} smoothness={2} position={[(i - 1) * 0.3, h / 2, 0]}>
              <Toon color={pal.orange} gradient={gradient} />
              <Outlines thickness={0.03} color={ink} />
            </RoundedBox>
          ))}
        </group>
      );
    default: // automation: a ringed planet
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.36, 24, 24]} />
            <Toon color={pal.lime} gradient={gradient} />
            <Outlines thickness={0.03} color={ink} />
          </mesh>
          <mesh rotation-x={1.2}>
            <torusGeometry args={[0.6, 0.05, 10, 48]} />
            <Toon color={pal.head} gradient={gradient} />
            <Outlines thickness={0.02} color={ink} />
          </mesh>
        </group>
      );
  }
}

const ICONS = ["code", "gear", "play", "pen", "chart", "planet"];

function FloatingIcons({ progress, pal, gradient }: { progress: MotionValue<number>; pal: Pal; gradient: THREE.Texture }) {
  const refs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = progress.get();
    const build = smooth(0.28, 0.5, p);
    const launch = smooth(0.68, 1, p);
    refs.current.forEach((g, i) => {
      if (!g) return;
      // Loose orbit
      const a = (i / ICONS.length) * Math.PI * 2 + t * 0.25;
      const r = 3.1 + (i % 2) * 0.5;
      const ox = Math.cos(a) * r;
      const oy = 0.4 + Math.sin(t * 1.2 + i) * 0.35 + ((i % 3) - 1) * 0.9;
      const oz = Math.sin(a) * 1.3 - 1.4;
      // Tidy grid behind the robot
      // Two columns of three, flanking the robot
      const gx = (i % 2 ? 1 : -1) * 2.3;
      const gy = 1.9 - Math.floor(i / 2) * 1.5 + Math.sin(t * 2 + i) * 0.05;
      const gz = -0.6;
      const x = THREE.MathUtils.lerp(ox, gx, build);
      const y = THREE.MathUtils.lerp(oy, gy, build) + launch * (3 + i * 0.7);
      const z = THREE.MathUtils.lerp(oz, gz, build);
      g.position.set(damp(g.position.x, x, 5, dt), damp(g.position.y, y, 5, dt), damp(g.position.z, z, 5, dt));
      g.rotation.y += dt * (0.6 + i * 0.1) * (1 - build * 0.8);
      g.rotation.x = damp(g.rotation.x, (1 - build) * Math.sin(t + i) * 0.4, 4, dt);
      const s = 0.85 + build * 0.15;
      g.scale.setScalar(damp(g.scale.x, s, 5, dt));
    });
  });

  return (
    <>
      {ICONS.map((kind, i) => (
        <group key={kind} ref={(el) => { refs.current[i] = el; }}>
          <Icon kind={kind} pal={pal} gradient={gradient} />
        </group>
      ))}
    </>
  );
}

/* ── Cartoon sparkles ─────────────────────────────────────── */
function makeStarGeometry() {
  const s = new THREE.Shape();
  const pts = 4;
  for (let i = 0; i <= pts * 2; i++) {
    const a = (i / (pts * 2)) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 === 0 ? 1 : 0.32;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  return new THREE.ShapeGeometry(s);
}

const SPARKLES = Array.from({ length: 22 }, (_, i) => {
  const a = i * 2.39996; // golden angle: an even scatter without randomness
  const r = 3.2 + (i % 5) * 0.9;
  return { x: Math.cos(a) * r, y: ((i * 37) % 11) / 11 * 5.5 - 2, z: Math.sin(a) * r * 0.5 - 1.5, s: 0.07 + (i % 4) * 0.035, phase: i };
});

function Sparkles({ pal }: { pal: Pal }) {
  const geo = useMemo(() => makeStarGeometry(), []);
  useEffect(() => () => geo.dispose(), [geo]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const colors = [pal.sun, pal.cyan, pal.pink, pal.lime];
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const k = SPARKLES[i];
      m.scale.setScalar(k.s * (0.6 + Math.abs(Math.sin(t * 1.5 + k.phase)) * 0.7));
      m.quaternion.copy(state.camera.quaternion);
    });
  });
  return (
    <>
      {SPARKLES.map((k, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} geometry={geo} position={[k.x, k.y, k.z]}>
          <meshBasicMaterial color={colors[i % colors.length]} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

/* ── Neon floor grid ──────────────────────────────────────── */
function Floor({ pal, theme }: { pal: Pal; theme: Theme }) {
  const ref = useRef<THREE.GridHelper>(null);
  useEffect(() => {
    const m = ref.current?.material as THREE.Material | undefined;
    if (m) {
      m.transparent = true;
      m.opacity = theme === "dark" ? 0.35 : 0.25;
    }
  }, [theme]);
  return <gridHelper ref={ref} args={[40, 40, pal.grid, pal.grid]} position-y={-2.4} />;
}

/* ── Camera rig + layout ─────────────────────────────────── */
function Rig({ progress, mobile, children }: { progress: MotionValue<number>; mobile: boolean; children: React.ReactNode }) {
  const root = useRef<THREE.Group>(null);
  const size = useThree((s) => s.size);
  const wide = size.width / size.height > 1.1;

  useFrame((state, dt) => {
    const { camera } = state;
    const p = progress.get();
    const launch = smooth(0.68, 1, p);
    camera.position.x = damp(camera.position.x, Math.sin(p * Math.PI) * 1.2, 3, dt);
    camera.position.y = damp(camera.position.y, 1.1 + p * 0.8, 3, dt);
    camera.position.z = damp(camera.position.z, mobile ? 11 : 8.6, 3, dt);
    camera.lookAt(LOOK.set(0, 0.4 + launch * 2.2, 0));

    if (root.current) {
      root.current.position.x = damp(root.current.position.x, wide ? 2.6 : 0, 3, dt);
      root.current.position.y = damp(root.current.position.y, wide ? 0 : 1.6, 3, dt);
      root.current.rotation.y = damp(root.current.rotation.y, state.pointer.x * 0.3, 2, dt);
      root.current.rotation.x = damp(root.current.rotation.x, -state.pointer.y * 0.08, 2, dt);
    }
  });

  return <group ref={root}>{children}</group>;
}

function Scene({ progress, theme, mobile }: SceneProps) {
  const gradient = useMemo(() => makeToonGradient(), []);
  useEffect(() => () => gradient.dispose(), [gradient]);
  const pal = PALETTE[theme];
  return (
    <>
      <ambientLight intensity={theme === "dark" ? 1.2 : 1.6} />
      <directionalLight position={[3, 5, 6]} intensity={2.4} />
      <directionalLight position={[-4, 2, -3]} intensity={0.8} color={pal.cyan} />
      <Rig progress={progress} mobile={mobile}>
        <Robot progress={progress} pal={pal} gradient={gradient} />
        <FloatingIcons progress={progress} pal={pal} gradient={gradient} />
        <Sparkles pal={pal} />
      </Rig>
      <Floor pal={pal} theme={theme} />
    </>
  );
}

export default function ToonScene({ progress, theme, mobile, active, reduced, onReady }: Props) {
  // Adaptive resolution: start sharp, step down if the device can't hold the frame rate.
  const max = mobile ? 1.5 : 1.75;
  const [dpr, setDpr] = useState(max);
  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 1.1, 8.6], fov: mobile ? 52 : 40, near: 0.1, far: 80 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(max)} flipflops={3} onFallback={() => setDpr(1)} />
      <Scene progress={progress} theme={theme} mobile={mobile} />
    </Canvas>
  );
}
