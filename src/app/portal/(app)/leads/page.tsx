import Link from "next/link";
import type { Metadata } from "next";
import { requireConsultant } from "@/lib/auth/dal";
import { naira } from "@/lib/consultants";
import { LEAD_STATUSES, LEAD_STATUS_LABELS, PLAN_LABELS, type PlanId } from "@/lib/constants";
import { getConsultantLeads, parseEnum, parsePage } from "@/lib/queries";
import {
  CommissionBadge,
  EmptyState,
  FilterTabs,
  LeadBadge,
  PageHeader,
  Pagination,
  formatDate,
  td,
  th,
} from "@/components/ui";

export const metadata: Metadata = { title: "My leads" };

export default async function LeadsPage({ searchParams }: PageProps<"/portal/leads">) {
  const user = await requireConsultant();
  const sp = await searchParams;
  const status = parseEnum(sp.status, LEAD_STATUSES);
  const page = parsePage(sp.page);
  const { items, total, pages } = await getConsultantLeads(user.id, status, page);

  return (
    <>
      <PageHeader
        title="My leads"
        description={`${total} ${total === 1 ? "lead" : "leads"}${status ? ` marked ${LEAD_STATUS_LABELS[status].toLowerCase()}` : ""}.`}
        action={
          <Link
            href="/portal/leads/new"
            className="bg-gold-400 px-6 py-3.5 text-center text-xs font-extrabold uppercase tracking-widest text-plum-950 hover:bg-gold-300"
          >
            + Add a lead
          </Link>
        }
      />

      <FilterTabs
        basePath="/portal/leads"
        active={status ?? ""}
        tabs={[{ value: "", label: "All" }, ...LEAD_STATUSES.map((s) => ({ value: s, label: LEAD_STATUS_LABELS[s] }))]}
      />

      {items.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          text={status ? "No leads with this status." : "Leads you add, and enquiries from your referral link, appear here."}
        />
      ) : (
        <div className="overflow-x-auto border-2 border-plum-800 bg-white">
          <table className="w-full min-w-[44rem]">
            <thead className="border-b-2 border-plum-800 bg-paper">
              <tr>
                <th className={th}>Lead</th>
                <th className={th}>Plan</th>
                <th className={th}>Status</th>
                <th className={th}>Commission</th>
                <th className={th}>Added</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-100">
              {items.map((l) => (
                <tr key={String(l._id)}>
                  <td className={td}>
                    <p className="font-bold">{l.name}</p>
                    <p className="text-ink/60">{l.phone}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-plum-600">
                      {l.source === "website" ? "Via your link" : "Added by you"}
                    </p>
                  </td>
                  <td className={td}>{l.plan ? PLAN_LABELS[l.plan as PlanId] : "-"}</td>
                  <td className={td}>
                    <LeadBadge status={l.status} />
                  </td>
                  <td className={td}>
                    {l.commissionStatus === "none" ? (
                      <CommissionBadge status="none" />
                    ) : (
                      <div className="space-y-1">
                        <p className="font-bold">{naira(l.commissionAmount)}</p>
                        <CommissionBadge status={l.commissionStatus} />
                      </div>
                    )}
                  </td>
                  <td className={td}>{formatDate(l.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={page} pages={pages} basePath="/portal/leads" params={{ status }} />
    </>
  );
}
