import Link from "next/link";
import type { ReactNode } from "react";
import {
  LEAD_STATUS_LABELS,
  USER_STATUS_LABELS,
  type LeadStatus,
  type UserStatus,
} from "@/lib/constants";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-black uppercase tracking-tight text-plum-800 sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl font-medium text-ink/65">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  className = "",
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`border-2 border-plum-800 bg-white ${className}`}>
      {title && (
        <header className="flex items-center justify-between gap-4 border-b-2 border-plum-800 px-5 py-3.5">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-plum-800">{title}</h2>
          {action}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "plain",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "plain" | "plum" | "gold";
}) {
  const tones = {
    plain: "bg-white text-plum-800",
    plum: "bg-plum-800 text-white",
    gold: "bg-gold-400 text-plum-950",
  } as const;
  return (
    <div className={`border-2 border-plum-800 p-5 ${tones[tone]}`}>
      <p className="text-xs font-extrabold uppercase tracking-widest opacity-70">{label}</p>
      <p className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{value}</p>
      {hint && <p className="mt-1 text-sm font-medium opacity-70">{hint}</p>}
    </div>
  );
}

const LEAD_TONES: Record<LeadStatus, string> = {
  new: "bg-plum-100 text-plum-800",
  contacted: "bg-sky-100 text-sky-900",
  site_visit: "bg-amber-100 text-amber-900",
  negotiating: "bg-orange-100 text-orange-900",
  sold: "bg-emerald-100 text-emerald-900",
  lost: "bg-zinc-200 text-zinc-700",
};

const USER_TONES: Record<UserStatus, string> = {
  unverified: "bg-zinc-200 text-zinc-700",
  pending_approval: "bg-amber-100 text-amber-900",
  active: "bg-emerald-100 text-emerald-900",
  suspended: "bg-red-100 text-red-800",
};

const badge = "inline-block px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-wider";

export const LeadBadge = ({ status }: { status: LeadStatus }) => (
  <span className={`${badge} ${LEAD_TONES[status]}`}>{LEAD_STATUS_LABELS[status]}</span>
);

export const UserBadge = ({ status }: { status: UserStatus }) => (
  <span className={`${badge} ${USER_TONES[status]}`}>{USER_STATUS_LABELS[status]}</span>
);

export function CommissionBadge({ status }: { status: "none" | "pending" | "paid" }) {
  if (status === "none") return <span className="text-ink/35">-</span>;
  return (
    <span className={`${badge} ${status === "paid" ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>
      {status === "paid" ? "Paid" : "Pending"}
    </span>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="border-2 border-dashed border-plum-800/40 px-6 py-12 text-center">
      <p className="text-lg font-extrabold uppercase tracking-tight text-plum-800">{title}</p>
      {text && <p className="mx-auto mt-2 max-w-md font-medium text-ink/60">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Pagination({
  page,
  pages,
  basePath,
  params,
}: {
  page: number;
  pages: number;
  basePath: string;
  params: Record<string, string | undefined>;
}) {
  if (pages <= 1) return null;
  const href = (p: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
    q.set("page", String(p));
    return `${basePath}?${q.toString()}`;
  };
  const btn = "border-2 border-plum-800 px-4 py-2 text-xs font-extrabold uppercase tracking-widest";
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
      {page > 1 ? (
        <Link href={href(page - 1)} className={`${btn} text-plum-800 hover:bg-plum-800 hover:text-white`}>
          ← Previous
        </Link>
      ) : (
        <span />
      )}
      <span className="text-sm font-bold text-ink/60">
        Page {page} of {pages}
      </span>
      {page < pages ? (
        <Link href={href(page + 1)} className={`${btn} text-plum-800 hover:bg-plum-800 hover:text-white`}>
          Next →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function FilterTabs({
  basePath,
  active,
  tabs,
  param = "status",
}: {
  basePath: string;
  active: string;
  tabs: { value: string; label: string; count?: number }[];
  param?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {tabs.map((t) => {
        const on = active === t.value;
        return (
          <Link
            key={t.value || "all"}
            href={t.value ? `${basePath}?${param}=${t.value}` : basePath}
            className={`border-2 border-plum-800 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
              on ? "bg-plum-800 text-white" : "bg-white text-plum-800 hover:bg-plum-100"
            }`}
          >
            {t.label}
            {typeof t.count === "number" && <span className="ml-1.5 opacity-60">{t.count}</span>}
          </Link>
        );
      })}
    </div>
  );
}

export const th = "px-4 py-3 text-left text-[0.68rem] font-extrabold uppercase tracking-widest text-plum-800";
export const td = "px-4 py-3.5 align-top text-sm font-medium";

export function formatDate(d: Date | string | null | undefined) {
  if (!d) return "-";
  return new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(new Date(d));
}
