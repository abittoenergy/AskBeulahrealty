import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "../db";
import { User } from "../models/User";
import { readSession } from "./session";
import type { UserRole, UserStatus } from "../constants";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  referralCode: string;
};

/**
 * Data Access Layer: the one place that turns a cookie into a user.
 * It always re-reads the user from the database, so suspending someone
 * takes effect immediately instead of when their cookie expires.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const session = await readSession();
  if (!session) return null;

  await connectDB();
  const user = await User.findById(session.sub).lean();
  if (!user || user.role !== session.role) return null;
  if (user.status === "unverified") return null;

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    phone: user.phone ?? "",
    role: user.role,
    status: user.status,
    referralCode: user.referralCode ?? "",
  };
});

export async function requireConsultant(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");
  if (user.role === "admin") redirect("/admin");
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/portal");
  if (user.status !== "active") redirect("/admin/login");
  return user;
}

/** For server actions: returns the active user or throws. Never trust the client. */
export async function assertActive(role: UserRole): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user || user.role !== role || user.status !== "active") {
    throw new Error("Not authorised");
  }
  return user;
}
