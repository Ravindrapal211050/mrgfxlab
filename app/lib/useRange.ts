"use client";

import { transform, useTransform, type MotionValue } from "framer-motion";

/**
 * Like useTransform(mv, input, output), but through a JS function. This keeps
 * Framer Motion from offloading the mapping to a native ScrollTimeline, which
 * does not track sticky/pinned scroll sections reliably.
 */
export function useRange(mv: MotionValue<number>, input: number[], output: number[]) {
  const map = transform(input, output);
  return useTransform(mv, (v) => map(v));
}
