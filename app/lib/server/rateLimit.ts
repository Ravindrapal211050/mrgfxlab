import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { getRedis } from "./redis";

export type LimitResult = { success: boolean; reset: number };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

let limiter: Ratelimit | null | undefined;

function getLimiter(): Ratelimit | null {
  if (limiter !== undefined) return limiter;
  const redis = getRedis();
  limiter = redis
    ? new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
        prefix: "mrgfx:rl:contact",
        ephemeralCache: new Map(), // blocks hot abusers without a Redis round trip
        analytics: false,
      })
    : null;
  return limiter;
}

/* In-memory fallback: per instance only, used when Redis is not configured. */
const memory = new Map<string, number[]>();

function memoryLimit(key: string): LimitResult {
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQUESTS) {
    return { success: false, reset: hits[0] + WINDOW_MS };
  }
  hits.push(now);
  memory.set(key, hits);
  if (memory.size > 5000) memory.clear(); // bound memory use
  return { success: true, reset: now + WINDOW_MS };
}

export async function limitContact(ip: string): Promise<LimitResult> {
  const rl = getLimiter();
  if (!rl) return memoryLimit(ip);
  try {
    const { success, reset } = await rl.limit(ip);
    return { success, reset };
  } catch (err) {
    console.error("[rate-limit] redis unavailable, using memory", err);
    return memoryLimit(ip);
  }
}

/* Duplicate-submission lock: the same message is accepted once per window. */
const memoryLocks = new Map<string, number>();

export async function acquireOnce(key: string, ttlSeconds = 600): Promise<boolean> {
  const redis = getRedis();
  if (redis) {
    try {
      const ok = await redis.set(`mrgfx:once:${key}`, 1, { nx: true, ex: ttlSeconds });
      return ok === "OK";
    } catch (err) {
      console.error("[dedupe] redis unavailable, using memory", err);
    }
  }
  const now = Date.now();
  const until = memoryLocks.get(key);
  if (until && until > now) return false;
  memoryLocks.set(key, now + ttlSeconds * 1000);
  if (memoryLocks.size > 5000) memoryLocks.clear();
  return true;
}

export async function releaseOnce(key: string) {
  const redis = getRedis();
  memoryLocks.delete(key);
  if (redis) {
    try {
      await redis.del(`mrgfx:once:${key}`);
    } catch {
      /* lock simply expires */
    }
  }
}
