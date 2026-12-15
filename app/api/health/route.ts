import { NextResponse } from "next/server";
import { getRedis } from "@/app/lib/server/redis";

/**
 * Health check for load balancers / uptime monitors.
 * 200 = instance healthy; `redis` reports the shared-state dependency.
 */
export async function GET() {
  const redis = getRedis();
  let redisStatus: "ok" | "disabled" | "error" = "disabled";
  if (redis) {
    try {
      redisStatus = (await redis.ping()) === "PONG" ? "ok" : "error";
    } catch {
      redisStatus = "error";
    }
  }
  return NextResponse.json(
    { status: "ok", redis: redisStatus, time: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
