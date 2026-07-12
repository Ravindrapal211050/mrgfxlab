"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [exiting, setExiting] = useState(false);
  const [gone,    setGone]    = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 2800);
    const t2 = setTimeout(() => setGone(true),    3600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div className={`loader-overlay${exiting ? " loader-exit" : ""}`} aria-hidden="true">

      {/* Subtle grid */}
      <div className="loader-grid" />

      {/* Expanding radar rings */}
      <div className="loader-rings-wrap">
        <div className="loader-ring-el" />
        <div className="loader-ring-el" />
        <div className="loader-ring-el" />
        <div className="loader-ring-el" />
      </div>

      {/* Ghost welcome text */}
      <div className="loader-welcome-bg">Welcome</div>

      {/* Center content */}
      <div className="loader-content">

        {/* Logo */}
        <div className="loader-logo-el">
          <div className="logo-wrapper" style={{ width: 88, height: 88 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="MrGFXLab" />
          </div>
        </div>

        {/* Brand name */}
        <div className="loader-brand-name">
          <span>MrGFXLab</span>&nbsp;Studio
        </div>

        {/* Tagline */}
        <div className="loader-tagline">Where code meets creativity.</div>

        {/* Progress bar */}
        <div className="loader-bar-outer">
          <div className="loader-bar-inner" />
        </div>

      </div>
    </div>
  );
}
