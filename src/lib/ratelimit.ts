import "server-only";
import { headers } from "next/headers";

/**
 * Small in-memory limiter to slow down password guessing and form spam.
 * It is per server instance. On a multi-instance or serverless deployment,
 * swap this for a shared store (e.g. Upstash Redis) if you need strict limits.
 */
const hits = new Map<string, number[]>();

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";
}

export async function rateLimit(scope: string, limit: number, windowMs: number, extra = "") {
  const key = `${scope}:${await clientIp()}:${extra}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}
