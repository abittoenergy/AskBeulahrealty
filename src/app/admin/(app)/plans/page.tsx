import type { Metadata } from "next";
import { requirePermission } from "@/lib/auth/dal";
import { connectDB } from "@/lib/db";
import { ensurePlansSeeded, listPlans } from "@/lib/admin-content";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { PlanForm } from "@/components/admin/PlanForm";
import { ConfirmButton, dangerButton } from "@/components/admin/ConfirmButton";
import { deletePlanAction } from "../../content-actions";

export const metadata: Metadata = { title: "Price plans" };

export default async function PlansPage() {
  await requirePermission("plans");
  await connectDB();
  await ensurePlansSeeded();
  const plans = await listPlans();

  return (
    <>
      <PageHeader
        title="Price plans"
        description="The payment plans on the website, in the contact form and in the consultant lead form. Changes go live straight away."
      />

      <div className="space-y-8">
        <Card title="Add a plan">
          <PlanForm />
        </Card>

        <div>
          <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-plum-800">
            Current plans ({plans.length})
          </h2>
          {plans.length === 0 ? (
            <EmptyState title="No plans yet" text="Add a plan above. Until you do, the website hides the payment plans section." />
          ) : (
            <ul className="space-y-4">
              {plans.map((p) => (
                <li key={String(p._id)}>
                  <details className="group border-2 border-plum-800 bg-white">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="flex flex-wrap items-center gap-3">
                        <span className="text-lg font-black uppercase tracking-tight text-plum-800">{p.label}</span>
                        <span className="text-lg font-black text-plum-600">{p.price}</span>
                        {p.featured && (
                          <span className="bg-gold-400 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-plum-950">Featured</span>
                        )}
                        {!p.active && (
                          <span className="bg-sand px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-ink/70">Hidden</span>
                        )}
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:hidden">Edit</span>
                      <span className="hidden text-xs font-extrabold uppercase tracking-widest text-plum-600 group-open:inline">Close</span>
                    </summary>
                    <div className="border-t-2 border-plum-800 p-5">
                      <PlanForm
                        plan={{
                          id: String(p._id),
                          label: p.label,
                          price: p.price,
                          note: p.note ?? "",
                          tag: p.tag ?? "",
                          features: p.features ?? [],
                          featured: Boolean(p.featured),
                          active: p.active !== false,
                          order: p.order ?? 0,
                        }}
                      />
                      <div className="mt-6 border-t border-plum-100 pt-5">
                        <ConfirmButton
                          action={deletePlanAction}
                          id={String(p._id)}
                          message={`Delete the "${p.label}" plan? Leads that already chose it keep their record.`}
                          className={dangerButton}
                        >
                          Delete plan
                        </ConfirmButton>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
