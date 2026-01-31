import "server-only";

import Redis from "ioredis";

const memoryStore = new Map<string, { count: number; resetAt: number }>();
let redisClient: Redis | null = null;

function getRedisClient() {
  if (!process.env.REDIS_URL) {
    return null;
  }
  if (!redisClient) {
    redisClient = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 2,
      enableOfflineQueue: false,
    });
  }
  return redisClient;
}

export async function rateLimit({
  key,
  max,
  windowMs,
}: {
  key: string;
  max: number;
  windowMs: number;
}) {
  const redis = getRedisClient();
  const now = Date.now();

  if (redis) {
    const redisKey = `rate:${key}`;
    const count = await redis.incr(redisKey);
    if (count === 1) {
      await redis.pexpire(redisKey, windowMs);
    }
    const ttl = await redis.pttl(redisKey);
    return {
      ok: count <= max,
      remaining: Math.max(0, max - count),
      resetAt: now + (ttl > 0 ? ttl : windowMs),
    };
  }

  const entry = memoryStore.get(key);
  if (!entry || now > entry.resetAt) {
    const next = { count: 1, resetAt: now + windowMs };
    memoryStore.set(key, next);
    return { ok: true, remaining: max - 1, resetAt: next.resetAt };
  }

  entry.count += 1;
  memoryStore.set(key, entry);
  return {
    ok: entry.count <= max,
    remaining: Math.max(0, max - entry.count),
    resetAt: entry.resetAt,
  };
}
