import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { forgotPasswordAction } from "../../actions";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email and we will send you a link to choose a new one."
      footer={
        <Link href="/portal/login" className="text-plum-700 underline underline-offset-4">
          Back to log in
        </Link>
      }
    >
      <ActionForm action={forgotPasswordAction}>
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <SubmitButton className="w-full" pendingLabel="Sending…">
          Send reset link
        </SubmitButton>
      </ActionForm>
    </AuthShell>
  );
}
