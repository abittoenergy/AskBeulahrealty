import Link from "next/link";
import type { Metadata } from "next";
import { naira } from "@/lib/consultants";
import { getAdminConsultants, getAdminLeads, getAdminStats } from "@/lib/queries";
import { Card, EmptyState, LeadBadge, PageHeader, StatCard, formatDate } from "@/components/ui";
import { ConsultantActions } from "@/components/admin/ConsultantActions";

export const metadata: Metadata = { title: "Overview" };

export default async function AdminOverview() {
  const [stats, pending, recent] = await Promise.all([
    getAdminStats(),
    getAdminConsultants("pending_approval", 1),
    getAdminLeads({ page: 1 }),
  ]);

  return (
    <>
      <PageHeader title="Overview" description="Consultants, leads and commissions at a glance." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Consultants"
          value={stats.consultants.active}
          hint={`${stats.consultants.pending_approval} awaiting approval`}
          tone="plum"
        />
        <StatCard label="Leads" value={stats.leadTotal} hint={`${stats.leads.new} new`} />
        <StatCard label="Sales closed" value={stats.leads.sold} hint={naira(stats.money.sales)} />
        <StatCard
          label="Commission due"
          value={naira(stats.money.pending)}
          hint={`${naira(stats.money.paid)} paid so far`}
          tone="gold"
        />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <Card
          title="Awaiting approval"
          action={
            <Link href="/admin/consultants?status=pending_approval" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
              View all
            </Link>
          }
        >
          {pending.items.length === 0 ? (
            <EmptyState title="All caught up" text="New consultants who confirm their email will show up here." />
          ) : (
            <ul className="-my-2 divide-y divide-plum-100">
              {pending.items.slice(0, 5).map((c) => (
                <li key={String(c._id)} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{c.name}</p>
                    <p className="truncate text-sm text-ink/60">
                      {c.email} · {c.phone}
                    </p>
                  </div>
                  <ConsultantActions id={String(c._id)} status={c.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card
          title="Latest leads"
          action={
            <Link href="/admin/leads" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
              View all
            </Link>
          }
        >
          {recent.items.length === 0 ? (
            <EmptyState title="No leads yet" text="Enquiries from the website and from consultants land here." />
          ) : (
            <ul className="-my-2 divide-y divide-plum-100">
              {recent.items.slice(0, 5).map((l) => (
                <li key={String(l._id)} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{l.name}</p>
                    <p className="truncate text-sm text-ink/60">
                      {l.consultant ? `via ${l.consultant.name}` : "Direct enquiry"} · {formatDate(l.createdAt)}
                    </p>
                  </div>
                  <LeadBadge status={l.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
