import "server-only";
import { createHash, randomBytes, randomInt } from "node:crypto";
import bcrypt from "bcryptjs";

export const hashPassword = (password: string) => bcrypt.hash(password, 12);
export const verifyPassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

/** A random URL-safe token to e-mail to a user, and the hash we store. */
export function createToken() {
  const token = randomBytes(32).toString("hex");
  return { token, hash: hashToken(token) };
}

export const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

// No 0/O/1/I so codes are easy to read out over a call.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function randomReferralCode(length = 7) {
  let out = "";
  for (let i = 0; i < length; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return out;
}

export const hoursFromNow = (h: number) => new Date(Date.now() + h * 3_600_000);
