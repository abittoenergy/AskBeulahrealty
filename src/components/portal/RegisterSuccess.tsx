"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { FormAlert, useFormCtx } from "@/components/ui/form";

/** Shows errors while filling the form, and a "check your inbox" message after success. */
export function RegisterSuccess() {
  const { state } = useFormCtx();
  if (!state.success) return <FormAlert />;
  return (
    <div className="py-4 text-center" role="status">
      <MailCheck className="mx-auto h-12 w-12 text-plum-700" />
      <p className="mt-4 text-xl font-black uppercase tracking-tight text-plum-800">Check your inbox</p>
      <p className="mt-2 font-medium text-ink/70">{state.success}</p>
      <p className="mt-4 text-sm font-medium text-ink/55">
        Nothing there? Look in your spam folder, or{" "}
        <Link href="/portal/resend-verification" className="font-bold text-plum-700 underline underline-offset-4">
          send the link again
        </Link>
        .
      </p>
    </div>
  );
}
