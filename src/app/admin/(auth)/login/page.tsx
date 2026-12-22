import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/dashboard/Shell";
import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { adminLoginAction } from "../../actions";

export const metadata: Metadata = { title: "Admin log in" };

export default function AdminLoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <AuthShell badge="Admin" title="Admin log in" subtitle="For the AskBeulah Realty team only.">
      <Suspense>
        <Notice searchParams={searchParams} />
      </Suspense>
      <ActionForm action={adminLoginAction}>
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="password" label="Password" type="password" required autoComplete="current-password" />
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

async function Notice({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  if ((await searchParams).reset !== "1") return null;
  return (
    <p role="status" className="mb-5 border-2 border-emerald-700 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
      Your password has been changed. Log in with the new one.
    </p>
  );
}
