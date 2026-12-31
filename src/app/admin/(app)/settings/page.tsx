import { requireAdmin } from "@/lib/auth/dal";
import type { Metadata } from "next";
import { connectDB } from "@/lib/db";
import { getSettings } from "@/lib/models/Setting";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/ui/form";
import { Card, PageHeader } from "@/components/ui";
import { getMailConfig } from "@/lib/mail/transport";
import { updateSettingsAction } from "../../actions";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  await connectDB();
  const settings = await getSettings();
  const mail = (["noreply", "notify"] as const).map((p) => ({ profile: p, ok: Boolean(getMailConfig(p)) }));

  return (
    <>
      <PageHeader title="Settings" description="Commission and sign-up rules for consultants." />

      <div className="grid gap-8 lg:grid-cols-2">
        <Card title="Commission and approvals">
          <ActionForm action={updateSettingsAction}>
            <Field
              name="commissionRate"
              label="Commission rate (%)"
              type="number"
              min={0}
              step="any"
              required
              defaultValue={String(settings.commissionRate)}
              hint="Applied to the sale amount when a consultant's lead is marked as sold. It does not change commissions already recorded."
            />
            <Checkbox
              name="requireApproval"
              label="Approve new consultants manually"
              hint="When off, consultants can start straight after confirming their email."
              defaultChecked={settings.requireApproval}
            />
            <SubmitButton pendingLabel="Saving…">Save settings</SubmitButton>
          </ActionForm>
        </Card>

        <div className="space-y-8">
          <Card title="Email delivery">
            <ul className="space-y-3">
              {mail.map((m) => (
                <li key={m.profile} className="flex items-center justify-between gap-4">
                  <span className="font-bold capitalize text-plum-800">
                    {m.profile === "noreply" ? "Account emails (verification, resets)" : "Notifications and alerts"}
                  </span>
                  <span
                    className={`px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-wider ${
                      m.ok ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {m.ok ? "Connected" : "Not set up"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-ink/60">SMTP details live in the server environment variables (see .env.example).</p>
          </Card>

        </div>
      </div>
    </>
  );
}
