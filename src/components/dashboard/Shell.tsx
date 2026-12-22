import Link from "next/link";
import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";
import { logoutAction } from "@/app/portal/actions";
import { NavLinks, type NavItem } from "./NavLinks";

export function DashboardShell({
  items,
  user,
  badge,
  children,
}: {
  items: NavItem[];
  user: { name: string; email: string };
  badge: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="bg-plum-900 text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="flex items-center justify-between border-b-2 border-gold-400 px-5 py-4 lg:block lg:py-6">
          <Link href="/" aria-label="AskBeulah Realty website">
            <Logo />
          </Link>
          <p className="mt-0 bg-gold-400 px-2 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-plum-950 lg:mt-5 lg:inline-block">
            {badge}
          </p>
        </div>

        <div className="px-2 py-3 lg:py-5">
          <NavLinks items={items} />
        </div>

        <div className="hidden border-t border-plum-700 p-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
          <p className="truncate text-sm font-bold">{user.name}</p>
          <p className="truncate text-xs text-white/55">{user.email}</p>
          <form action={logoutAction} className="mt-4">
            <button className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gold-400 hover:text-white">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex items-center justify-between border-b-2 border-plum-800 bg-white px-5 py-3 lg:hidden">
          <p className="truncate text-sm font-bold text-plum-800">{user.name}</p>
          <form action={logoutAction}>
            <button className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-plum-700">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </form>
        </div>
        <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}

export function ShellSkeleton() {
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[17rem_1fr]" aria-busy="true">
      <div className="h-16 bg-plum-900 lg:h-auto" />
      <div className="px-8 py-10">
        <div className="h-9 w-64 animate-pulse bg-plum-100" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-28 animate-pulse border-2 border-plum-100 bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  badge,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  badge?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b-2 border-gold-400 bg-plum-900">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5">
          <Link href="/" aria-label="Back to AskBeulah Realty website">
            <Logo />
          </Link>
          <Link href="/" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-gold-400">
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-start justify-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-md">
          {badge && (
            <p className="mb-4 inline-block bg-gold-400 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-plum-950">
              {badge}
            </p>
          )}
          <h1 className="text-3xl font-black uppercase leading-tight tracking-tight text-plum-800 sm:text-4xl">
            {title}
          </h1>
          {subtitle && <p className="mt-3 font-medium text-ink/65">{subtitle}</p>}
          <div className="stamp mt-8 border-2 border-plum-950 bg-white p-6 sm:p-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm font-semibold text-ink/65">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
