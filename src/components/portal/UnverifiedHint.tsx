"use client";

import Link from "next/link";
import { useFormCtx } from "@/components/ui/form";

/** Shown under the login form when the account exists but the email was never confirmed. */
export function UnverifiedHint() {
  const { state } = useFormCtx();
  if (state.code !== "unverified") return null;
  return (
    <p className="text-sm font-semibold text-ink/70">
      Did not get the email?{" "}
      <Link href="/portal/resend-verification" className="text-plum-700 underline underline-offset-4">
        Send a new confirmation link
      </Link>
    </p>
  );
}
