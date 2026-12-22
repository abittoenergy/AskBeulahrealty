import type { Metadata } from "next";
import { requireConsultant } from "@/lib/auth/dal";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { Card, PageHeader } from "@/components/ui";
import { changePasswordAction, updateProfileAction } from "../../actions";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireConsultant();
  return (
    <>
      <PageHeader title="Profile" description="Keep your details up to date so we can reach you." />
      <div className="grid gap-8 lg:grid-cols-2">
        <Card title="Your details">
          <ActionForm action={updateProfileAction}>
            <Field name="name" label="Full name" required defaultValue={user.name} autoComplete="name" />
            <Field name="phone" label="Phone number" type="tel" required defaultValue={user.phone} autoComplete="tel" />
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-plum-800">Email</p>
              <p className="border-2 border-plum-100 bg-paper px-4 py-3 font-medium text-ink/70">{user.email}</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-plum-800">Referral code</p>
              <p className="border-2 border-plum-100 bg-paper px-4 py-3 font-black tracking-widest text-plum-800">
                {user.referralCode}
              </p>
            </div>
            <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
          </ActionForm>
        </Card>

        <Card title="Change password">
          <ActionForm action={changePasswordAction}>
            <Field name="current" label="Current password" type="password" required autoComplete="current-password" />
            <Field
              name="password"
              label="New password"
              type="password"
              required
              autoComplete="new-password"
              hint="At least 8 characters, with a letter and a number."
            />
            <Field name="confirm" label="Confirm new password" type="password" required autoComplete="new-password" />
            <SubmitButton pendingLabel="Saving…">Change password</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
