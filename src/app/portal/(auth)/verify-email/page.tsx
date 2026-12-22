import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, SubmitButton } from "@/components/ui/form";
import { verifyEmailAction } from "../../actions";

export const metadata: Metadata = { title: "Confirm your email" };

export default function VerifyEmailPage({ searchParams }: PageProps<"/portal/verify-email">) {
  return (
    <AuthShell title="Confirm your email" subtitle="One click and your email address is verified.">
      <Suspense fallback={<p className="font-medium text-ink/60">Loading…</p>}>
        <Confirm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Confirm({ searchParams }: { searchParams: PageProps<"/portal/verify-email">["searchParams"] }) {
  const token = (await searchParams).token;
  if (typeof token !== "string" || token.length < 10) {
    return (
      <div className="space-y-4">
        <p className="font-semibold text-red-800">This confirmation link is not valid.</p>
        <Link href="/portal/resend-verification" className="font-bold text-plum-700 underline underline-offset-4">
          Send a new link
        </Link>
      </div>
    );
  }
  // A button (not an automatic GET) so email scanners that pre-open links can't confirm for you.
  return (
    <ActionForm action={verifyEmailAction}>
      <input type="hidden" name="token" value={token} />
      <SubmitButton variant="gold" className="w-full" pendingLabel="Confirming…">
        Confirm my email
      </SubmitButton>
    </ActionForm>
  );
}
