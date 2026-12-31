import { requirePermission } from "@/lib/auth/dal";
import type { Metadata } from "next";
import { naira } from "@/lib/consultants";
import { USER_STATUSES, USER_STATUS_LABELS } from "@/lib/constants";
import { countConsultantsByStatus, getAdminConsultants, parseEnum, parsePage } from "@/lib/queries";
import { EmptyState, FilterTabs, PageHeader, Pagination, UserBadge, formatDate, td, th } from "@/components/ui";
import { ConsultantActions } from "@/components/admin/ConsultantActions";

export const metadata: Metadata = { title: "Consultants" };

export default async function ConsultantsPage({ searchParams }: PageProps<"/admin/consultants">) {
  await requirePermission("consultants");
  const sp = await searchParams;
  const status = parseEnum(sp.status, USER_STATUSES);
  const page = parsePage(sp.page);
  const [{ items, pages, total }, counts] = await Promise.all([
    getAdminConsultants(status, page),
    countConsultantsByStatus(),
  ]);
  const all = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <>
      <PageHeader title="Consultants" description="Approve new sign-ups and manage who can refer clients." />

      <FilterTabs
        basePath="/admin/consultants"
        active={status ?? ""}
        tabs={[
          { value: "", label: "All", count: all },
          ...USER_STATUSES.map((s) => ({ value: s, label: USER_STATUS_LABELS[s], count: counts[s] ?? 0 })),
        ]}
      />

      {items.length === 0 ? (
        <EmptyState title="No consultants found" text="Nobody matches this filter yet." />
      ) : (
        <div className="overflow-x-auto border-2 border-plum-800 bg-white">
          <table className="w-full min-w-[56rem]">
            <thead className="border-b-2 border-plum-800 bg-paper">
              <tr>
                <th className={th}>Consultant</th>
                <th className={th}>Code</th>
                <th className={th}>Status</th>
                <th className={th}>Leads</th>
                <th className={th}>Sold</th>
                <th className={th}>Commission</th>
                <th className={th}>Joined</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-100">
              {items.map((c) => (
                <tr key={String(c._id)}>
                  <td className={td}>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-ink/60">{c.email}</p>
                    <p className="text-ink/60">{c.phone}</p>
                  </td>
                  <td className={`${td} font-black tracking-widest text-plum-700`}>{c.referralCode}</td>
                  <td className={td}>
                    <UserBadge status={c.status} />
                  </td>
                  <td className={td}>{c.stats.leads}</td>
                  <td className={td}>{c.stats.sold}</td>
                  <td className={td}>{naira(c.stats.commission)}</td>
                  <td className={td}>{formatDate(c.createdAt)}</td>
                  <td className={td}>
                    <ConsultantActions id={String(c._id)} status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-sm font-medium text-ink/50">{total} total</p>
      <Pagination page={page} pages={pages} basePath="/admin/consultants" params={{ status }} />
    </>
  );
}
