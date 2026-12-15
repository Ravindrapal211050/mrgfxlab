"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/app/lib/theme";

export default function ThemeToggle() {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-surface text-text transition-transform hover:rotate-12"
      aria-label={`Switch to ${next} theme`}
      title={next === "light" ? "Light mode" : "Dark mode"}
    >
      {theme === "dark" ? <Sun size={17} className="text-sun" /> : <Moon size={17} className="text-primary" />}
    </button>
  );
}
