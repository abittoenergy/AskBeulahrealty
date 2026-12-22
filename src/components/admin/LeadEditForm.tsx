"use client";

import { LEAD_STATUSES, LEAD_STATUS_LABELS } from "@/lib/constants";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { updateLeadAction } from "@/app/admin/actions";

export function LeadEditForm({
  id,
  status,
  adminNote,
  saleAmount,
  hasConsultant,
  commissionPaid,
}: {
  id: string;
  status: string;
  adminNote: string;
  saleAmount: number;
  hasConsultant: boolean;
  commissionPaid: boolean;
}) {
  return (
    <ActionForm action={updateLeadAction} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="status"
          label="Status"
          as="select"
          defaultValue={status}
          options={LEAD_STATUSES.map((s) => ({ value: s, label: LEAD_STATUS_LABELS[s] }))}
        />
        <Field
          name="saleAmount"
          label="Sale amount (₦)"
          type="number"
          min={0}
          step="any"
          defaultValue={saleAmount ? String(saleAmount) : ""}
          hint="Required when the status is Sold."
        />
      </div>
      {hasConsultant && !commissionPaid && (
        <Field
          name="commissionAmount"
          label="Commission override (₦)"
          type="number"
          min={0}
          step="any"
          hint="Leave blank to calculate from the commission rate in Settings."
        />
      )}
      {commissionPaid && (
        <p className="text-sm font-semibold text-ink/60">The commission is already paid, so the amounts are locked.</p>
      )}
      <Field name="adminNote" label="Internal note" as="textarea" rows={3} defaultValue={adminNote} maxLength={1000} hint="Only admins see this." />
      <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
    </ActionForm>
  );
}
