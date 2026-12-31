import { requirePermission } from "@/lib/auth/dal";
import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { naira } from "@/lib/consultants";
import { LEAD_STATUSES, LEAD_STATUS_LABELS, planLabelFor } from "@/lib/constants";
import { getAdminLeads, parseEnum, parsePage } from "@/lib/queries";
import { CommissionBadge, EmptyState, FilterTabs, LeadBadge, PageHeader, Pagination, formatDate } from "@/components/ui";
import { LeadEditForm } from "@/components/admin/LeadEditForm";

export const metadata: Metadata = { title: "Leads" };

export default async function AdminLeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  await requirePermission("leads");
  const sp = await searchParams;
  const status = parseEnum(sp.status, LEAD_STATUSES);
  const page = parsePage(sp.page);
  const { items, total, pages } = await getAdminLeads({ status, page });

  return (
    <>
      <PageHeader title="Leads" description={`${total} ${total === 1 ? "lead" : "leads"} from the website and consultants.`} />

      <FilterTabs
        basePath="/admin/leads"
        active={status ?? ""}
        tabs={[{ value: "", label: "All" }, ...LEAD_STATUSES.map((s) => ({ value: s, label: LEAD_STATUS_LABELS[s] }))]}
      />

      {items.length === 0 ? (
        <EmptyState title="No leads here" text="Nothing matches this filter yet." />
      ) : (
        <ul className="space-y-4">
          {items.map((l) => {
            const id = String(l._id);
            return (
              <li key={id} className="border-2 border-plum-800 bg-white">
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-black tracking-tight text-plum-800">{l.name}</h2>
                      <LeadBadge status={l.status} />
                      {l.commissionStatus !== "none" && <CommissionBadge status={l.commissionStatus} />}
                    </div>
                    <p className="mt-1 font-medium text-ink/70">
                      <a href={`tel:${l.phone}`} className="hover:text-plum-700">
                        {l.phone}
                      </a>
                      {l.email && ` · ${l.email}`}
                    </p>
                    <p className="mt-2 text-sm font-medium text-ink/60">
                      {l.plan ? planLabelFor(l.plan, l.planLabel) : "No plan chosen"} ·{" "}
                      {l.consultant ? `Consultant: ${l.consultant.name}` : "Direct enquiry"} ·{" "}
                      {l.source === "website" ? "Website" : "Added by consultant"} · {formatDate(l.createdAt)}
                    </p>
                    {l.message && <p className="mt-3 max-w-2xl border-l-4 border-gold-400 pl-3 text-sm font-medium text-ink/75">{l.message}</p>}
                  </div>
                  {l.status === "sold" && (
                    <div className="shrink-0 text-right">
                      <p className="text-xs font-extrabold uppercase tracking-widest text-ink/50">Sale</p>
                      <p className="text-xl font-black text-plum-800">{naira(l.saleAmount)}</p>
                      {l.consultant && <p className="text-sm font-semibold text-ink/60">Commission {naira(l.commissionAmount)}</p>}
                    </div>
                  )}
                </div>

                <details className="group border-t-2 border-plum-800">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:bg-paper">
                    Update lead
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="border-t-2 border-plum-100 bg-paper p-5">
                    <LeadEditForm
                      id={id}
                      status={l.status}
                      adminNote={l.adminNote ?? ""}
                      saleAmount={l.saleAmount ?? 0}
                      hasConsultant={Boolean(l.consultant)}
                      commissionPaid={l.commissionStatus === "paid"}
                    />
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}

      <Pagination page={page} pages={pages} basePath="/admin/leads" params={{ status }} />
    </>
  );
}
