import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { UnverifiedHint } from "@/components/portal/UnverifiedHint";
import { loginAction } from "../../actions";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/portal/login">) {
  return (
    <AuthShell
      badge="Consultant portal"
      title="Welcome back"
      subtitle="Log in to track your leads and commissions."
      footer={
        <>
          New here?{" "}
          <Link href="/portal/register" className="text-plum-700 underline underline-offset-4">
            Become a consultant
          </Link>
        </>
      }
    >
      <Suspense>
        <Notice searchParams={searchParams} />
      </Suspense>
      <ActionForm action={loginAction}>
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="password" label="Password" type="password" required autoComplete="current-password" />
        <UnverifiedHint />
        <div className="flex items-center justify-between gap-4">
          <SubmitButton pendingLabel="Logging in…">Log in</SubmitButton>
          <Link href="/portal/forgot-password" className="text-sm font-bold text-plum-700 underline underline-offset-4">
            Forgot password?
          </Link>
        </div>
      </ActionForm>
    </AuthShell>
  );
}

async function Notice({ searchParams }: { searchParams: PageProps<"/portal/login">["searchParams"] }) {
  const sp = await searchParams;
  if (sp.reset !== "1") return null;
  return (
    <p role="status" className="mb-5 border-2 border-emerald-700 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
      Your password has been changed. Log in with the new one.
    </p>
  );
}
