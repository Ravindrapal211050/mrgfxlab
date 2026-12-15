/** Fixed blueprint grid + soft neon glows. Pure CSS, no JavaScript. */
export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-glow" style={{ width: 620, height: 620, left: "-12%", top: "-10%", background: "var(--primary)" }} />
      <div className="ambient-glow" style={{ width: 560, height: 560, right: "-14%", top: "25%", background: "var(--cyan)" }} />
      <div className="ambient-glow" style={{ width: 480, height: 480, left: "30%", bottom: "-20%", background: "var(--pink)", opacity: 0.18 }} />
    </div>
  );
}
