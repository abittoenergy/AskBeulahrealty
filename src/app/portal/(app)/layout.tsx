import { Suspense, type ReactNode } from "react";
import { Clock, ShieldOff } from "lucide-react";
import { DashboardShell, ShellSkeleton } from "@/components/dashboard/Shell";
import type { NavItem } from "@/components/dashboard/NavLinks";
import { requireConsultant } from "@/lib/auth/dal";
import { logoutAction } from "../actions";

const NAV: NavItem[] = [
  { href: "/portal", label: "Dashboard", icon: "dashboard", exact: true },
  { href: "/portal/leads", label: "My leads", icon: "leads" },
  { href: "/portal/profile", label: "Profile", icon: "profile" },
];

// Everything here depends on who is signed in, so it can't be prerendered or
// prefetched ahead of time. Opt out of instant-navigation validation.
export const instant = false;

export default function PortalAppLayout({ children }: { children: ReactNode }) {
  // Reading the session is request-time work, so it streams in behind a boundary.
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: ReactNode }) {
  const user = await requireConsultant();

  if (user.status !== "active") {
    return <StatusGate status={user.status} name={user.name} />;
  }

  return (
    <DashboardShell items={NAV} user={user} badge="Consultant">
      {children}
    </DashboardShell>
  );
}

function StatusGate({ status, name }: { status: string; name: string }) {
  const suspended = status === "suspended";
  const Icon = suspended ? ShieldOff : Clock;
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="stamp max-w-lg border-2 border-plum-950 bg-white p-8 text-center sm:p-10">
        <Icon className="mx-auto h-12 w-12 text-plum-700" />
        <h1 className="mt-5 text-2xl font-black uppercase tracking-tight text-plum-800">
          {suspended ? "Account suspended" : "Awaiting approval"}
        </h1>
        <p className="mt-3 font-medium leading-relaxed text-ink/70">
          {suspended
            ? `Hi ${name}, your consultant account is currently suspended. Please contact the AskBeulah Realty team if you think this is a mistake.`
            : `Thanks ${name}, your email is confirmed. A member of the AskBeulah Realty team is reviewing your account. We will email you as soon as it is approved.`}
        </p>
        <form action={logoutAction} className="mt-7">
          <button className="bg-plum-800 px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-plum-600">
            Log out
          </button>
        </form>
      </div>
    </main>
  );
}
