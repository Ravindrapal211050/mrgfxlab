"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "mrgfx-theme";

/**
 * Runs before first paint (inlined in <head>). Every visit opens in dark.
 * A switch to light lasts only for the current tab (sessionStorage), and any
 * choice saved by older versions in localStorage is cleared.
 */
export const THEME_INIT_SCRIPT = `(function(){try{localStorage.removeItem('${THEME_KEY}');if(sessionStorage.getItem('${THEME_KEY}')==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}})()`;

function read(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    sessionStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}
