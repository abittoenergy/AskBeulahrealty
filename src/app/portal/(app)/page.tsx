import Link from "next/link";
import type { Metadata } from "next";
import { requireConsultant } from "@/lib/auth/dal";
import { env } from "@/lib/env";
import { naira } from "@/lib/consultants";
import { getConsultantLeads, getConsultantStats } from "@/lib/queries";
import { Card, EmptyState, LeadBadge, PageHeader, StatCard, formatDate, td, th } from "@/components/ui";
import { ReferralCard } from "@/components/portal/ReferralCard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function PortalDashboard() {
  const user = await requireConsultant();
  const [stats, recent] = await Promise.all([
    getConsultantStats(user.id),
    getConsultantLeads(user.id, undefined, 1),
  ]);
  const link = `${env.appUrl}/?ref=${user.referralCode}`;

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(" ")[0]}`}
        description="Here is how your referrals are doing."
        action={
          <Link
            href="/portal/leads/new"
            className="bg-gold-400 px-6 py-3.5 text-center text-xs font-extrabold uppercase tracking-widest text-plum-950 hover:bg-gold-300"
          >
            + Add a lead
          </Link>
        }
      />

      <ReferralCard code={user.referralCode} link={link} />

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total leads" value={stats.total} />
        <StatCard label="In progress" value={stats.open} />
        <StatCard label="Sales" value={stats.sold} tone="plum" />
        <StatCard
          label="Commission"
          value={naira(stats.pending + stats.paid)}
          hint={`${naira(stats.paid)} paid · ${naira(stats.pending)} pending`}
          tone="gold"
        />
      </div>

      <Card
        title="Recent leads"
        className="mt-8"
        action={
          <Link href="/portal/leads" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
            View all
          </Link>
        }
      >
        {recent.items.length === 0 ? (
          <EmptyState
            title="No leads yet"
            text="Share your link, or add someone you have already spoken to. They will show up here."
            action={
              <Link href="/portal/leads/new" className="bg-plum-800 px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-plum-600">
                Add your first lead
              </Link>
            }
          />
        ) : (
          <div className="-m-5 overflow-x-auto">
            <table className="w-full min-w-[32rem]">
              <thead className="border-b-2 border-plum-800">
                <tr>
                  <th className={th}>Name</th>
                  <th className={th}>Status</th>
                  <th className={th}>Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-plum-100">
                {recent.items.slice(0, 5).map((l) => (
                  <tr key={String(l._id)}>
                    <td className={`${td} font-bold`}>{l.name}</td>
                    <td className={td}>
                      <LeadBadge status={l.status} />
                    </td>
                    <td className={td}>{formatDate(l.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
