import { z } from "zod";
import { LEAD_STATUSES, PLAN_IDS } from "./constants";
import type { FormState } from "./form-state";

const text = (label: string, max = 120) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Email is required")
  .max(160)
  .pipe(z.email("Enter a valid email address"));

const phone = z
  .string()
  .trim()
  .regex(/^[+\d][\d\s()-]{6,20}$/, "Enter a valid phone number");

const password = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(100)
  .regex(/[A-Za-z]/, "Include at least one letter")
  .regex(/\d/, "Include at least one number");

const optionalEmail = z
  .string()
  .trim()
  .toLowerCase()
  .max(160)
  .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address")
  .default("");

const plan = z.enum([...PLAN_IDS, ""]).catch("");

export const registerSchema = z
  .object({
    name: text("Full name"),
    email,
    phone,
    password,
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

export const forgotSchema = z.object({ email });

export const resetSchema = z
  .object({ token: z.string().min(10), password, confirm: z.string() })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

export const leadSchema = z.object({
  name: text("Name"),
  phone,
  email: optionalEmail,
  plan,
  message: z.string().trim().max(1000).default(""),
});

export const enquirySchema = leadSchema;

export const profileSchema = z.object({ name: text("Full name"), phone });

export const changePasswordSchema = z
  .object({ current: z.string().min(1, "Enter your current password"), password, confirm: z.string() })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

export const leadUpdateSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i),
  status: z.enum(LEAD_STATUSES),
  adminNote: z.string().trim().max(1000).default(""),
  saleAmount: z.coerce.number().min(0).max(100_000_000_000).default(0),
  commissionAmount: z.union([z.literal(""), z.coerce.number().min(0)]).optional(),
});

export const settingsSchema = z.object({
  commissionRate: z.coerce.number().min(0, "Cannot be negative").max(100, "Cannot exceed 100%"),
  requireApproval: z.boolean(),
});

export const objectId = z.string().regex(/^[a-f\d]{24}$/i);

export function formDataToObject(formData: FormData) {
  const obj: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v === "string" && !k.startsWith("$ACTION")) obj[k] = v;
  }
  return obj;
}

/** Turns a failed zod parse into the state our forms render. Passwords are never echoed back. */
export function invalid(error: z.ZodError, values: Record<string, string>): FormState {
  const { password: _p, confirm: _c, current: _cur, ...safe } = values;
  void _p;
  void _c;
  void _cur;
  return {
    error: "Please fix the highlighted fields.",
    fieldErrors: z.flattenError(error).fieldErrors,
    values: safe,
  };
}
