import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { resetPasswordAction } from "../../actions";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage({ searchParams }: PageProps<"/portal/reset-password">) {
  return (
    <AuthShell title="Choose a new password" subtitle="Pick something you have not used before.">
      <Suspense fallback={<p className="font-medium text-ink/60">Loading…</p>}>
        <ResetForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function ResetForm({ searchParams }: { searchParams: PageProps<"/portal/reset-password">["searchParams"] }) {
  const token = (await searchParams).token;
  if (typeof token !== "string" || token.length < 10) {
    return (
      <div className="space-y-4">
        <p className="font-semibold text-red-800">This reset link is not valid.</p>
        <Link href="/portal/forgot-password" className="font-bold text-plum-700 underline underline-offset-4">
          Request a new link
        </Link>
      </div>
    );
  }
  return (
    <ActionForm action={resetPasswordAction}>
      <input type="hidden" name="token" value={token} />
      <Field
        name="password"
        label="New password"
        type="password"
        required
        autoComplete="new-password"
        hint="At least 8 characters, with a letter and a number."
      />
      <Field name="confirm" label="Confirm new password" type="password" required autoComplete="new-password" />
      <SubmitButton className="w-full" pendingLabel="Saving…">
        Change password
      </SubmitButton>
    </ActionForm>
  );
}
