"use client";

import { createContext, useActionState, useContext, useEffect, useRef, type ReactNode } from "react";
import type { FormState } from "@/lib/form-state";

type Ctx = { state: FormState; pending: boolean };
const FormCtx = createContext<Ctx>({ state: {}, pending: false });
export const useFormCtx = () => useContext(FormCtx);

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

export function ActionForm({
  action,
  children,
  className = "space-y-5",
  hideAlert = false,
  resetOnSuccess = false,
}: {
  action: Action;
  children: ReactNode;
  className?: string;
  hideAlert?: boolean;
  /** Clears the inputs after a successful save. Use on "add" forms. */
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (resetOnSuccess && state.success) ref.current?.reset();
  }, [resetOnSuccess, state]);
  return (
    <FormCtx.Provider value={{ state, pending }}>
      <form ref={ref} action={formAction} className={className} noValidate={false}>
        {!hideAlert && <FormAlert />}
        {children}
      </form>
    </FormCtx.Provider>
  );
}

/** Renders its children until the form succeeds, then gets out of the way. */
export function HideOnSuccess({ children }: { children: ReactNode }) {
  const { state } = useFormCtx();
  return state.success ? null : <>{children}</>;
}

export function FormAlert() {
  const { state } = useFormCtx();
  if (state.error) {
    return (
      <p role="alert" className="border-2 border-red-700 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
        {state.error}
      </p>
    );
  }
  if (state.success) {
    return (
      <p role="status" className="border-2 border-emerald-700 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
        {state.success}
      </p>
    );
  }
  return null;
}

const control =
  "w-full border-2 border-plum-800/40 bg-white px-4 py-3 text-base font-medium text-ink outline-none transition placeholder:text-ink/35 focus:border-plum-700 focus:ring-4 focus:ring-gold-400/40 aria-[invalid=true]:border-red-700";

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  as?: "input" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  defaultValue?: string;
  options?: { value: string; label: string }[];
  rows?: number;
  min?: number;
  step?: number | string;
  maxLength?: number;
};

export function Field({
  name,
  label,
  type = "text",
  as = "input",
  required,
  placeholder,
  autoComplete,
  hint,
  defaultValue = "",
  options,
  rows = 4,
  min,
  step,
  maxLength,
}: FieldProps) {
  const { state } = useFormCtx();
  const errors = state.fieldErrors?.[name];
  const value = state.values?.[name] ?? defaultValue;
  const id = `f-${name}`;
  const describedBy = errors ? `${id}-err` : hint ? `${id}-hint` : undefined;

  const common = {
    id,
    name,
    required,
    "aria-invalid": errors ? true : undefined,
    "aria-describedby": describedBy,
    className: control,
  } as const;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-plum-800">
        {label}
        {!required && <span className="ml-1 font-medium normal-case tracking-normal text-ink/45">(optional)</span>}
      </label>
      {as === "textarea" ? (
        <textarea {...common} rows={rows} placeholder={placeholder} defaultValue={value} maxLength={maxLength} />
      ) : as === "select" ? (
        <select {...common} defaultValue={value}>
          {options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          defaultValue={type === "password" ? undefined : value}
          min={min}
          step={step}
          maxLength={maxLength}
        />
      )}
      {errors ? (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-red-700">
          {errors[0]}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm font-medium text-ink/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Checkbox({
  name,
  label,
  hint,
  defaultChecked,
  value,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
  value?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="mt-1 h-5 w-5 shrink-0 accent-plum-700"
      />
      <span>
        <span className="block font-bold text-plum-800">{label}</span>
        {hint && <span className="block text-sm font-medium text-ink/60">{hint}</span>}
      </span>
    </label>
  );
}

export function SubmitButton({
  children,
  pendingLabel = "Please wait…",
  variant = "plum",
  className = "",
}: {
  children: ReactNode;
  pendingLabel?: string;
  variant?: "plum" | "gold";
  className?: string;
}) {
  const { pending } = useFormCtx();
  const styles =
    variant === "gold"
      ? "bg-gold-400 text-plum-950 hover:bg-gold-300"
      : "bg-plum-800 text-white hover:bg-plum-600";
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-extrabold uppercase tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles} ${className}`}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
