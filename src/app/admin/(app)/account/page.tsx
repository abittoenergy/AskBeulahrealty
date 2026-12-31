import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth/dal";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { Card, PageHeader } from "@/components/ui";
import { adminChangePasswordAction } from "../../actions";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const me = await requireStaff();
  return (
    <>
      <PageHeader title="My account" description={`Signed in as ${me.name} (${me.email}).`} />
      <Card title="Change your password" className="max-w-xl">
        <ActionForm action={adminChangePasswordAction}>
          <Field name="current" label="Current password" type="password" required autoComplete="current-password" />
          <Field name="password" label="New password" type="password" required autoComplete="new-password" hint="At least 8 characters, with a letter and a number." />
          <Field name="confirm" label="Confirm new password" type="password" required autoComplete="new-password" />
          <SubmitButton pendingLabel="Saving…">Change password</SubmitButton>
        </ActionForm>
      </Card>
    </>
  );
}
