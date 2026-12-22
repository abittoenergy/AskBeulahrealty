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
