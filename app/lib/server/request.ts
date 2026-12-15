import "server-only";
import type { NextRequest } from "next/server";

/** Best-effort client IP, preferring headers set by the platform/load balancer. */
export function clientIp(req: NextRequest): string {
  const h = req.headers;
  return (
    h.get("x-nf-client-connection-ip") || // Netlify
    h.get("cf-connecting-ip") || // Cloudflare
    h.get("x-real-ip") || // Nginx
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/** Rejects cross-site POSTs: the Origin header must match the host serving the request. */
export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
