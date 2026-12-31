"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { Lead } from "@/lib/models/Lead";
import { getSettings } from "@/lib/models/Setting";
import { generateUniqueReferralCode } from "@/lib/consultants";
import { assertActive, getCurrentUser } from "@/lib/auth/dal";
import { createSession, destroySession } from "@/lib/auth/session";
import {
  createToken,
  hashPassword,
  hashToken,
  hoursFromNow,
  verifyPassword,
} from "@/lib/auth/crypto";
import {
  alertAdminNewConsultant,
  alertAdminNewLead,
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "@/lib/mail/send";
import { resolvePlan } from "@/lib/plans";
import { rateLimit } from "@/lib/ratelimit";
import type { FormState } from "@/lib/form-state";
import {
  changePasswordSchema,
  forgotSchema,
  formDataToObject,
  invalid,
  leadSchema,
  loginSchema,
  profileSchema,
  registerSchema,
  resetSchema,
} from "@/lib/validation";

const TOO_MANY = "Too many attempts. Please wait a few minutes and try again.";

// Unknown emails still pay for a bcrypt comparison, so response time doesn't reveal who has an account.
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= hashPassword("not-a-real-password"));

/* ------------------------------------------------------------------ */
/* Sign up and email verification                                      */
/* ------------------------------------------------------------------ */

export async function registerAction(_: FormState, formData: FormData): Promise<FormState> {
  const values = formDataToObject(formData);
  const parsed = registerSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  if (!(await rateLimit("register", 5, 60 * 60_000))) return { error: TOO_MANY, values };

  const { name, email, phone, password } = parsed.data;
  await connectDB();

  const existing = await User.findOne({ email }).select("+verifyTokenHash");
  const generic: FormState = {
    success: `We sent a confirmation link to ${email}. Open it to finish creating your account.`,
  };

  if (existing) {
    // Don't reveal whether an account exists. Unverified accounts just get a fresh link.
    if (existing.status === "unverified") {
      const { token, hash } = createToken();
      existing.verifyTokenHash = hash;
      existing.verifyTokenExpires = hoursFromNow(24);
      await existing.save();
      await sendVerificationEmail(email, existing.name, token);
    }
    return generic;
  }

  const { token, hash } = createToken();
  await User.create({
    name,
    email,
    phone,
    passwordHash: await hashPassword(password),
    role: "consultant",
    status: "unverified",
    referralCode: await generateUniqueReferralCode(),
    verifyTokenHash: hash,
    verifyTokenExpires: hoursFromNow(24),
  });
  await sendVerificationEmail(email, name, token);
  return generic;
}

export async function resendVerificationAction(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = forgotSchema.safeParse(formDataToObject(formData));
  const generic: FormState = {
    success: "If that account needs confirming, we have sent a new link.",
  };
  if (!parsed.success) return generic;
  if (!(await rateLimit("resend", 5, 60 * 60_000, parsed.data.email))) return { error: TOO_MANY };

  await connectDB();
  const user = await User.findOne({ email: parsed.data.email, status: "unverified" }).select(
    "+verifyTokenHash",
  );
  if (user) {
    const { token, hash } = createToken();
    user.verifyTokenHash = hash;
    user.verifyTokenExpires = hoursFromNow(24);
    await user.save();
    await sendVerificationEmail(user.email, user.name, token);
  }
  return generic;
}

export async function verifyEmailAction(_: FormState, formData: FormData): Promise<FormState> {
  const token = String(formData.get("token") ?? "");
  if (token.length < 10) return { error: "This confirmation link is not valid." };

  await connectDB();
  const user = await User.findOne({
    verifyTokenHash: hashToken(token),
    verifyTokenExpires: { $gt: new Date() },
  }).select("+verifyTokenHash +verifyTokenExpires");

  if (!user) {
    return { error: "This link is invalid or has expired. Request a new one from the login page." };
  }

  const settings = await getSettings();
  user.emailVerifiedAt = new Date();
  user.verifyTokenHash = null;
  user.verifyTokenExpires = null;
  user.status = settings.requireApproval ? "pending_approval" : "active";
  if (!settings.requireApproval) user.approvedAt = new Date();
  await user.save();

  if (settings.requireApproval) {
    await alertAdminNewConsultant({ name: user.name, email: user.email, phone: user.phone ?? "" });
  }

  await createSession(String(user._id), user.role);
  redirect("/portal");
}

/* ------------------------------------------------------------------ */
/* Login, logout, password reset                                       */
/* ------------------------------------------------------------------ */

