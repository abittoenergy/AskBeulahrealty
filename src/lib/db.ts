import "server-only";
import mongoose from "mongoose";
import { connection } from "next/server";
import { env } from "./env";

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

// Reuse the connection across hot reloads in dev and across invocations in serverless.
const globalCache = globalThis as unknown as { __mongoose?: Cache };
const cache: Cache = (globalCache.__mongoose ??= { conn: null, promise: null });

export async function connectDB() {
  // Database reads are request-time work. This keeps them out of prerendering,
  // where the driver's use of the current time would otherwise be flagged.
  await connection();
  return connectInternal();
}

/**
 * For public content read inside a "use cache" function (plans, blog, feedback).
 * Those reads are cached and refreshed on demand, so they must not wait for a request.
 */
export async function connectDBForCache() {
  return connectInternal();
}

async function connectInternal() {
  if (cache.conn) return cache.conn;
  cache.promise ??= mongoose.connect(env.mongoUri, {
    bufferCommands: false,
    serverSelectionTimeoutMS: 8000,
  });
  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }
  return cache.conn;
}
