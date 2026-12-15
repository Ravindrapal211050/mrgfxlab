"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "mrgfx-theme";

/**
 * Runs before first paint (inlined in <head>): stored choice, else the
 * visitor's OS preference. Prevents a flash of the wrong theme.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})()`;

function read(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Follow OS changes live, unless the visitor picked a theme manually.
  const mq = matchMedia("(prefers-color-scheme: light)");
  const onOs = () => {
    if (!localStorage.getItem(THEME_KEY)) {
      document.documentElement.setAttribute("data-theme", mq.matches ? "light" : "dark");
    }
  };
  mq.addEventListener("change", onOs);
  return () => {
    obs.disconnect();
    mq.removeEventListener("change", onOs);
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}
