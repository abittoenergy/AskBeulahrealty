import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "../db";
import { User } from "../models/User";
import { readSession } from "./session";
import type { Permission, UserRole, UserStatus } from "../constants";
import { can, isTeamRole } from "../permissions";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  referralCode: string;
  permissions: string[];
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
    permissions: user.permissions ?? [],
  };
});

export async function requireConsultant(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");
  if (isTeamRole(user.role)) redirect("/admin");
  return user;
}

/** Any signed-in, active admin or staff member. */
export async function requireStaff(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (!isTeamRole(user.role)) redirect("/portal");
  if (user.status !== "active") redirect("/admin/login");
  return user;
}

/** Admin-only pages (staff management, settings). Staff are sent back to the overview. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireStaff();
  if (user.role !== "admin") redirect("/admin");
  return user;
}

/** Pages that need a specific permission. */
export async function requirePermission(permission: Permission): Promise<SessionUser> {
  const user = await requireStaff();
  if (!can(user, permission)) redirect("/admin");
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

/** For server actions that need a specific permission (admins always pass). */
export async function assertPermission(permission: Permission): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user || user.status !== "active" || !can(user, permission)) throw new Error("Not authorised");
  return user;
}

/** For server actions open to any admin or staff member. */
export async function assertStaff(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user || user.status !== "active" || !isTeamRole(user.role)) throw new Error("Not authorised");
  return user;
}
