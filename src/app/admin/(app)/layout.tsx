import { Suspense, type ReactNode } from "react";
import { DashboardShell, ShellSkeleton } from "@/components/dashboard/Shell";
import type { NavItem } from "@/components/dashboard/NavLinks";
import { requireStaff } from "@/lib/auth/dal";
import { can } from "@/lib/permissions";
import type { Permission } from "@/lib/constants";

type Entry = NavItem & { needs?: Permission | "admin" };

const NAV: Entry[] = [
  { href: "/admin", label: "Overview", icon: "dashboard", exact: true },
  { href: "/admin/consultants", label: "Consultants", icon: "consultants", needs: "consultants" },
  { href: "/admin/leads", label: "Leads", icon: "leads", needs: "leads" },
  { href: "/admin/commissions", label: "Commissions", icon: "commissions", needs: "commissions" },
  { href: "/admin/plans", label: "Price plans", icon: "plans", needs: "plans" },
  { href: "/admin/blog", label: "Blog", icon: "blog", needs: "blog" },
  { href: "/admin/feedback", label: "Client feedback", icon: "feedback", needs: "feedback" },
  { href: "/admin/staff", label: "Staff", icon: "staff", needs: "admin" },
  { href: "/admin/settings", label: "Settings", icon: "settings", needs: "admin" },
  { href: "/admin/account", label: "My account", icon: "profile" },
];

// Everything here depends on who is signed in, so it can't be prerendered or
// prefetched ahead of time. Opt out of instant-navigation validation.
export const instant = false;

export default function AdminAppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: ReactNode }) {
  const user = await requireStaff();
  const items = NAV.filter((n) => !n.needs || (n.needs === "admin" ? user.role === "admin" : can(user, n.needs))).map(
    ({ needs: _needs, ...item }) => {
      void _needs;
      return item;
    },
  );
  return (
    <DashboardShell items={items} user={user} badge={user.role === "admin" ? "Admin" : "Staff"}>
      {children}
    </DashboardShell>
  );
}
