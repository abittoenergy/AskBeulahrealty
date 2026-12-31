"use client";

import type { ReactNode } from "react";

/** A small form with one button that asks "are you sure?" before it submits. */
export function ConfirmButton({
  action,
  id,
  message,
  children,
  className = "",
  fields,
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
  message: string;
  children: ReactNode;
  className?: string;
  fields?: Record<string, string>;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      {fields && Object.entries(fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button
        type="submit"
        onClick={(e) => {
          if (!window.confirm(message)) e.preventDefault();
        }}
        className={className}
      >
        {children}
      </button>
    </form>
  );
}

export const dangerButton =
  "inline-flex items-center gap-2 border-2 border-red-700 px-4 py-2.5 text-xs font-extrabold uppercase tracking-widest text-red-700 transition-colors hover:bg-red-700 hover:text-white";
