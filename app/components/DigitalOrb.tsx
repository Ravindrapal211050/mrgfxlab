"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

/* ── Service nodes that orbit the central sphere ─── */
const ORBIT_SVCS = [
  { name: "Web Dev",   color: "#00b2ff", r: 2.1, yo:  0.10 },
  { name: "Software",  color: "#00dd77", r: 2.1, yo:  0.35 },
  { name: "Video",     color: "#aa22ff", r: 2.1, yo: -0.25 },
  { name: "Design",    color: "#ff1177", r: 2.1, yo:  0.15 },
  { name: "Paid Ads",  color: "#ff8800", r: 2.1, yo: -0.30 },
  { name: "SEO & AI",  color: "#00ffcc", r: 2.1, yo: -0.05 },
];

/* ── Central glowing sphere ── */
function CoreOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.14;
      meshRef.current.rotation.z = t * 0.05;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.09;
      wireRef.current.rotation.x =  t * 0.06;
    }
    if (haloRef.current) {
      const pulse = 0.96 + Math.sin(t * 1.2) * 0.04;
      haloRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* inner core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.06, 64, 64]} />
        <meshStandardMaterial
          color="#001840"
          emissive="#004fa3"
          emissiveIntensity={0.55}
          metalness={0.96}
          roughness={0.06}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* wireframe lattice */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.08, 18, 18]} />
        <meshBasicMaterial color="#00b2ff" wireframe transparent opacity={0.11} />
      </mesh>

      {/* pulsing outer halo */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[1.22, 32, 32]} />
        <meshBasicMaterial color="#00b2ff" transparent opacity={0.038} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

/* ── Three rotating orbit rings ── */
function OrbRings() {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (r1.current) { r1.current.rotation.x = t * 0.40; r1.current.rotation.z = t * 0.22; }
    if (r2.current) { r2.current.rotation.y = t * 0.32; r2.current.rotation.x = -t * 0.19; }
    if (r3.current) { r3.current.rotation.z = t * 0.26; r3.current.rotation.y = t * 0.34; }
  });

  return (
    <>
      <mesh ref={r1}><torusGeometry args={[1.92, 0.013, 8, 100]} /><meshBasicMaterial color="#00b2ff" transparent opacity={0.38} /></mesh>
      <mesh ref={r2}><torusGeometry args={[2.42, 0.009, 8, 100]} /><meshBasicMaterial color="#aa22ff" transparent opacity={0.28} /></mesh>
      <mesh ref={r3}><torusGeometry args={[1.62, 0.008, 8, 100]} /><meshBasicMaterial color="#00ffcc" transparent opacity={0.22} /></mesh>
    </>
  );
}

/* ── Ambient particle cloud ── */
function Particles() {
  const ref = useRef<THREE.Points>(null);

  const geo = useMemo(() => {
    const count = 180;
    const pos   = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 2.7 + Math.random() * 1.5;
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.032;
    ref.current.rotation.x = t * 0.018;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.026} color="#00b2ff" transparent opacity={0.40} sizeAttenuation />
    </points>
  );
}

/* ── Service nodes orbiting the sphere ── */
function ServiceNodes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.20;
  });

  return (
    <group ref={groupRef}>
      {ORBIT_SVCS.map((svc, i) => {
        const angle = (i / ORBIT_SVCS.length) * Math.PI * 2;
        const x = Math.cos(angle) * svc.r;
        const z = Math.sin(angle) * svc.r;
        return (
          <group key={svc.name} position={[x, svc.yo, z]}>
            {/* glowing node dot */}
            <mesh>
              <sphereGeometry args={[0.10, 16, 16]} />
              <meshStandardMaterial color={svc.color} emissive={svc.color} emissiveIntensity={1.4} />
            </mesh>
            {/* HTML label — no pointer events */}
            <Html center distanceFactor={7} style={{ pointerEvents: "none" }}>
              <div
                style={{
                  background: "rgba(4,8,22,0.88)",
                  border: `1px solid ${svc.color}55`,
                  borderRadius: 7,
                  padding: "2px 9px",
                  color: svc.color,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  backdropFilter: "blur(8px)",
                  boxShadow: `0 0 10px ${svc.color}44`,
                  fontFamily: "Inter, sans-serif",
                  cursor: "none",
                }}
              >
                {svc.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

/* ── Root scene — groups everything + mouse parallax ── */
function Scene() {
  const groupRef  = useRef<THREE.Group>(null);
  const baseRotY  = useRef(0);
  const { mouse } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    baseRotY.current += 0.0028;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      baseRotY.current + mouse.x * 0.28,
      0.04,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.18,
      0.04,
    );
    groupRef.current.position.y = Math.sin(t * 0.65) * 0.10;
  });

  return (
    <group ref={groupRef}>
      <CoreOrb />
      <OrbRings />
      <ServiceNodes />
      <Particles />
    </group>
  );
}

/* ── Canvas export ── */
export default function DigitalOrb() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.4, 5.4], fov: 52 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.18} color="#7ab8ff" />
      <pointLight position={[ 4,  3,  5]} intensity={4.2} color="#00b2ff" />
      <pointLight position={[-4, -3,  2]} intensity={2.6} color="#aa22ff" />
      <pointLight position={[ 0,  5, -3]} intensity={1.8} color="#00ffcc" />
      <pointLight position={[ 3, -4,  2]} intensity={1.2} color="#ff8800" />
      <Scene />
    </Canvas>
  );
}
