import Link from "next/link";
import type { Metadata } from "next";
import { getPublicPlans } from "@/lib/content";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { Card, PageHeader } from "@/components/ui";
import { createLeadAction } from "../../../actions";

export const metadata: Metadata = { title: "Add a lead" };

export default async function NewLeadPage() {
  const plans = await getPublicPlans();
  return (
    <>
      <PageHeader
        title="Add a lead"
        description="Someone you have spoken to who is interested in The Highland Pinnacle Estate. Our team will follow up with them."
        action={
          <Link href="/portal/leads" className="text-xs font-extrabold uppercase tracking-widest text-plum-700 hover:underline">
            ← All leads
          </Link>
        }
      />
      <Card className="max-w-2xl">
        <ActionForm action={createLeadAction}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label="Client's full name" required />
            <Field name="phone" label="Client's phone" type="tel" required placeholder="080 0000 0000" />
          </div>
          <Field name="email" label="Client's email" type="email" />
          <Field
            name="plan"
            label="Plan they are leaning towards"
            as="select"
            options={[{ value: "", label: "Not sure yet" }, ...plans.map((p) => ({ value: p.id, label: `${p.label} (${p.price})` }))]}
          />
          <Field
            name="message"
            label="Notes for our team"
            as="textarea"
            placeholder="Best time to call, budget, anything useful"
            maxLength={1000}
          />
          <SubmitButton pendingLabel="Saving…">Save lead</SubmitButton>
        </ActionForm>
      </Card>
    </>
  );
}