export async function loginAction(_: FormState, formData: FormData): Promise<FormState> {
  const values = formDataToObject(formData);
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const { email, password } = parsed.data;
  if (!(await rateLimit("login", 8, 15 * 60_000, email))) return { error: TOO_MANY, values: { email } };

  await connectDB();
  const user = await User.findOne({ email, role: "consultant" }).select("+passwordHash");
  const ok = await verifyPassword(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !ok) return { error: "Incorrect email or password.", values: { email } };

  if (user.status === "unverified") {
    return {
      error: "Please confirm your email address first. Check your inbox for the link.",
      code: "unverified",
      values: { email },
    };
  }
  if (user.status === "suspended") {
    return { error: "This account has been suspended. Please contact us.", values: { email } };
  }

  user.lastLoginAt = new Date();
  await user.save();
  await createSession(String(user._id), user.role);
  redirect("/portal");
}

export async function logoutAction() {
  const user = await getCurrentUser();
  await destroySession();
  redirect(user && user.role !== "consultant" ? "/admin/login" : "/portal/login");
}

export async function forgotPasswordAction(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = forgotSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return invalid(parsed.error, formDataToObject(formData));
  if (!(await rateLimit("forgot", 5, 60 * 60_000, parsed.data.email))) return { error: TOO_MANY };

  await connectDB();
  const user = await User.findOne({
    email: parsed.data.email,
    status: { $ne: "unverified" },
  }).select("+resetTokenHash");
  if (user) {
    const { token, hash } = createToken();
    user.resetTokenHash = hash;
    user.resetTokenExpires = hoursFromNow(1);
    await user.save();
    await sendPasswordResetEmail(user.email, user.name, token);
  }
  return { success: "If an account exists for that email, a reset link is on its way." };
}

export async function resetPasswordAction(_: FormState, formData: FormData): Promise<FormState> {
  const values = formDataToObject(formData);
  const parsed = resetSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, { token: values.token ?? "" });
  if (!(await rateLimit("reset", 10, 60 * 60_000))) return { error: TOO_MANY };

  await connectDB();
  const user = await User.findOne({
    resetTokenHash: hashToken(parsed.data.token),
    resetTokenExpires: { $gt: new Date() },
  }).select("+resetTokenHash +resetTokenExpires");
  if (!user) return { error: "This reset link is invalid or has expired. Please request a new one." };

  user.passwordHash = await hashPassword(parsed.data.password);
  user.resetTokenHash = null;
  user.resetTokenExpires = null;
  await user.save();

  redirect(user.role !== "consultant" ? "/admin/login?reset=1" : "/portal/login?reset=1");
}

/* ------------------------------------------------------------------ */
/* Leads and profile (signed-in, active consultants only)              */
/* ------------------------------------------------------------------ */

export async function createLeadAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await assertActive("consultant");
  const values = formDataToObject(formData);
  const parsed = leadSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  if (!(await rateLimit("lead", 30, 60 * 60_000, me.id))) return { error: TOO_MANY, values };

  await connectDB();
  const lead = await Lead.create({
    ...parsed.data,
    ...(await resolvePlan(parsed.data.plan)),
    consultant: me.id,
    source: "consultant",
  });

  await alertAdminNewLead({
    name: lead.name,
    phone: lead.phone,
    plan: lead.planLabel,
    source: "consultant",
    consultant: me.name,
    message: lead.message,
  });

  revalidatePath("/portal", "layout");
  return { success: `${lead.name} has been added. We will follow up with them.` };
}

export async function updateProfileAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await assertActive("consultant");
  const values = formDataToObject(formData);
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);

  await connectDB();
  await User.updateOne({ _id: me.id }, { name: parsed.data.name, phone: parsed.data.phone });
  revalidatePath("/portal", "layout");
  return { success: "Profile updated.", values: parsed.data };
}

export async function changePasswordAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await assertActive("consultant");
  const values = formDataToObject(formData);
  const parsed = changePasswordSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  if (!(await rateLimit("chgpw", 6, 15 * 60_000, me.id))) return { error: TOO_MANY };

  await connectDB();
  const user = await User.findById(me.id).select("+passwordHash");
  if (!user || !(await verifyPassword(parsed.data.current, user.passwordHash))) {
    return { error: "Your current password is not correct.", fieldErrors: { current: ["Incorrect password"] } };
  }
  user.passwordHash = await hashPassword(parsed.data.password);
  await user.save();
  return { success: "Password changed." };
}
