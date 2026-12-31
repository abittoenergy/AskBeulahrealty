"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { Lead } from "@/lib/models/Lead";
import { Setting, getSettings } from "@/lib/models/Setting";
import { assertActive, assertPermission, assertStaff } from "@/lib/auth/dal";
import { createSession } from "@/lib/auth/session";
import { hashPassword, verifyPassword } from "@/lib/auth/crypto";
import { naira } from "@/lib/consultants";
import {
  sendCommissionPaidEmail,
  sendConsultantApproved,
  sendConsultantSuspended,
  sendLeadSoldEmail,
} from "@/lib/mail/send";
import { rateLimit } from "@/lib/ratelimit";
import type { FormState } from "@/lib/form-state";
import {
  changePasswordSchema,
  formDataToObject,
  invalid,
  leadUpdateSchema,
  loginSchema,
  objectId,
  settingsSchema,
} from "@/lib/validation";

let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= hashPassword("not-a-real-password"));

export async function adminLoginAction(_: FormState, formData: FormData): Promise<FormState> {
  const values = formDataToObject(formData);
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const { email, password } = parsed.data;
  if (!(await rateLimit("admin-login", 6, 15 * 60_000, email))) {
    return { error: "Too many attempts. Please wait a few minutes and try again.", values: { email } };
  }

  await connectDB();
  const user = await User.findOne({ email, role: { $in: ["admin", "staff"] } }).select("+passwordHash");
  const ok = await verifyPassword(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !ok || user.status !== "active") {
    return { error: "Incorrect email or password.", values: { email } };
  }

  user.lastLoginAt = new Date();
  await user.save();
  await createSession(String(user._id), user.role);
  redirect("/admin");
}

/* ------------------------------------------------------------------ */
/* Consultants                                                         */
/* ------------------------------------------------------------------ */

export async function setConsultantStatusAction(formData: FormData) {
  const admin = await assertPermission("consultants");
  const id = objectId.parse(formData.get("id"));
  const status = String(formData.get("status"));
  if (status !== "active" && status !== "suspended") throw new Error("Invalid status");

  await connectDB();
  const user = await User.findOne({ _id: id, role: "consultant" });
  if (!user || user.status === "unverified") return;

  const wasActive = user.status === "active";
  user.status = status;
  if (status === "active") {
    user.approvedAt ??= new Date();
    user.approvedBy = admin.id as never;
  }
  await user.save();

  if (status === "active" && !wasActive) {
    await sendConsultantApproved(user.email, user.name, user.referralCode ?? "");
  } else if (status === "suspended" && wasActive) {
    await sendConsultantSuspended(user.email, user.name);
  }

  revalidatePath("/admin", "layout");
}

/* ------------------------------------------------------------------ */
/* Leads and commissions                                               */
/* ------------------------------------------------------------------ */

export async function updateLeadAction(_: FormState, formData: FormData): Promise<FormState> {
  await assertPermission("leads");
  const values = formDataToObject(formData);
  const parsed = leadUpdateSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const d = parsed.data;

  await connectDB();
  const lead = await Lead.findById(d.id);
  if (!lead) return { error: "Lead not found." };

  const becameSold = d.status === "sold" && lead.status !== "sold";
  if (d.status === "sold" && d.saleAmount <= 0) {
    return { error: "Enter the sale amount to mark this lead as sold.", fieldErrors: { saleAmount: ["Required"] }, values };
  }

  const wasSold = lead.status === "sold";
  const commissionLocked = lead.commissionStatus === "paid";
  lead.status = d.status;
  lead.adminNote = d.adminNote;

  if (d.status === "sold") {
    lead.soldAt ??= new Date();

    // A paid commission is a closed record, so it can no longer be changed here.
    if (!commissionLocked) {
      const settings = await getSettings();
      const override = d.commissionAmount;
      const saleChanged = !wasSold || lead.saleAmount !== d.saleAmount;
      lead.saleAmount = d.saleAmount;

      // Commission only applies to leads brought in by a consultant.
      if (lead.consultant) {
        if (typeof override === "number") {
          lead.commissionAmount = override;
        } else if (saleChanged) {
          // New sale, or a corrected sale amount: work it out from today's rate.
          lead.commissionRate = settings.commissionRate;
          lead.commissionAmount = Math.round((d.saleAmount * settings.commissionRate) / 100);
        }
        if (lead.commissionStatus === "none") lead.commissionStatus = "pending";
      }
    }
  } else if (!commissionLocked) {
    // Un-selling a lead cancels an unpaid commission. Paid ones stay on record.
    lead.saleAmount = 0;
    lead.commissionAmount = 0;
    lead.commissionStatus = "none";
    lead.soldAt = null;
  }

  await lead.save();

  if (becameSold && lead.consultant) {
    const consultant = await User.findById(lead.consultant).lean();
    if (consultant) {
      await sendLeadSoldEmail(consultant.email, consultant.name, lead.name, naira(lead.commissionAmount));
    }
  }

  revalidatePath("/admin", "layout");
  revalidatePath("/portal", "layout");
  return { success: "Lead updated.", values: { id: d.id } };
}

export async function markCommissionPaidAction(formData: FormData) {
  await assertPermission("commissions");
  const id = objectId.parse(formData.get("id"));

  await connectDB();
  const lead = await Lead.findOneAndUpdate(
    { _id: id, commissionStatus: "pending", status: "sold" },
    { commissionStatus: "paid", commissionPaidAt: new Date() },
    { returnDocument: "after" },
  );
  if (lead?.consultant) {
    const consultant = await User.findById(lead.consultant).lean();
    if (consultant) {
      await sendCommissionPaidEmail(consultant.email, consultant.name, lead.name, naira(lead.commissionAmount));
    }
  }

  revalidatePath("/admin", "layout");
  revalidatePath("/portal", "layout");
}

/* ------------------------------------------------------------------ */
/* Settings and account                                                */
/* ------------------------------------------------------------------ */

export async function updateSettingsAction(_: FormState, formData: FormData): Promise<FormState> {
  await assertActive("admin");
  const values = formDataToObject(formData);
  const parsed = settingsSchema.safeParse({
    commissionRate: values.commissionRate,
    requireApproval: formData.get("requireApproval") === "on",
  });
  if (!parsed.success) return invalid(parsed.error, values);

  await connectDB();
  await Setting.updateOne({ key: "global" }, { $set: parsed.data }, { upsert: true });
  revalidatePath("/admin", "layout");
  return { success: "Settings saved.", values: { commissionRate: String(parsed.data.commissionRate) } };
}

export async function adminChangePasswordAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await assertStaff();
  const values = formDataToObject(formData);
  const parsed = changePasswordSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  if (!(await rateLimit("admin-chgpw", 6, 15 * 60_000, me.id))) {
    return { error: "Too many attempts. Please wait a few minutes and try again." };
  }

  await connectDB();
  const user = await User.findById(me.id).select("+passwordHash");
  if (!user || !(await verifyPassword(parsed.data.current, user.passwordHash))) {
    return { error: "Your current password is not correct.", fieldErrors: { current: ["Incorrect password"] } };
  }
  user.passwordHash = await hashPassword(parsed.data.password);
  await user.save();
  return { success: "Password changed." };
}
