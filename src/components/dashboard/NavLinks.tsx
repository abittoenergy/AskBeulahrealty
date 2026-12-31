"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CircleDollarSign,
  LayoutDashboard,
  MessageSquareQuote,
  Newspaper,
  Settings,
  Tags,
  UserCog,
  UserCircle,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

const ICONS = {
  dashboard: LayoutDashboard,
  leads: Users,
  profile: UserCircle,
  consultants: UsersRound,
  commissions: CircleDollarSign,
  settings: Settings,
  plans: Tags,
  blog: Newspaper,
  feedback: MessageSquareQuote,
  staff: UserCog,
} satisfies Record<string, LucideIcon>;

export type NavItem = { href: string; label: string; icon: keyof typeof ICONS; exact?: boolean };

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
      {items.map((item) => {
        const Icon = ICONS[item.icon];
        const active = item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 px-4 py-3 text-xs font-extrabold uppercase tracking-widest transition-colors ${
              active ? "bg-gold-400 text-plum-950" : "text-white/75 hover:bg-plum-800 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
