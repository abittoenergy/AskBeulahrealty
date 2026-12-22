import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { resendVerificationAction } from "../../actions";

export const metadata: Metadata = { title: "Resend confirmation email" };

export default function ResendPage() {
  return (
    <AuthShell
      title="Resend the link"
      subtitle="Enter the email you signed up with and we will send a fresh confirmation link."
      footer={
        <Link href="/portal/login" className="text-plum-700 underline underline-offset-4">
          Back to log in
        </Link>
      }
    >
      <ActionForm action={resendVerificationAction}>
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <SubmitButton className="w-full" pendingLabel="Sending…">
          Send confirmation link
        </SubmitButton>
      </ActionForm>
    </AuthShell>
  );
}
