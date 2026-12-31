import { requirePermission } from "@/lib/auth/dal";
import type { Metadata } from "next";
import { naira } from "@/lib/consultants";
import { getAdminLeads, getAdminStats, parseEnum, parsePage } from "@/lib/queries";
import { CommissionBadge, EmptyState, FilterTabs, PageHeader, Pagination, StatCard, formatDate, td, th } from "@/components/ui";
import { markCommissionPaidAction } from "../../actions";

export const metadata: Metadata = { title: "Commissions" };

export default async function CommissionsPage({ searchParams }: PageProps<"/admin/commissions">) {
  await requirePermission("commissions");
  const sp = await searchParams;
  const filter = parseEnum(sp.status, ["pending", "paid"] as const) ?? "pending";
  const page = parsePage(sp.page);
  const [stats, { items, pages }] = await Promise.all([
    getAdminStats(),
    getAdminLeads({ commission: filter, page }),
  ]);
  return (
    <>
      <PageHeader title="Commissions" description="Sales made through consultants. Mark a commission as paid once you have sent the money." />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Due to consultants" value={naira(stats.money.pending)} tone="gold" />
        <StatCard label="Paid out" value={naira(stats.money.paid)} />
        <StatCard label="Total sales" value={naira(stats.money.sales)} tone="plum" />
      </div>

      <FilterTabs
        basePath="/admin/commissions"
        active={filter}
        tabs={[
          { value: "pending", label: "Pending" },
          { value: "paid", label: "Paid" },
        ]}
      />

      {items.length === 0 ? (
        <EmptyState title={filter === "pending" ? "Nothing to pay" : "No payouts yet"} text="Commissions appear here once a consultant's lead is marked as sold." />
      ) : (
        <div className="overflow-x-auto border-2 border-plum-800 bg-white">
          <table className="w-full min-w-[48rem]">
            <thead className="border-b-2 border-plum-800 bg-paper">
              <tr>
                <th className={th}>Consultant</th>
                <th className={th}>Client</th>
                <th className={th}>Sale</th>
                <th className={th}>Commission</th>
                <th className={th}>{filter === "paid" ? "Paid on" : "Sold on"}</th>
                <th className={th}>
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-100">
              {items.map((l) => (
                <tr key={String(l._id)}>
                  <td className={`${td} font-bold`}>{l.consultant?.name ?? "-"}</td>
                  <td className={td}>{l.name}</td>
                  <td className={td}>{naira(l.saleAmount)}</td>
                  <td className={td}>
                    <p className="font-bold">{naira(l.commissionAmount)}</p>
                    <CommissionBadge status={l.commissionStatus} />
                  </td>
                  <td className={td}>{formatDate(filter === "paid" ? l.commissionPaidAt : l.soldAt)}</td>
                  <td className={td}>
                    {l.commissionStatus === "pending" && (
                      <form action={markCommissionPaidAction}>
                        <input type="hidden" name="id" value={String(l._id)} />
                        <button className="bg-plum-800 px-3 py-2 text-[0.68rem] font-extrabold uppercase tracking-widest text-white hover:bg-plum-600">
                          Mark paid
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={pages} basePath="/admin/commissions" params={{ status: filter }} />
    </>
  );
}
