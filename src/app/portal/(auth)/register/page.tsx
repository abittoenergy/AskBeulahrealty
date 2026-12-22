import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, HideOnSuccess, SubmitButton } from "@/components/ui/form";
import { RegisterSuccess } from "@/components/portal/RegisterSuccess";
import { registerAction } from "../../actions";

export const metadata: Metadata = { title: "Become a consultant" };

export default function RegisterPage() {
  return (
    <AuthShell
      badge="Consultant portal"
      title="Become a consultant"
      subtitle="Share The Highland Pinnacle Estate with your network and earn commission on every sale."
      footer={
        <>
          Already registered?{" "}
          <Link href="/portal/login" className="text-plum-700 underline underline-offset-4">
            Log in
          </Link>
        </>
      }
    >
      <ActionForm action={registerAction} hideAlert>
        <RegisterSuccess />
        <HideOnSuccess>
          <div className="space-y-5">
            <Field name="name" label="Full name" required autoComplete="name" />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="phone" label="Phone number" type="tel" required autoComplete="tel" placeholder="080 0000 0000" />
            <Field
              name="password"
              label="Password"
              type="password"
              required
              autoComplete="new-password"
              hint="At least 8 characters, with a letter and a number."
            />
            <Field name="confirm" label="Confirm password" type="password" required autoComplete="new-password" />
            <SubmitButton className="w-full" pendingLabel="Creating account…">
              Create account
            </SubmitButton>
            <p className="text-center text-xs font-medium text-ink/55">
              We will email you a link to confirm your address. A team member then approves your account.
            </p>
          </div>
        </HideOnSuccess>
      </ActionForm>
    </AuthShell>
  );
}
