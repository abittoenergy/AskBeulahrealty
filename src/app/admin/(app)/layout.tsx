import { Suspense, type ReactNode } from "react";
import { DashboardShell, ShellSkeleton } from "@/components/dashboard/Shell";
import type { NavItem } from "@/components/dashboard/NavLinks";
import { requireAdmin } from "@/lib/auth/dal";

const NAV: NavItem[] = [
  { href: "/admin", label: "Overview", icon: "dashboard", exact: true },
  { href: "/admin/consultants", label: "Consultants", icon: "consultants" },
  { href: "/admin/leads", label: "Leads", icon: "leads" },
  { href: "/admin/commissions", label: "Commissions", icon: "commissions" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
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
  const user = await requireAdmin();
  return (
    <DashboardShell items={NAV} user={user} badge="Admin">
      {children}
    </DashboardShell>
  );
}
