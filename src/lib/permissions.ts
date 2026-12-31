import type { Permission, UserRole } from "./constants";

/** Admins can do everything. Staff can do what they were given. Consultants never reach admin tools. */
export function can(user: { role: UserRole; permissions?: string[] }, permission: Permission) {
  if (user.role === "admin") return true;
  return user.role === "staff" && (user.permissions ?? []).includes(permission);
}

export const isTeamRole = (role: UserRole) => role === "admin" || role === "staff";
